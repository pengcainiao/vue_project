<template>
  <div class="layout">
    <div class="main-content">
      <h1 :style="{ textAlign: 'center' }">主要内容</h1>
      <h2>go在运行的过程中，如何判断变量类型。</h2>
      <div>
        <h3>texts</h3>
        <HighlightCode language="golang" biaoti="使用 reflect 包">func main() {
          var a int = 42
          var b string = "hello"
          var c float64 = 3.14
          // 使用 reflect.TypeOf 检查变量类型
          fmt.Println("Type of a:", reflect.TypeOf(a))
          fmt.Println("Type of b:", reflect.TypeOf(b))
          fmt.Println("Type of c:", reflect.TypeOf(c))
          }
        </HighlightCode>
      </div>
    </div>
    <div class="sidebar">
      <Search></Search>
    </div>

  </div>
</template>

<script setup lang="ts">
import HighlightCode from '../components/home/HighlightCode.vue';
import Search from '../components/home/Search.vue';

// 示例代码字符串
</script>

<style scoped>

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


