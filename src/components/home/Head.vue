<template>
  <nav class="navbar" @mousedown="startSwipe" @touchstart="startSwipe">
    <ul class="nav-list">
      <li :class="{'nav-item': true, active: isActive('/')}" @click="changeColor">
        <router-link to="/">主页</router-link>
      </li>
      <li :class="{'nav-item': true, active: isActive('/card2')}">
        <router-link to="/card2">golang笔记</router-link>
      </li>
      <li :class="{'nav-item': true, active: isActive('/about')}">
        <router-link to="/about">Go-代码实例</router-link>
      </li>
      <li :class="{'nav-item': true, active: isActive('/card3')}">
        <router-link to="/card3">后台系统</router-link>
      </li>
    </ul>
  </nav>
  <transition name="slide-fade">
    <router-view/>
  </transition>
</template>

<script>
import CrayonClock from "@/components/home/TimeClock.vue";

export default {
  name: 'Header',
  components: {CrayonClock},
  data() {
    return {
      startX: 0,
      endX: 0
    };
  },
  methods: {
    startSwipe(event) {
      this.startX = event.touches ? event.touches[0].clientX : event.clientX;
      window.addEventListener('mousemove', this.endSwipe, false);
      window.addEventListener('touchmove', this.endSwipe, false);
      window.addEventListener('mouseup', this.stopSwipe, false);
      window.addEventListener('touchend', this.stopSwipe, false);
    },
    endSwipe(event) {
      this.endX = event.touches ? event.touches[0].clientX : event.clientX;
    },
    stopSwipe() {
      const direction = this.endX - this.startX;
      const threshold = 50; // minimum swipe distance in pixels

      window.removeEventListener('mousemove', this.endSwipe, false);
      window.removeEventListener('touchmove', this.endSwipe, false);
      window.removeEventListener('mouseup', this.stopSwipe, false);
      window.removeEventListener('touchend', this.stopSwipe, false);

      if (direction > threshold) {
        this.navigate('left');
      } else if (direction < -threshold) {
        this.navigate('right');
      }
    },
    navigate(direction) {
      const routes = ['/', '/about', '/card2', '/card3'];
      let currentIndex = routes.indexOf(this.$route.path);
      if (direction === 'left' && currentIndex > 0) {
        this.$router.push(routes[currentIndex - 1]);
      } else if (direction === 'right' && currentIndex < routes.length - 1) {
        this.$router.push(routes[currentIndex + 1]);
      }
    },
    isActive(route) {
      return this.$route.path === route;
    }
  }
}
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  width: 100%;
  left: 0;
  background-color: rgba(75, 58, 58, 0.7); /* 半透明背景 */
  color: #2fb8d7;
  padding: 1rem 0;
  box-shadow: 0 2px 4px rgba(222, 31, 31, 0.1);
  z-index: 1000; /* 确保导航栏在页面顶部 */
}

.nav-list {
  list-style-type: none;
  display: flex;
  justify-content: space-around;
  left: 0;
  width: 100%;
  margin: 0;
  box-sizing: border-box;
  padding: 0;
}

.nav-item a {
  flex: 1;
  color: white;
  text-decoration: none;
  text-align: center; /* 文字居中 */
  padding: 0.5rem 1rem;
/*background-color: #2fb8d7;*/
}

.nav-item a:hover {
  background-color: rgba(91, 211, 194, 0.23);
  border-radius: 8px;
  cursor: pointer; /* 鼠标悬停时显示手型图标 */
}

.active a {
  background-color: rgba(222, 122, 31, 0.23);
  border-radius: 8px;
  padding: 0.5rem 1rem;
  width: 25%;
}

.slide-fade-enter-active, .slide-fade-leave-active {
  transition: all 0.5s ease;
}

.slide-fade-enter, .slide-fade-leave-to /* .slide-fade-leave-active in <2.1.8 */
{
  transform: translateX(100%);
  opacity: 0;
}
</style>
