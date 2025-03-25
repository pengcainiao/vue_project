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


</template>

<style>
.center {
  margin: auto;
  width: 100%;
}

</style>
