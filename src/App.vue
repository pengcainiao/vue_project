<script>
import particlesDirective from '@/directives/particles.js';
export default {
  directives: {
    particles: particlesDirective,
  },
};
</script>

<template>
  <div v-particles="'/path/to/particles.json'" class="particles-container">
    <div class="background">
      <div id="app">
        <header class="hero">
          <div class="overlay">
            <h1 class="title">Welcome to My Personal Homepage</h1>
            <p class="subtitle">I'm a Developer, Designer, and Content Creator</p>
          </div>
        </header>
        <section class="about">
          <h2>About Me</h2>
          <p>
            Hello! I'm [Your Name]. I love to create visually appealing and highly functional websites.
            I have a passion for learning new technologies and improving my skills.
          </p>
        </section>
        <section class="contact">
          <h2>Contact Me</h2>
          <p>You can reach me at <a href="mailto:your-email@example.com">your-email@example.com</a></p>
        </section>
      </div>
    </div>
  </div>
</template>

<style>
.particles-container {
  position: relative;
  width: 100%;
  height: 100vh; /* 充满整个视窗高度 */
}
</style>
