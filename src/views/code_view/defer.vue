<template>
  <div class="layout">
    <div class="main-content">
      <h1>主要内容</h1>
      <h2>执行顺序和作用域内变量在传递时的特点</h2>
      <div>
        <h3>defer 的执行顺序</h3>
        <HighlightCode language="golang" biaoti="defer 语句是按照后进先出的顺序执行的">package main
          import (
          "fmt"
          )
          func main() {
          fmt.Println("A")

          defer fmt.Println("B")
          defer fmt.Println("C")

          fmt.Println("D")
          }
        </HighlightCode>
        <h3>作用域内变量在传递时的特点</h3>
        <HighlightCode language="golang" biaoti="捕获变量的当前状态">package main

          import (
          "fmt"
          )

          func main() {
          x := 10

          defer fmt.Println(x) // 捕获的是 x 此时的值 10

          x = 20
          fmt.Println(x)
          }
        </HighlightCode>

      </div>
    </div>
    <div class="sidebar">
      <Search></Search>
      <h2>侧边栏</h2>
      <ul>
        <li>最新文章</li>
        <li>推荐阅读</li>
        <li>标签</li>
        <li>友情链接</li>

      </ul>
    </div>

  </div>
</template>

<script setup lang="ts">
import HighlightCode from '../../components/home/HighlightCode.vue';
import Search from '../../components/home/Search.vue';

// 示例代码字符串
</script>

<style scoped>
.layout {
  display: grid;
  grid-template-columns: 3fr 1fr;
  gap: 20px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  box-sizing: border-box;
  font-family: Arial, sans-serif;
}

.main-content {
  min-height: 80vh;
  background-color: #ffffff;
  padding: 20px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
}

.sidebar {
  max-height: 40vh;

  background-color: #f4f4f4;
  padding: 20px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
}

h1, h2 {
  font-weight: bold;
  color: #333;
}

p {
  font-size: 16px;
  line-height: 1.6;
  color: #666;
}

ul {
  list-style: none;
  padding: 0;
}

li {
  margin: 10px 0;
  padding: 10px;
  background-color: #ffffff;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  color: #333;
}
</style>

