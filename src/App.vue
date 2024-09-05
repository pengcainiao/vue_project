<script setup lang="ts">
import HomePage from './components/HomePage.vue'
import CrayonClock from './components/TimeClock.vue';
import Heard from './components/Heard.vue'
</script>

<template>
  <header>
    <HomePage/>
  </header>

  <div>
    <Heard/>
  </div>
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
