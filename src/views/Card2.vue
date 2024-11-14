<template>
  <div class="layout">
    <div class="main-content">
      <h1>主要内容</h1>
      <p>这里是主内容区域，放置文章、博客内容等。</p>
      <div>
        <h1>代码高亮示例</h1>
        <HighlightCode language="javascript">
          cars=["BMW",  "Volvo","Saab","Ford"];
          var i=0;
          while (cars[i])
          {
          document.write(cars[i] + "<br>");
          i++;
          }
        </HighlightCode>
      </div>
    </div>
    <div class="sidebar">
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

<script  setup lang="ts">
import HighlightCode from '../components/home/HighlightCode.vue';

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
      background-color: #ffffff;
      padding: 20px;
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
      border-radius: 8px;
    }

    .sidebar {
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

