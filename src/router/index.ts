import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/golang_code/tencentcloudEmail.vue'
import Card from '../views/Card.vue'
import Card2 from '../views/code_view/defer.vue'
import Card3 from '../views/Card3.vue'
import defer from '../views/code_view/defer.vue'
import variateType from "../views/code_view/variateType.vue";
import methodAndFunction from "../views/code_view/methodAndFunction.vue";
import contextGo from "../views/code_view/contextGo.vue";
import syncMutex from "../views/code_view/syncMutex.vue";
import append from "../views/code_view/sliceAppend.vue";
import mapDetail from "../views/code_view/mapDetail.vue";
import channelDetail from "../views/code_view/channelDetail.vue";
import mutexDetail from "../views/code_view/mutexDetail.vue";
import GMPDetail from "../views/code_view/GMPDetail.vue";
import selectSwitch from "../views/code_view/selectSwitch.vue";

import tencentCloudEmail from "../views/golang_code/tencentcloudEmail.vue";
import qqEmail from "../views/golang_code/qqEmail.vue";
import verifyEmailFormat from "../views/golang_code/verifyEmailFormat.vue";
import errorsNew from "../views/golang_code/errorsNew.vue";
import deferFor from "../views/golang_code/deferFor.vue";

import delPolicy from "../views/redis/delPolicy.vue";
import memPolicy from "../views/redis/memPolicy.vue";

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
      path: '/views/code_view/sliceAppend.vue',
      name: 'append',
      component:append
    },{
      path: '/views/code_view/mapDetail.vue',
      name: 'mapDetail',
      component:mapDetail
    },{
      path: '/views/code_view/channelDetail.vue',
      name: 'channelDetail',
      component:channelDetail
    },{
      path: '/views/code_view/mutexDetail.vue',
      name: 'mutexDetail',
      component:mutexDetail
    },{
      path: '/views/code_view/selectSwitch.vue',
      name: 'selectSwitch',
      component:selectSwitch
    },{
      path: '/views/code_view/GMPDetail.vue',
      name: 'GMPDetail',
      component:GMPDetail
    },{
      path: '/views/golang_code/tencentcloudEmail.vue',
      name: 'tencentCloudEmail',
      component:tencentCloudEmail
    },{
      path: '/views/golang_code/qqEmail.vue',
      name: 'qqEmail',
      component:qqEmail
    },{
      path: '/views/golang_code/verifyEmailFormat.vue',
      name: 'verifyEmailFormat',
      component:verifyEmailFormat
    },{
      path: '/views/golang_code/deferFor.vue',
      name: 'deferFor',
      component:deferFor
    },{
      path: '/views/golang_code/errorsNew.vue',
      name: 'errorsNew',
      component:errorsNew
    },{
      path: '/views/redis/delPolicy.vue',
      name: 'delPolicy',
      component:delPolicy
    },{
      path: '/views/redis/memPolicy.vue',
      name: 'memPolicy',
      component:memPolicy
    },
  ]
})

export default router
