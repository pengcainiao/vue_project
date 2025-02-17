<script setup lang="ts">
import HomePage from './components/home/HomePage.vue'
import CrayonClock from './components/home/TimeClock.vue';
import Head from './components/home/Head.vue'
</script>

<template>
  <header>
    <HomePage/>
  </header>

  <div style="position: absolute; top:5%; max-height: 90%; width: 100%;">
    <Head/>
  </div>

  <div style="position: absolute; top:92%;" class="center">
    <center>
      <CrayonClock/>
    </center>
    <!-- 备案号 -->
    <footer>
      <p style="text-align: center; margin-top: 20px;">
        <a href="https://beian.miit.gov.cn/" target="_blank" style="color:#ffffff;text-decoration: none;">备案号:鄂ICP备2023017847号-2</a>
      </p>
    </footer>
  </div>

</template>

<style>
.center {
  margin: auto;
  width: 100%;
}

</style>
