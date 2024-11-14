import {createApp} from 'vue'
import App from './App.vue'
import router from './router'
import Particles from 'particles.vue3'
import "@/assets/fonts/font.css"
import 'swiper/swiper-bundle.css';
// import { Swiper, SwiperSlide } from 'swiper/vue';
import 'highlight.js/styles/atom-one-dark.css'
import 'highlight.js/lib/common'
import hljsVuePlugin from '@highlightjs/vue-plugin'
import HighlightCode from './components/home/HighlightCode.vue';


const app = createApp(App)
app.use(router)
app.use(Particles)
app.use(hljsVuePlugin)

app.mount('#app')
