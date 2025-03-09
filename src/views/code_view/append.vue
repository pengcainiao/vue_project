<template>
  <div class="layout">
    <div class="main-content">
      <h1>切片扩容实现的原理</h1>
      <div>
        <a>在 Go 语言中，切片是一种动态数组，它基于数组实现，并具有灵活扩展的能力。</a>
        <HighlightCode language="golang" biaoti="示例代码">
          package main

          import "fmt"

          func main() {
          arr := make([]int, 0)
          var alen, acap, bc int
          for i := 0; i < 20000; i++ {

          alen = len(arr)
          acap = cap(arr)

          if bc != acap {
          bc = acap
          fmt.Println("len为", alen, "cap为", acap)
          }
          arr = append(arr, i)
          }
          //输出结果:
          //len为 1 cap为 1
          //len为 2 cap为 2
          //len为 3 cap为 4
          //len为 5 cap为 8
          //len为 9 cap为 16
          //len为 17 cap为 32
          //len为 33 cap为 64
          //len为 65 cap为 128
          //len为 129 cap为 256
          //len为 257 cap为 512
          //len为 513 cap为 848
          //len为 849 cap为 1280
          //len为 1281 cap为 1792
          //len为 1793 cap为 2560
          //len为 2561 cap为 3408
          //len为 3409 cap为 5120
          //len为 5121 cap为 7168
          //len为 7169 cap为 9216
          //len为 9217 cap为 12288
          //len为 12289 cap为 16384
          //len为 16385 cap为 21504

          brr = append(brr, 0)
          b := []int{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}
          brr = append(brr, b...)
          fmt.Println("len为", len(brr), "cap为", cap(brr))
          //输出结果:len为 11 cap为 12
          }
        </HighlightCode>
        <h3>————————————————————————</h3>
        <HighlightCodeClear language="golang" biaoti="总结">
          1.结果依次是：0,1,2,4,8,16,32,64,128,256,512,848,1280,1792...
          但到了512之后,就变成了848,1280,1792每次都是扩容了四分之一左右;
          切片的扩容是通过创建一个新的底层数组来实现的，通常新数组的容量是原数组的两倍。

          2.在添加新元素时，如果当前切片的长度超过容量，Go 会自动扩充切片的容量，并将旧数据复制到新数组。
          这种设计使得切片在增加元素时能够保持高效，尤其是在处理大量数据时。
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