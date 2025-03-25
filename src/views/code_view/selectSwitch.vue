<template>
  <div class="layout">
    <div class="main-content">
      <h1>条件语句select和switch的差异</h1>
      <div>
        <h2>switch的特点：</h2>
        <p style="line-height: 2">1.用于基于不同条件执行不同动作，每一个 case 分支都是唯一的，从上至下逐一测试，直到匹配为止。<br>
          2.switch 语句执行的过程<b>从上至下</b>，直到找到匹配项，匹配项后面也不需要再加 break。<br>
          3.switch 默认情况下 <b>case 最后自带 break</b> 语句，匹配成功后就不会执行其他 case，如果我们需要执行后面的 case（下一条），可以使用
          <b>fallthrough无论下一个条件是否满足，都会执行</b> <br>4.不会阻塞。</p>
        <HighlightCode language="golang" biaoti="switch示例代码">
          package main

          import "fmt"

          func main() {

          switch 1 + 3 {
          case 2:
          fmt.Println("2、case ")
          fallthrough
          case 3:
          fmt.Println("3、case ")
          fallthrough
          case 4:
          fmt.Println("4、case ")
          fallthrough
          case 5:
          fmt.Println("5、case ")
          case 6:
          fmt.Println("6、case ")
          fallthrough
          default:
          fmt.Println("7、默认 case")
          }
          }

          // 输出结果
          //4、case
          //5、case
        </HighlightCode>
        <h3>————————————————————————</h3>
        <h2>select的特点：</h2>
        <p style="line-height: 2">
          1.只能用于通道操作，每个 case 必须是一个通道操作，要么是发送要么是接收。<br>
          2.会监听所有指定的通道上的操作，一旦其中一个通道准备好就会执行相应的代码块。<br>
          3.如果多个通道都准备好，那么 select 语句会随机选择一个通道执行。如果所有通道都没有准备好，那么执行 default 块中的代码。
          <br>4.如果没有 default 子句，select 将阻塞，直到某个通道可以运行</p>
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