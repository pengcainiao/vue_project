import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/AboutView.vue'
import Card from '../views/Card.vue'
import Card2 from '../views/Card2.vue'
import Card3 from '../views/Card3.vue'
import defer from '../views/code_view/defer.vue'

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
      name: 'Card2',
      component: Card2
    },
    {
      path: '/card3',
      name: 'card3',
      component: Card3
    },
    {
      path: '/views/code_view/defer.vue',
      name: 'defer',
      component: defer
    },
  ]
})

export default router
