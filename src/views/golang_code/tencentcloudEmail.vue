<template>
  <div class="layout">
    <div class="main-content">
      <h1>腾讯云邮箱发送模板</h1>
      <div>
        <HighlightCode language="golang" biaoti="示例代码">
          package main

          import (
          "context"
          "fmt"
          "github.com/tencentcloud/tencentcloud-sdk-go/tencentcloud/common"
          "github.com/tencentcloud/tencentcloud-sdk-go/tencentcloud/common/errors"
          "github.com/tencentcloud/tencentcloud-sdk-go/tencentcloud/common/profile"
          ses "github.com/tencentcloud/tencentcloud-sdk-go/tencentcloud/ses/v20201002"
          )

          type Config struct {
          Email Email `yaml:"email"`
          }

          type Email struct {
          SecretId         string `yaml:"secretId" json:"secretId"`
          SecretKey        string `yaml:"secretKey" json:"secretKey"`
          FromEmailAddress string `yaml:"fromEmailAddress" json:"fromEmailAddress"`
          TemplateId       int64  `yaml:"templateId" json:"templateId"`
          }

          type emailServer struct {
          Client *ses.Client
          Config *Config
          }

          func main() {
          ser, err := NewEmailServer(&Config{
          Email: Email{
          SecretId:         "----",
          SecretKey:        "-----",
          FromEmailAddress: "-----",
          TemplateId:       63868,
          },
          })
          if err != nil {
          fmt.Println("ser err:", err)
          }
          resp, err := ser.SendNormalEmail(context.Background(), &SendNormalEmailRequest{
          Email:   "277936433@qq.com",
          Content: "123444",
          })
          fmt.Println("resp:", resp, "err:", err)
          }

          func NewEmailServer(cfg *Config) (*emailServer, error) {
          s := &emailServer{}
          credential := common.NewCredential(
          cfg.Email.SecretId,
          cfg.Email.SecretKey,
          )
          s.Config = cfg

          // 配置区域，如：ap-guangzhou
          cpf := profile.NewClientProfile()
          cpf.HttpProfile.Endpoint = "ses.tencentcloudapi.com"

          // 创建SES客户端
          client, err := ses.NewClient(credential, "ap-singapore", cpf)
          if err != nil {
          fmt.Errorf("NewEmailServer NewClient fail,err:%v", err)
          }
          s.Client = client
          return s, nil
          }

          type SendNormalEmailRequest struct {
          Email   string
          Content string
          }

          func (e *emailServer) SendNormalEmail(ctx context.Context, in *SendNormalEmailRequest) (int, error) {
          // 创建请求对象
          request := ses.NewSendEmailRequest()

          // 设置请求参数
          request.FromEmailAddress = common.StringPtr(e.Config.Email.FromEmailAddress)
          request.Destination = common.StringPtrs([]string{in.Email})
          request.Subject = common.StringPtr("验证码")
          request.Template = &ses.Template{
          TemplateID:   common.Uint64Ptr(uint64(e.Config.Email.TemplateId)),
          TemplateData: common.StringPtr(fmt.Sprintf(`{"code":"%s"}`, in.Content)),
          }
          // 你还可以设置其他参数，例如：CC, BCC 等

          // 发送电子邮件
          response, err := e.Client.SendEmail(request)
          if _, ok := err.(*errors.TencentCloudSDKError); ok {
          fmt.Errorf("An API error has returned: %s", err)
          }
          if err != nil {
          fmt.Errorf("Failed to send email: %s", err)
          return 1, err
          }
          // 输出响应
          fmt.Println("Send email success, response: %s", response.ToJsonString())
          return 2, nil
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