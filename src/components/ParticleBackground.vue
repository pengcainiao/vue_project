<!-- src/components/ParticleBackground.vue -->
<template>
  <vue-particles id="tsparticles" :options="particlesOptions"></vue-particles>
</template>

<script setup>
import { ref } from 'vue';
import VueParticles from 'vue3-particles';

const particlesOptions = ref({
  fpsLimit: 60,
  particles: {
    number: {
      value: 80,
      density: {
        enable: true,
        value_area: 800,
      },
    },
    color: {
      value: '#ffffff',
    },
    shape: {
      type: 'circle',
    },
    opacity: {
      value: 0.5,
      random: false,
    },
    size: {
      value: 3,
      random: true,
    },
    line_linked: {
      enable: true,
      distance: 150,
      color: '#ffffff',
      opacity: 0.4,
      width: 1,
    },
    move: {
      enable: true,
      speed: 6,
      direction: 'none',
      random: false,
      straight: false,
      out_mode: 'out',
      attract: {
        enable: false,
      },
    },
  },
  detectRetina: true,
});
</script>

<style>
#tsparticles {
  position: absolute;
  width: 100%;
  height: 100%;
  z-index: -1;
}
</style>
