import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/AboutView.vue'
import Card from '../views/Card.vue'
import Card2 from '../views/Card2.vue'
import Card3 from '../views/Card3.vue'
import defer from '../views/code_view/defer.vue'
import variateType from "../views/code_view/variateType.vue";
import methodAndFunction from "../views/code_view/methodAndFunction.vue";
import contextGo from "../views/code_view/contextGo.vue";
import syncMutex from "../views/code_view/syncMutex.vue";
import append from "../views/code_view/append.vue";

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
    {
      path: '/views/code_view/variateType.vue',
      name: 'variateType',
      component:variateType
    },{
      path: '/views/code_view/methodAndFunction.vue',
      name: 'methodAndFunction',
      component:methodAndFunction
    },{
      path: '/views/code_view/contextGo.vue',
      name: 'contextGo',
      component:contextGo
    },{
      path: '/views/code_view/syncMutex.vue',
      name: 'syncMutex',
      component:syncMutex
    },{
      path: '/views/code_view/append.vue',
      name: 'append',
      component:append
    },
  ]
})

export default router
