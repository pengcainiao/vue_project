<template>
  <div class="layout">
    <div class="main-content">
      <h1>errors.New及errors.New().Error()</h1>
      <div>
        <a> errors.New 定义返回error结构体，可通过err.Error()将错误信息提取处理</a>
        <HighlightCodeLong language="golang" biaoti="示例代码">
          package main

          import (
          "errors"
          "fmt"
          "github.com/google/martian/v3/log"
          )

          func main() {

          ss := errors.New("今日代儲已達上限，請聯繫一級代理")

          log.Errorf("err:%v", ss)
          // 2025/03/25 16:52:58 ERROR: err:今日代儲已達上限，請聯繫一級代理
          if ss.Error() == "今日代儲已達上限，請聯繫一級代理" {
          fmt.Println("1111")
          fmt.Println(ss.Error())
          } else {
          fmt.Println("2222")
          }
          // 输出结果
          //1111
          //今日代儲已達上限，請聯繫一級代理
          }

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