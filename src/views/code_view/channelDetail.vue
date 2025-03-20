<template>
  <div class="layout">
    <div class="main-content">
      <h1>channel的底层结构实现原理简单理解</h1>
      <div>
        <h3>————————————————————————</h3>
        <a>默认情况下，读写未就绪的channel(读没有数据的channel，或者写缓冲区已满的channel)时，协程会被阻塞。</a>
        <HighlightCode language="golang" biaoti="channel的底层代码">
          type hchan struct {
          // 循环队列
          qcount uint // 通道中数据个数
          dataqsiz uint // buf长度
          buf unsafe.Pointer // 数组指针
          sendx uint // send index
          recvx uint // receive index
          elemsize uint16 // 元素大小
          elemtype *_type // 元素类型

          closed uint32 // 通道关闭标志

          recvq waitq // 由双向链表实现的recv waiters队列
          sendq waitq // 由双向链表实现的send waiters队列
          lock mutex
          }


          // 等待队列(双向链表)
          // waitq是因读写channel而陷入阻塞的协程等待队列。
          // first 队列头部
          // last 队列尾部

          type waitq struct {
          first *sudog
          last *sudog
          }


          // sudog represents a g in a wait list, such as for sending/receiving
          // on a channel.
          type sudog struct {
          g *g // 等待send或recv的协程g
          next *sudog // 等待队列下一个结点next
          prev *sudog // 等待队列前一个结点prev
          elem unsafe.Pointer // data element (may point to stack)

          success bool // 标记协程g被唤醒是因为数据传递(true)还是channel被关闭(false)
          c *hchan // channel
          }
        </HighlightCode>
        <img src="../../assets/code_img/img_4.png" alt="Google Chrome" width=70% height="380">
        <h3>————————————————————————</h3>
        <h2>通道写入的三种异常情况</h2>
        <p><b> 1.对 nil channel写入，会死锁<br>2.对被关闭的channel写入，会panic<br>3.对因写入而陷入阻塞的协程，如果channel被关闭，阻塞协程会被唤醒并panic
        </b></p>
        <HighlightCodeClear language="golang" biaoti="写时有阻塞读协程">
          1.加锁
          2.从阻塞读协程队列取出sudog节点
          3.在send方法中，调用memmove方法将数据拷贝给sudog.elem指向的变量。
          4.goready方法唤醒接收到数据的阻塞读协程g，将其放入协程可运行队列中等待调度
          5.解锁
        </HighlightCodeClear>
        <HighlightCodeClear language="golang" biaoti="写时无阻塞读协程但环形缓冲区仍有空间">
          1.加锁
          2.将数据放入环形缓冲区
          3.解锁
        </HighlightCodeClear>
        <HighlightCodeClear language="golang" biaoti="写时无阻塞读协程且环形缓冲区无空间">
        1.加锁。
        2.将当前协程gp封装成sudog节点，并加入channel的阻塞写队列sendq。
        3.调用gopark将当前协程设置为等待状态并解锁，触发调度其它协程运行。
        4.因数据被读或者channel被关闭，协程从park中被唤醒，清理sudog结构。
        5.因channel被关闭导致协程唤醒，panic
        6.返回
        </HighlightCodeClear>
        <h3>————————————————————————</h3>
        <h2>整体写流程</h2>
        <img src="../../assets/code_img/img_5.png" alt="Google Chrome" width=90% height="620">
        <HighlightCodeClear language="golang" biaoti="写时无阻塞读协程且环形缓冲区无空间">
          1.channel为nil检查。为空则死锁。
          2.加锁
          3.如果channel已关闭，直接panic。
          4.当存在阻塞读协程，直接把数据发送给读协程，唤醒并将其放入协程可运行队列中等待调度运行。
          5.当缓冲区未满时，将当前发送的数据拷贝到缓冲区。
          6.当既没有阻塞读协程，缓冲区也没有剩余空间时，将协程加入阻塞写队列sendq。
          7.调用gopark将当前协程设置为等待状态，进入休眠等待被唤醒，触发协程调度。
          8.被唤醒之后执行清理工作并释放sudog结构体
          9.唤醒之后检查，因channel被关闭导致协程唤醒则panic。
          10.返回。
        </HighlightCodeClear>
        <h3>————————————————————————</h3>
        <h2>通道读2种异常情况</h2>
        <p><b> 1.channel未初始化，读操作会死锁
          <br>
          2.channel已关闭且缓冲区无数据，给读变量赋零值。</b></p>
        <HighlightCodeClear language="golang" biaoti="写时无阻塞读协程且环形缓冲区无空间">
          1.加锁。
          2.从阻塞写队列取出sudog节点
          3.假如channel为无缓冲区通道，则直接读取sudog对应写协程数据，唤醒写协程。
          4假如channel为缓冲区通道，从channel缓冲区头部(recvx)读数据，将sudog对应写协程数据，写入缓冲区尾部(sendx)，唤醒写协程。
          5.解锁
        </HighlightCodeClear>
        <HighlightCodeClear language="golang" biaoti="读时无阻塞写协程且缓冲区有数据">
          1.加锁。
          2.从环形缓冲区读数据。在channel已关闭的情况下，缓冲区有数据依然可以被读。
          3.解锁
        </HighlightCodeClear>
        <HighlightCodeClear language="golang" biaoti="读时无阻塞写协程且缓冲区无数据">
          1.加锁。
          2.将当前协程gp封装成sudog节点，加入channel的阻塞读队列recvq。
          3.调用gopark将当前协程设置为等待状态并解锁，触发调度其它协程运行。
          4.因读到数据或者channel被关闭，协程从park中被唤醒，清理sudog结构。
          5. 返回
        </HighlightCodeClear>
        <h3>————————————————————————</h3>
        <h2>整体读流程</h2>
        <img src="../../assets/code_img/img_6.png" alt="Google Chrome" width=90% height="620">
        <HighlightCodeClear language="golang" biaoti="读时无阻塞写协程且缓冲区无数据">

        channel为nil检查。空则死锁。

        加锁。

        如果channel已关闭，并且缓冲区无数据，读变量赋零值，返回。

        当存在阻塞写协程，如果缓冲区已满，则直接从sender接收数据；否则，从环形缓冲区头部接收数据，并把sender的数据加到环形缓冲区尾部。唤醒sender，将其放入协程可运行队列中等待调度运行，返回。

        如果缓冲区中有数据，直接从缓冲区拷贝数据到当前协程，返回。

        当既没有阻塞写协程，缓冲区也没有数据时，将协程加入阻塞读队列recvq。

        调用gopark将当前协程设置为等待状态，进入休眠等待被唤醒，触发协程调度。

        因通道关闭或者可读被唤醒。

        返回。
        </HighlightCodeClear>
        <h3>————————————————————————</h3>
        <h2>通道关闭</h2>
        <HighlightCodeClear language="golang" biaoti="读时无阻塞写协程且缓冲区无数据">
          1.channel为nil检查。为空则panic

          2.已关闭channel再次被关闭，panic

          3.将sendq和recvq所有Goroutine的状态置为_Grunnable，放入协程调度队列等待调度器调度
        </HighlightCodeClear>
        <a href="https://reurl.cc/Wx26jD">参考https://reurl.cc/Wx26jD</a>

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