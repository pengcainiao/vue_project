<template>
  <div class="layout">
    <div class="main-content">
      <HighlightCode language="golang" biaoti="使用 reflect 包">
        func main() {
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
    <div class="sidebar">
      <Search></Search>
    </div>

  </div>
</template>
<script setup lang="ts">
import HighlightCode from "../../components/home/HighlightCode.vue";
import Search from "../../components/home/Search.vue";
</script>

