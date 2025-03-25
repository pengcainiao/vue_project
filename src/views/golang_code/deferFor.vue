<template>
  <div class="layout">
    <div class="main-content">
      <h1>defer在for循环里变量的表现</h1>
      <div>
        <a> 这里涉及到两个知识点，第一个是defer的先进后出的特点；第二个是for循环本身的特点</a>
        <HighlightCodeLong language="golang" biaoti="示例代码">
          package main

          import "fmt"

          func main() {
          try1()
          try2()
          try3()
          }

          func try1() {
          for i := 0; i < 3; i++ {
          defer fmt.Println(i)
          }
          fmt.Println("end")
          }
          // 输出结果
          //end
          //2
          //1
          //0


          func try2() {
          for i := 0; i < 3; i++ {
          defer func() {
          defer fmt.Println(i)
          }()
          }
          fmt.Println("end")
          }
          // 输出结果
          //end
          //3
          //3
          //3


          func try3() {
          for i := 0; i < 3; i++ {
          defer func(a int) {
          defer fmt.Println(a)
          }(i)
          }
          fmt.Println("end")
          }
          // 输出结果
          //end
          //2
          //1
          //0
        </HighlightCodeLong>
      </div>

    </div>
    <div class="sidebar">
      <SearchV2></SearchV2>
    </div>
  </div>
</template>

<script setup lang="ts">
import HighlightCodeLong from '../../components/home/HighlightCodeLong.vue';
import SearchV2 from '../../components/home/SearchV2.vue';

// 示例代码字符串
</script>