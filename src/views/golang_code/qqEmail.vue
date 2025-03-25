<template>
  <div class="layout">
    <div class="main-content">
      <h1>qq邮箱发送模板</h1>
      <div>
        <HighlightCodeLong language="golang" biaoti="示例代码">
          package main

          import (
          "fmt"
          "gopkg.in/gomail.v2"
          )

          type Service struct{}

          type Emailv2 struct {
          to      string "to" // 多个用 ; 分隔
          subject string "subject"
          msg     string "msg"
          }

          const (
          EMAIL_USER     = "277936433@qq.com"
          EMAIL_PASSWORD = "------"
          EMAIL_SERVER   = "smtp.qq.com"
          EMAIL_PORT     = 465 // SSL/TLS端口
          )

          func main() {
          err := (&Service{}).SendEmail(&Emailv2{
          to:      "12068761@qq.com",
          subject: "yanzhenma",
          msg:     "验证码 1234",
          })
          if err != nil {
          fmt.Println("err", err)
          }
          fmt.Println("end")
          }

          func (s *Service) SendEmail(email *Emailv2) error {
          m := gomail.NewMessage()
          m.SetHeader("From", EMAIL_USER)
          m.SetHeader("To", email.to)
          m.SetHeader("Subject", email.subject)
          m.SetBody("text/plain", email.msg)
          d := gomail.NewDialer(EMAIL_SERVER, EMAIL_PORT, EMAIL_USER, EMAIL_PASSWORD)
          // Send the email
          err := d.DialAndSend(m)
          if err != nil {
          fmt.Println("err:", err)
          }
          return err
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