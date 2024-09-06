<script setup lang="ts">
import HomePage from './components/home/HomePage.vue'
import CrayonClock from './components/home/TimeClock.vue';
import Head from './components/home/Head.vue'
import Card from "./components/home/Card.vue";
</script>

<template>
  <header>
    <HomePage/>
  </header>

  <div>
    <Head/>
  </div>
  <router-view />
  <Card/>

  <div style="position: absolute; top:90%" class="center">
    <center>
      <CrayonClock/>
    </center>
  </div>

</template>

<style>
.center {
  margin: auto;
  width: 100%;
}
</style>
