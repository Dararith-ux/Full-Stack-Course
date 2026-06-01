import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import './assets/style/style.css'
import { useUserStore } from './stores/user'
import { usePostsStore } from './stores/posts'
import { useUiStore } from './stores/ui'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

const userStore = useUserStore(pinia)
const postsStore = usePostsStore(pinia)
const uiStore = useUiStore(pinia)

userStore.ensureSeedUsers()
postsStore.loadPosts()
uiStore.hydrateTheme()

app.mount('#app')
