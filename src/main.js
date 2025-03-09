import {createApp} from 'vue'
import App from './App.vue'
import router from './router'
import Particles from 'particles.vue3'
import "@/assets/fonts/font.css"
import "@/assets/global.css"
import 'swiper/swiper-bundle.css';
// import { Swiper, SwiperSlide } from 'swiper/vue';
import 'highlight.js/styles/atom-one-dark.css'
import 'highlight.js/lib/common'
import hljsVuePlugin from '@highlightjs/vue-plugin'

const  texts= {
    'hc':'giugiugiugui',
    'zvbv':'gu'
}

const app = createApp(App)
app.use(router)
app.use(Particles)
app.use(hljsVuePlugin)

app.mount('#app')
