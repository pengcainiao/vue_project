<template>
  <div class="layout">
    <div class="main-content">
      <h1>Mutex（互斥锁）和 RWMutex（读写锁）</h1>
      <div>
        <a>在 Go 语言中，同步锁主要是通过 sync 包提供的 Mutex（互斥锁）和
          RWMutex（读写锁）来实现的。它们的主要特点和作用如下：</a>
        <HighlightCode language="golang" biaoti="语法">
          package main

          import (
          "fmt"
          "sync"
          )

          var (
          count int
          mu sync.Mutex
          wg sync.WaitGroup
          )

          func increment() {
          defer wg.Done() // 表示这个 goroutine 完成
          mu.Lock() // 获取锁
          count++ // 修改共享变量
          mu.Unlock() // 释放锁
          }

          func main() {
          wg.Add(100)

          for i := 0; i < 100; i++ {
          go increment()
          }

          wg.Wait() // 等待所有 goroutine 完成
          fmt.Println("Final count:", count)
          // 输出结果：
          // Final count: 100
          }
        </HighlightCode>
        <h3>————————————————————————</h3>
        <HighlightCodeClear language="golang" biaoti="特点">
          1.互斥性：Mutex 确保同一时间只有一个 goroutine 可以持有锁，允许对共享资源进行安全访问。同时，其他试图获取该锁的
          goroutine 会被阻塞，直到锁被释放。
          2.读写分离：RWMutex 允许多个 goroutine 同时读取共享资源，但在写入时会独占访问。当一个 goroutine 获取写锁时，所有其他
          goroutine（包括读取的）都会被阻塞。
          3.简单性：使用 Mutex 和 RWMutex 提供了简单的 API，使得在多 goroutine 环境中处理共享数据变得直观和易于维护。
          4.死锁风险：不当使用锁可能导致死锁，特别是在锁嵌套或未按正确顺序获取多个锁时。
          5.高效性：sync 包中的锁是经过优化的，实现较为高效，适合高并发场景。
        </HighlightCodeClear>
        <h3>————————————————————————</h3>
        <HighlightCodeClear language="golang" biaoti="作用">
          1.保护共享资源：确保仅有一个 goroutine 在任意给定时间内访问或修改共享数据，从而防止数据竞争和不一致性。
          2.提供线程安全：通过使用锁，可以在多 goroutine 环境中安全地进行读写操作，确保程序的正确性。
          3.优化读操作：RWMutex 允许多个读操作并行进行，有助于提高程序的性能，尤其是读操作远比写操作频繁的情况下。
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
import HighlightCodeClear from '../../components/home/HighlightCodeClear.vue';
import Search from '../../components/home/Search.vue';

// 示例代码字符串
</script>