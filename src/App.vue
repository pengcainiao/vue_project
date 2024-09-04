<script setup lang="ts">
import HomePage from './components/HomePage.vue'
import CrayonClock from './components/TimeClock.vue';
</script>

<template>
  <header>
    <HomePage />
  </header>
  <div  style="position: absolute;" class="center">
    <center> <CrayonClock /></center>
  </div>
</template>

<style>
.center {
  margin: auto;
  width: 100%;
  padding: 10px;
}
</style>
