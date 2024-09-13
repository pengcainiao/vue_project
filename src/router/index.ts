import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/AboutView.vue'
import Card from '../views/Card.vue'
import Card2 from '../views/Card2.vue'
import Card3 from '../views/Card3.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Card
    },
    {
      path: '/about',
      name: 'about',
      component: HomeView
    },
    {
      path: '/card2',
      name: 'card2',
      component: Card2
    },
    {
      path: '/card3',
      name: 'card3',
      component: Card3
    },
  ]
})

export default router
