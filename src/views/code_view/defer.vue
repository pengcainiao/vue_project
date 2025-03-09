<template>
  <div class="layout">
    <div class="main-content">
      <h1>主要内容</h1>
      <div>
        <h3>————————————————————————</h3>
        <h3>defer 的执行顺序</h3>
        <HighlightCode language="golang" biaoti="defer 语句是按照后进先出的顺序执行的">
          package main

          import (
          "fmt"
          )

          func main() {
          fmt.Println("A")

          defer fmt.Println("B")
          defer fmt.Println("C")

          fmt.Println("D")
          // 输出结果
          //A
          //D
          //C
          //B
          }

        </HighlightCode>
        <h3>————————————————————————</h3>
        <h3>作用域内变量在传递时的特点</h3>
        <HighlightCode language="golang" biaoti="捕获变量的当前状态">
          package main

          import (
          "fmt"
          )

          func main() {
          x := 10

          defer fmt.Println(x) // 捕获的是 x 此时的值 10

          x = 20
          fmt.Println(x)
          //输出结果
          //20
          //10
          }
        </HighlightCode>
        <h3>————————————————————————</h3>
        <HighlightCodeClear language="golang" biaoti="特点总结">
          1.defer 语句用于在函数结束时执行特定操作，方便资源管理和错误处理。

          2.defer 的执行顺序是后进先出，即最后定义的先执行。

          3.defer 的参数在声明时求值，延迟执行它们的主体。

          4.defer 可以用于文件处理、锁管理等场景，以确保资源的正确释放，提升代码的可读性和安全性。

          5.defer 语句的执行不会返回值，它仅用于在函数结束时执行特定操作。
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