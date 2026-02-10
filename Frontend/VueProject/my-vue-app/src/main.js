import { createApp } from 'vue'
import App from './App.vue'
import router from './router/router.js'
import './asset/main.css'

const app = createApp(App)
app.use(router)  // Install router
app.mount('#app')