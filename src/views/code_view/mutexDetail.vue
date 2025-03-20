<template>
  <div class="layout">
    <div class="main-content">
      <h1>mutex的底层原理</h1>
      <div>
        <h3>————————————————————————</h3>
        <a>Mutex 是一个结构体，对外提供 Lock()和Unlock()两个方法，分别用来加锁和解锁。</a>
        <HighlightCode language="golang" biaoti="mutex的底层代码">
          type Mutex struct {
          state int32
          sema uint32
          }

          const (
          mutexLocked = 1 << iota // 表示互斥锁的锁定状态 1<<0 = 1
          mutexWoken // 表示从正常模式被从唤醒 1<<1 =10=2
          mutexStarving // 当前的互斥锁进入饥饿状态 1<<2=100=4
          mutexWaiterShift = iota // 3

          starvationThresholdNs = 1e6 //直接被赋值为 1e6，即 1,000,000，这通常表示在纳秒的单位（即 1 毫秒）。
          )

          func (m *Mutex) Lock() {
          // Fast path: 幸运之路，一下就获取到了锁
          if atomic.CompareAndSwapInt32(&m.state, 0, mutexLocked) {
          return
          }
          // Slow path：缓慢之路，尝试自旋竞争或饥饿状态下饥饿goroutine竞争
          m.lockSlow()
          }

          func (m *Mutex) Unlock() {
          // Fast path: drop lock bit.
          new := atomic.AddInt32(&m.state, -mutexLocked)
          if new != 0 {
          m.unlockSlow(new)
          }
          }

        </HighlightCode>
        <img src="../../assets/code_img/img_7.png" alt="Google Chrome" width=80% height="220">
        <p><b> locked：锁的状态，是否已经上锁<br>

          woken：表示是否有协程被唤醒，0表示没有协程被唤醒，1表示有协程被唤醒<br>

          starving：是否处于饥饿模式<br>

          waterCount：等待这把锁的协程数量，同一时刻只会有一个协程拿到锁，其余的都会处于阻塞等待中</b></p>
        <img src="../../assets/code_img/img_8.png" alt="Google Chrome" width=70% height="520">

        <HighlightCode language="golang" biaoti="mutex的底层代码">

          func (m *Mutex) lockSlow() {
          var waitStartTime int64
          starving := false // 此goroutine的饥饿标记
          awoke := false // 唤醒标记
          iter := 0 // 自旋次数
          old := m.state // 当前的锁的状态
          for {
          // 锁是非饥饿状态，锁还没被释放，尝试自旋
          if old&(mutexLocked|mutexStarving) == mutexLocked && runtime_canSpin(iter) {
          if !awoke && old&mutexWoken == 0 && old>>mutexWaiterShift != 0 &&
          atomic.CompareAndSwapInt32(&m.state, old, old|mutexWoken) {
          awoke = true
          }
          runtime_doSpin()
          iter++
          old = m.state // 再次获取锁的状态，之后会检查是否锁被释放了
          continue
          }
          new := old
          if old&mutexStarving == 0 {
          new |= mutexLocked // 非饥饿状态，加锁
          }
          if old&(mutexLocked|mutexStarving) != 0 {
          new += 1 << mutexWaiterShift // waiter数量加1
          }
          if starving && old&mutexLocked != 0 {
          new |= mutexStarving // 设置饥饿状态
          }
          if awoke {
          if new&mutexWoken == 0 {
          throw("sync: inconsistent mutex state")
          }
          new &^= mutexWoken // 新状态清除唤醒标记
          }
          // 成功设置新状态
          if atomic.CompareAndSwapInt32(&m.state, old, new) {
          // 原来锁的状态已释放，并且不是饥饿状态，正常请求到了锁，返回
          if old&(mutexLocked|mutexStarving) == 0 {
          break // locked the mutex with CAS
          }
          // 处理饥饿状态
          // 如果以前就在队列里面，加入到队列头
          queueLifo := waitStartTime != 0
          if waitStartTime == 0 {
          waitStartTime = runtime_nanotime()
          }
          // 阻塞等待
          runtime_SemacquireMutex(&m.sema, queueLifo, 1)
          // 唤醒之后检查锁是否应该处于饥饿状态
          starving = starving || runtime_nanotime()-waitStartTime > starvationThresholdNs
          old = m.state
          // 如果锁已经处于饥饿状态，直接抢到锁，返回
          if old&mutexStarving != 0 {
          if old&(mutexLocked|mutexWoken) != 0 || old>>mutexWaiterShift == 0 {
          throw("sync: inconsistent mutex state")
          }
          // 有点绕，加锁并且将waiter数减1
          delta := int32(mutexLocked - 1<< mutexWaiterShift)
          if !starving || old>>mutexWaiterShift == 1 {
          delta -= mutexStarving // 最后一个waiter或者已经不饥饿了，清除饥饿标记
          }
          atomic.AddInt32(&m.state, delta)
          break
          }
          awoke = true
          iter = 0
          } else {
          old = m.state
          }
          }
          }


          func (m *Mutex) unlockSlow(new int32) {
          if (new+mutexLocked)&mutexLocked == 0 {
          fatal("sync: unlock of unlocked mutex")
          }
          if new&mutexStarving == 0 {  // 如果是正常模式
          old := new
          for {
          // 如果队列中没有等待的goroutine或者有goroutine已经被唤醒并且抢占了锁(这种情况就如lock			// 中，正好处在cpu中的goroutine在自旋（自旋状态的goroutine的wake状态为1），那么就不需要			  // 再唤醒等待队列了
          if old>>mutexWaiterShift == 0 || old&(mutexLocked|mutexWoken|mutexStarving) != 0 {
          return
          }
          // 如果队列中有等着的，并且也没有处在cpu中的goroutine去自旋获取锁，
          // 那么就抓住机会从等待队列中唤醒一个goroutine
          new = (old - 1<< mutexWaiterShift) | mutexWoken
          if atomic.CompareAndSwapInt32(&m.state, old, new) {
          runtime_Semrelease(&m.sema, false, 1)
          return
          }
          old = m.state
          }
          } else { // 如果是饥饿模式
          // 直接唤醒队头的goroutine
          runtime_Semrelease(&m.sema, true, 1)
          }
          }



        </HighlightCode>
        <h3>————————————————————————</h3>

        <HighlightCodeClear language="golang" biaoti="加锁过程">
          1.通过CompareAndSwapInt32（本质上就是一个cas操作）将state置为lock状态，如果成功则获取了锁，可以继续执行业务逻辑了。
          2.如果没有设置成功（锁被占用），则尝试自旋，自旋的目的是乐观的认为在这段时间内锁被释放了，这样就可以快速地获取锁（如果是饥饿模式下就不执行自旋操作）。
          3.如果自旋几次后还没有得到锁，会执行到SemacquireMutex ，就需要sleep原语来阻塞当前goroutine，并将其放入等待队列（FIFO）：如果是新来的goroutine，就需要放在队尾；如果是被唤醒的等待锁的goroutine，就放在队头。之后等待解锁的goroutine发出信号进行唤醒。
          4.唤醒之后的goroutine发现锁处于饥饿模式，则能直接拿到锁，否则重置自旋迭代次数并标记唤醒位，重新进入步骤2中

          注意：在正常模式下，处于CPU中（自旋的）的协程会比队列中的更容易获取到锁。所以就了可队列的长久等待，进而有了锁的饥饿模式；
        </HighlightCodeClear>
        <HighlightCodeClear language="golang" biaoti="满足自旋的条件">
          需要同时满足以下几种条件：
          1、mutex处于被锁状态
          2、正常模式
          3、sync_runtime_canSpin

          // runtime/proc.go
          func sync_runtime_canSpin(i int) bool {
          if i >= active_spin || ncpu <= 1 || gomaxprocs <= int32(sched.npidle+sched.nmspinning)+1 {
          return false
          }
          if p := getg().m.p.ptr(); !runqempty(p) {
          return false
          }
          return true
          }
          ---3.1自旋次数要足够少，通常为 4，即自旋最多 4 次；
          ---3.2CPU 核数要大于 1，否则自旋没有意义，因为此时不可能有其他协程释放锁；
          ---3.3协程调度机制中的 P 的数量要大于 1，比如使用 GOMAXPROCS() 将处理器设置为 1 就不能启用自旋；
          ---3.4协程调度机制中的可运行队列必须为空，否则会延迟协程调度。

          可见自旋的条件是很苛刻的，简单说就是不忙的时候才会启用自旋。
        </HighlightCodeClear>
        <h3>————————————————————————</h3>
        <h3>自旋的优势</h3>
        自旋的优势是更充分地利用 CPU，尽量避免协程切换。因为当前申请加锁的协程拥有 CPU，如果经过短时间的自旋可以获得锁，则当前写成可以继续运行，不必进入阻塞状态。
        <h3>————————————————————————</h3>

        <h3>自旋的问题</h3>
        如果在自旋过程中获得锁，那么之前被阻塞的协程就无法获得。如果加锁的协程特别多，每次都通过自旋获取锁，则之前被阻塞的协程将很难获取锁，从而进入【饥饿状态】。
        为此，Golang 1.8 版本后为Mutex增加了Starving模式，在这个状态下不会自旋，一旦有协程释放锁。那么一定会唤醒一个协程并成功加锁。
        <h3>————————————————————————</h3>
        <img src="../../assets/code_img/img_9.png" alt="Google Chrome" width=80% height="620">

        <h3>————————————————————————</h3>
        <h3>正常模式</h3>
        正常模式下，goroutine 都是进入先入先出到等待队列中，被唤醒的 goroutine 不会直接拿到锁，而是和新来的 goroutine就行竞争。
        但是新来的 goroutine 有先天的优势拿到锁，因为他们正在 CPU中运行。
        所以高并发下被唤醒的 goroutine 可能拿不到锁，这是他就会被插入到队列的前面，此时如果 goroutine 获取不到锁的时间超过了设定的阈值 1 ms，那么此时 Mutex 就会进入到饥饿模式。
        <h3>饥饿模式</h3>
        饥饿模式下， Mutex 的拥有者将直接把锁交给队列最前面的 goroutine，新来的 goroutine 会加入到等待队列的尾部，如果拥有锁的 goroutine 发现一下两种情况，会把 Mutex 转换成正常模式：
