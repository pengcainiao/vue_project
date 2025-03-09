<template>
  <div class="layout">
    <div class="main-content">
      <h2>context.WithCancel 和 context.WithTimeout使用技巧</h2>
      <div>
        <h3>————————————————————————</h3>
        <h3> context.WithCancel</h3>
        <HighlightCode language="golang" biaoti="context.WithCancel">
          package main

          import (
          "context"
          "fmt"
          "time"
          )

          func main() {
          ctx, cancel := context.WithCancel(context.Background())
          defer cancel() // 确保在 main 函数退出时取消上下文

          go func() {
          for {
          select {
          case <-time.After(2 * time.Second): //每等待两秒执行一次
          fmt.Println("Completed work")
          case <-ctx.Done(): // 监听上下文取消信号
          fmt.Println("Canceled")
          return
          }
          }
          }()

          time.Sleep(5 * time.Second) // 等待一段时间后取消
          cancel()
          time.Sleep(1 * time.Second) // 等待 goroutine 打印消息
          //输出结果：
          //Completed work
          //Completed work
          //Canceled
          }
        </HighlightCode>
        <HighlightCodeClear language="golang" biaoti="context.WithCancel使用技巧">
          1.创建可取消的上下文：
          使用 context.WithCancel(parent) 创建一个可取消的上下文。parent 是一个父上下文，用于继承值、截止时间等。
          2.取消上下文：
          返回的 cancel 函数用于取消上下文。当调用 cancel() 时，所有使用该上下文的 goroutines 都将接收到取消信号。
          3.在 goroutine 中使用：
          在 goroutine 中，可以通过 ctx.Done() 监听取消信号，以便及时退出操作。
        </HighlightCodeClear>
        <HighlightCodeClear language="golang" biaoti="context.WithCancel注意事项">
          1.确保取消：当不再需要上下文时，必须显式调用 cancel() 释放资源，避免内存泄漏。
          2.只调用一次：cancel() 函数应该只调用一次，即使在多次使用的情况下也要注意避免重复调用。
          3.并发注意：确保在多个 goroutine 中共享的上下文及其取消函数的安全性。
        </HighlightCodeClear>
        <h3>————————————————————————</h3>
        <h3> context.WithTimeout</h3>
        <HighlightCode language="golang" biaoti="context.WithTimeout">
          package main

          import (
          "context"
          "fmt"
          "time"
          )

          func main() {
          ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
          defer cancel() // 确保在 main 函数退出时取消上下文

          go func() {
          for {
          select {
          case <-time.After(1 * time.Second): // 每一秒执行一次
          fmt.Println("Completed work")
          case <-ctx.Done(): // 监听上下文取消信号
          fmt.Println("Canceled or timed out")
          return
          }
          }
          }()

          // 在这里我们等待 goroutine 修改完成
          time.Sleep(3 * time.Second) // 睡眠时间超过了上下文的超时设置
          }
          //输出结果：
          //Completed work
          //Canceled or timed out
        </HighlightCode>
        <HighlightCodeClear language="golang" biaoti="context.WithTimeout使用技巧">
          1.设置超时：
          使用 context.WithTimeout(parent, timeout) 创建一个上下文，该上下文在指定的 timeout 时间后会自动取消。
          2.自我清理：
          即使 goroutine 完成了工作，也应该在使用 context.WithTimeout 时调用 cancel()，释放资源。
          3.超时监听：
          使用 ctx.Done() 在 goroutine 中检查超时信号，以便在超时到达时及时结束操作。
        </HighlightCodeClear>
        <HighlightCodeClear language="golang" biaoti="context.WithTimeout注意事项">
          1.合理设置超时：根据任务的预期执行时间合理设置超时时间，避免打断正常的操作.
          2.无须显式取消：在使用 WithTimeout 时，虽然返回的取消函数可以调用，但超时后会自动触发取消，所以不一定需要显式调用。
          3.检查错误：在执行过程中，如果因为超时触发了取消，需要正确处理上下文的错误。
        </HighlightCodeClear>
        <h3>————————————————————————</h3>
        <HighlightCodeClear language="golang" biaoti="总结">
          在 Go 语言中，context 包提供了一种在 goroutine 之间传递截止日期、取消信号和其他请求范围值的机制。
          context.WithCancel 和 context.WithTimeout 是 context 包中常用的两种函数，用于控制 goroutine
          的生命周期和处理超时。

          context.WithCancel 适合于控制生命周期的操作，需要明确的取消操作。

          context.WithTimeout 则用于添加超时限制，更适合于一些可能会长时间运行的操作。对于这两种工具，都应该遵循清晰的取消和资源回收策略，以避免潜在的内存泄漏或阻塞问题。

        </HighlightCodeClear>
      </div>
    </div>
    <div class="sidebar">
      <Search></Search>
    </div>

  </div>
</template>

<script setup lang="ts">
import HighlightCode from '../../components/home/HighlightCode.vue';
import Search from '../../components/home/Search.vue';
import HighlightCodeClear from "@/components/home/HighlightCodeClear.vue";

// 示例代码字符串
</script>