import {createApp} from 'vue'
import App from './App.vue'
import router from './router'
import Particles from 'particles.vue3'
import "@/assets/fonts/font.css"
import 'swiper/swiper-bundle.css';
import { Swiper, SwiperSlide } from 'swiper/vue';

const app = createApp(App)
app.use(router)
app.use(Particles)

app.mount('#app')
