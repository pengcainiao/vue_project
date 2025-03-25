<template>
  <div class="layout">
    <div class="main-content">
      <h1>GMP调度模型</h1>
      <div>
        <h3>————————————————————————</h3>
        <a>支持golang高并发的Goroutine的分配、负载、调度到处理器上采用的是G-M-P模型</a>
        <h3>什么是G-M-P</h3>
        <p><b>G </b>- Goroutine，Go协程，是参与调度与执行的最小单位<br>
          <b>M </b> - Machine，指的是系统级线程<br>
          <b>P </b>- Processor，指的是逻辑处理器，P关联了的本地可运行G的队列(也称为LRQ)，最多可存放256个G。<br></p>
        <h3>调度的生命周期</h3>
        <img src="../../assets/code_img/img_10.png" alt="Google Chrome" width=45% height="620">
        <p><b>M0 </b>是启动程序后的编号为 0 的主线程，这个 M 对应的实例会在全局变量 runtime.m0 中，
          不需要在 heap 上分配，M0 负责执行初始化操作和启动第一个 G， 在之后 M0 就和其他的 M 一样了。<br><br>
          <b>G0</b> 是每次启动一个 M 都会第一个创建的 gourtine，G0 仅用于负责调度的 G，G0 不指向任何
          可执行的函数，每个 M 都会有一个自己的 G0。在调度或系统调用时会使用 G0 的栈空间，全局变量的 G0 是 M0 的 G0<br><br>
        </p>
        <HighlightCodeClear language="golang" biaoti="上面生命周期流程说明">
          1.runtime 创建最初的线程 m0 和 goroutine g0，并把两者进行关联（g0.m = m0)
          2.调度器初始化：设置M最大数量，P个数，栈和内存出事，以及创建 GOMAXPROCS个P
          3.示例代码中的 main 函数是 main.main，runtime 中也有 1 个 main 函数 ——runtime.main，代码经过编译后，
          4.runtime.main 会调用 main.main，程序启动时会为 runtime.main 创建 goroutine，称它为 main goroutine 吧，然后把
          main goroutine 加入到 P 的本地队列。
          5.启动 m0，m0 已经绑定了 P，会从 P 的本地队列获取 G，获取到 main goroutine。
          6.G 拥有栈，M 根据 G 中的栈信息和调度信息设置运行环境
          7.M 运行 G
          8.G 退出，再次回到 M 获取可运行的 G，这样重复下去，直到 main.main 退出，runtime.main 执行 Defer 和 Panic 处理，或调用
          runtime.exit 退出程序。
        </HighlightCodeClear>
        <h3>————————————————————————</h3>
        <HighlightCodeClear language="golang" biaoti="G-M-P的数量">
          G 的数量：
          理论上没有数量上限限制的。查看当前G的数量可以使用runtime. NumGoroutine()

          P 的数量：
          由启动时环境变量 $GOMAXPROCS 或者是由runtime.GOMAXPROCS() 决定。这意味着在程序执行的任意时刻都只有 $GOMAXPROCS
          个 goroutine 在同时运行。

          M 的数量:
          go 语言本身的限制：go 程序启动时，会设置 M 的最大数量，默认 10000. 但是内核很难支持这么多的线程数，所以这个限制可以忽略。
          runtime/debug 中的 SetMaxThreads 函数，设置 M 的最大数量 一个 M 阻塞了，会创建新的 M。M 与 P 的数量没有绝对关系，一个
          M 阻塞，P 就会去创建或者切换另一个 M，所以，即使 P 的默认数量是 1，也有可能会创建很多个 M 出来。
        </HighlightCodeClear>
        <h3>————————————————————————</h3>
        <h3>调度的流程</h3>
        <img src="../../assets/code_img/img_11.png" alt="Google Chrome" width=85% height="520">
        <HighlightCodeClear language="golang" biaoti="流程解释">
          1.每个P有个局部队列，局部队列保存待执行的goroutine(流程2)，当M绑定的P的的局部队列已经满了之后就会把goroutine放到全局队列(流程2-1)

          2.每个P和一个M绑定，M是真正的执行P中goroutine的实体(流程3)，M从绑定的P中的局部队列获取G来执行

          3.当M绑定的P的局部队列为空时，M会从全局队列获取到本地队列来执行G(流程3.1)，当从全局队列中没有获取到可执行的G时候，M会从其他P的局部队列中偷取G来执行(流程3.2)，这种从其他P偷的方式称为work
          stealing

          4.当G因系统调用(syscall)阻塞时会阻塞M，此时P会和M解绑即hand off，并寻找新的idle的M，若没有idle的M就会新建一个M(流程5.1)。

          5.当G因channel或者network I/O阻塞时，不会阻塞M，M会寻找其他runnable的G；当阻塞的G恢复后会重新进入runnable进入P队列等待执行(流程5.3)
        </HighlightCodeClear>
        <HighlightCodeClear language="text" biaoti="调度过程中阻塞">
          用户态阻塞（User-Level Blocking）:

          1.I/O 阻塞： 当 Goroutine 执行 I/O 操作（例如：读写文件、网络连接）时，如果操作未能立即完成，Goroutine 将被阻塞，直到操作完成。这时
          Go 运行时会调度其他可运行的 Goroutine。
          2.Channel 阻塞： 当 Goroutine 通过 channel 进行数据传输时，可能会因为 channel 满或者空而阻塞。例如，尝试从一个空的
          channel 接收数据，或者尝试向一个已满的 channel 发送数据时，Goroutine 会被阻塞。
          3.Mutex 阻塞： 当 Goroutine 尝试获取一个已经被其他 Goroutine 锁定的互斥锁（Mutex）时，会被阻塞，直到锁被释放。

          当goroutine因为channel操作或者network I/O而阻塞时（实际上golang已经用netpoller实现了goroutine网络I/O阻塞不会导致M被阻塞，仅阻塞G），
          对应的G会被放置到某个wait队列(如channel的waitq)，该G的状态由_Gruning变为_Gwaitting，而M会跳过该G尝试获取并执行下一个G， 如果此时没有runnable的G供M运行，
          那么M将解绑P，并进入sleep状态；当阻塞的G被另一端的G2唤醒时（比如channel的可读/写通知），G被标记为runnable，尝试加入G2所在P的runnext，然后再是P的Local队列和Global队列。

          <h3>                        —————————————————--------—————————————</h3>

          系统阻塞（System-Level Blocking）:
          1.系统调用阻塞syscall： 当 Goroutine 进行系统调用（如文件操作、网络请求等），如果系统无法立即完成该调用，Goroutine
          将被系统阻塞，直到系统调用完成。此时，Goroutine 可能会转入内核态。
          2.runtime.Gosched()：是一种手动干预 Goroutine 调度的方式。

          当G被阻塞在某个系统调用上时，此时G会阻塞在_Gsyscall状态，M也处于 block on syscall 状态，此时的M可被抢占调度：执行该G的M会与P解绑，而P则尝试与其它idle的M绑定，
          继续执行其它G。如果没有其它idle的M，但P的Local队列中仍然有G需要执行，则创建一个新的M；当系统调用完成后，G会重新尝试获取一个idle的P进入它的Local队列恢复执行，如果没有idle的P，G会被标记为runnable加入到Global队列。
        </HighlightCodeClear>
        <h3>————————————————————————</h3>
        <HighlightCodeClear language="golang" biaoti="总结">
          1.Golang的线程模型采用的是混合型线程模型，线程与协程关系是N:M。
          2.Golang混合型线程模型实现采用GMP模型进行调度，G是goroutine，是golang实现的协程，M是OS线程，P是逻辑处理器。
          3.每一个M都需要与一个P绑定，P拥有本地可运行G队列，M是执行G的单元，M获取可运行G流程是先从P的本地队列获取，若未获取到，则从其他P偷取过来（即work
          steal)，若其他的P也没有则从全局G队列获取，若都未获取到，则M将处于自旋状态，并不会销毁。
          4.当执行G时候，发生通道阻塞等用户级别阻塞时候，此时M不会阻塞，M会继续寻找其他可运行的G，当阻塞的G恢复之后，重新进入P的队列等待执行，若G进行系统调用时候，会阻塞M，此时P会和M解绑(即hand
          off)，并寻找新的空闲的M。若没有空闲的就会创建一个新的M。
          <br><br>5.Work Steal和Hand Off保证了线程的高效利用。
        </HighlightCodeClear>
        <HighlightCodeClear language="golang" biaoti="G-M-P高效的保证策略有">
          1.M是可以复用的，不需要反复创建与销毁，当没有可执行的Goroutine时候就处于自旋状态，等待唤醒
          2.Work Stealing和Hand Off策略保证了M的高效利用
          3.内存分配状态(mcache)位于P，G可以跨M调度，不再存在跨M调度局部性差的问题
          4.M从关联的P中获取G，不需要使用锁，是lock free的
        </HighlightCodeClear>
        <HighlightCodeClear language="golang" biaoti="相关的一些其他细节">
          \1. 为了解决 Go 早期多线程 M 对应多协程 G 调度器的全局锁、中心化状态带来的锁竞争导致的性能下降等问题，Go 开发者引入了处理器 P 结构，形成了当前经典的 GMP 调度模型；

          \2. Go 调度器是指：运行时在用户态提供的多个函数组成的一种机制，目的是高效地调度 G 到 M上去执行；

          \3. Go 调度器的核心思想是：尽可能复用线程 M，避免频繁的线程创建和销毁；利用多核并行能力，限制同时运行（不包含阻塞）的 M 线程数 等于 CPU 的核心数目； Work Stealing 任务窃取机制，M 可以从其他 M 绑定的 P 的运行队列偷取 G 执行；Hand Off 交接机制，为了提高效率，M 阻塞时，会将 M 上 P 的运行队列交给其他 M 执行；基于协作的抢占机制，为了保证公平性和防止 Goroutine 饥饿问题，Go 程序会保证每个 G 运行 10ms 就让出 M，交给其他 G 去执行，这个 G 运行 10ms 就让出 M 的机制，是由单独的系统监控线程通过 retake() 函数给当前的 G 发送抢占信号实现的，如果所在的 P 没有陷入系统调用且没有满，让出的 G 优先进入本地 P 队列，否则进入全局队列；；基于信号的真抢占机制，Go1.14 引入了基于信号的抢占式调度机制，解决了 GC 垃圾回收和栈扫描时无法被抢占的问题；

          \4. 由于数据局部性，新创建的 G 优先放入本地队列，在本地队列满了时，会将本地队列的一半 G 和新创建的 G 打乱顺序，一起放入全局队列；本地队列如果一直没有满，也不用担心，全局队列的 G 永远会有 1/61 的机会被获取到，调度循环中，优先从本地队列获取 G 执行，不过每隔61次，就会直接从全局队列获取，至于为啥是 61 次，Dmitry 的视频讲解了，就是要一个既不大又不小的数，而且不能跟其他的常见的2的幂次方的数如 64 或 48 重合；

          \5. M 优先执行其所绑定的 P 的本地运行队列中的 G，如果本地队列没有 G，则会从全局队列获取，为了提高效率和负载均衡，会从全局队列获取多个 G，而不是只取一个，个数是自己应该从全局队列中承担的，globrunqsize / nprocs + 1；同样，当全局队列没有时，会从其他 M 的 P 上偷取 G 来运行，偷取的个数通常是其他 P 运行队列的一半；

          \6. G 在运行时中的状态可以简化成三种：等待中_Gwaiting、可运行_Grunnable、运行中_Grunning，运行期间大部分情况是在这三种状态间来回切换；

          \7. M 的状态可以简化为只有两种：自旋和非自旋；自旋状态，表示 M 绑定了 P 又没有获取 G；非自旋状态，表示正在执行 Go 代码中，或正在进入系统调用，或空闲；

          \8. P 结构体中最重要的，是持有一个可运行 G 的长度为 256 的本地环形队列，可以通过 CAS 的方式无锁访问，跟需要加锁访问的全局队列 schedt.runq 相对应；

          \9. 调度器的启动逻辑是：初始化 g0 和 m0，并将二者互相绑定， m0 是程序启动后的初始线程，g0 是 m0 线程的系统栈代表的 G 结构体，负责普通 G 在 M 上的调度切换 --> runtime.schedinit()：负责M、P 的初始化过程，分别调用runtime.mcommoninit() 初始化 M 的全局队列allm 、调用 runtime.procresize() 初始化全局 P 队列 allp --> runtime.newproc()：负责获取空闲的 G 或创建新的 G --> runtime.mstart() 启动调度循环；；

          \10. 调度器的循环逻辑是：运行函数 schedule() --> 通过 runtime.globrunqget() 从全局队列、通过 runtime.runqget() 从 P 本地队列、 runtime.findrunnable 从各个地方，获取一个可执行的 G --> 调用 runtime.execute() 执行 G --> 调用 runtime.gogo() 在汇编代码层面上真正执行G --> 调用 runtime.goexit0() 执行 G 的清理工作，重新将 G 加入 P 的空闲队列 --> 调用 runtime.schedule() 进入下一次调度循环。


        </HighlightCodeClear>

        <a href="https://go.cyub.vip/gmp/gmp-model/">参考https://go.cyub.vip/gmp/gmp-model/</a><br>
        <a href="https://zhuanlan.zhihu.com/p/586236582">比较详细 https://zhuanlan.zhihu.com/p/586236582</a><br>

      </div>

    </div>
    <div class="sidebar">
      <Search></Search>
    </div>
  </div>
</template>

<script setup lang="ts">
import HighlightCodeClear from '../../components/home/HighlightCodeClear.vue';
import Search from '../../components/home/Search.vue';

// 示例代码字符串
</script>