<br>   ---此时新的 goroutine 的等待时间小于 1ms<br>
          ---此 goroutine 已经是队列中的最后一个了，没有其它的等待锁的 goroutine 了
        <h3>————————————————————————</h3>
        <HighlightCodeClear language="golang" biaoti="解锁过程">
          1.如果通过原子操作AddInt32后，锁变为完全空闲状态，则直接解锁。
          2.如果锁处于正常模式，且没有goroutine等待锁释放，或者锁被其他goroutine设置为了锁定状态、唤醒状态中的任一种（非空闲状态），则会直接退出；否则，会通过wakeup原语Semrelease唤醒waiter。
          3.如果锁处于饥饿模式，会直接将锁的所有权交给等待队列队头的goroutine，唤醒的goroutine会负责设置Locked标志位。

          注意:如果 Mutex 没有被加锁，就直接 Unlock ，会抛出一个 runtime error。
          从源码注释来看，一个 Mutex 并不会与某个特定的 goroutine 绑定，理论上讲用一个 goroutine 加锁，另一个 goroutine 解锁也是允许的，不过为了代码可维护性，一般还是建议不要这么搞。
        </HighlightCodeClear>


        <a href="https://www.cnblogs.com/zqwlai/p/17268981.html">参考https://www.cnblogs.com/zqwlai/p/17268981.html</a><br>
        <a href="https://juejin.cn/post/7086756462059323429">参考https://juejin.cn/post/7086756462059323429</a>
        <a href="https://juejin.cn/post/7166237022058151972">参考https://juejin.cn/post/7166237022058151972</a>

      </div>

    </div>
    <div class="sidebar">
      <Search></Search>
    </div>
  </div>
</template>

<script setup lang="ts">
import HighlightCode from '../../components/home/HighlightCode.vue';
import HighlightCodeClear from '../../components/home/HighlightCodeClear.vue';
import Search from '../../components/home/Search.vue';

// 示例代码字符串
</script>