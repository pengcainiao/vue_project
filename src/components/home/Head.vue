<template>
  <nav class="navbar">
    <ul class="nav-list">
      <li class="nav-item"><router-link to="/">Home</router-link></li>
      <li class="nav-item"><router-link to="/about">About</router-link></li>
      <li class="nav-item"><a href="#">Services</a></li>
      <li class="nav-item"><a href="#">Contact</a></li>
    </ul>
  </nav>
</template>

<script>
export default {
  name: 'Heard'
}
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  width: 100%;
  left: 0px;
  background-color: rgba(75, 58, 58, 0.7); /* 半透明背景 */
  color: #2fb8d7;
  padding: 1rem 2rem;
  box-shadow: 0 2px 4px rgba(222, 31, 31, 0.1);
  z-index: 1000; /* 确保导航栏在页面顶部 */
}

.nav-list {
  list-style-type: none;
  display: flex;
  justify-content: space-around;
  margin: 0;
  padding: 0;
}

.nav-item a {
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
}

.nav-item a:hover {
  background-color: rgba(91, 211, 194, 0.23);
  border-radius: 8px;
}
</style>
