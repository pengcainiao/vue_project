<template>
  <div class="layout">
    <div class="main-content">
      <h1>邮箱格式校验</h1>
      <div>
        <HighlightCode language="golang" biaoti="示例代码">
          func VerifyEmailFormat(email string) bool {
          pattern := `^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$` //匹配电子邮箱
          reg := regexp.MustCompile(pattern)
          return reg.MatchString(email)
          }

          var email = strings.ReplaceAll(in.GetEmail(), " ", "")

          if !VerifyEmailFormat(email) || len(email) == 0 {
          log.Errorf("CheckEmail email fail, %v ", in.GetEmail())
          return nil, grpcerr.BadEmail
          }

        </HighlightCode>
      </div>

    </div>
    <div class="sidebar">
      <SearchV2></SearchV2>
    </div>
  </div>
</template>

<script setup lang="ts">
import HighlightCode from '../../components/home/HighlightCodeLong.vue';
import SearchV2 from '../../components/home/SearchV2.vue';

// 示例代码字符串
</script>