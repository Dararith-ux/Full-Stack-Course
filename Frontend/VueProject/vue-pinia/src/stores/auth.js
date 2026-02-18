import { defineStore } from 'pinia'
import { usePostsStore } from './posts'
import { useUIStore } from './ui'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: null
  }),
  
  getters: {
    isLoggedIn: (state) => !!state.token,
    userName: (state) => state.user?.name || 'Guest',
    userRole: (state) => state.user?.role || 'guest'
  },
  
  actions: {
    login(email, password) {
      // Mock authentication
      this.user = {
        id: Date.now(),
        name: email.split('@')[0],
        email: email,
        role: email.includes('admin') ? 'admin' : 'user',
        avatar: email.charAt(0).toUpperCase()
      }
      this.token = 'token-' + Date.now()
      
      // Load user's posts
      const postsStore = usePostsStore()
      postsStore.fetchPosts()
      
      // Show success message
      const uiStore = useUIStore()
      uiStore.showNotification('Welcome back!', 'success')
    },
    
    logout() {
      this.user = null
      this.token = null
      
      // Clear posts
      const postsStore = usePostsStore()
      postsStore.clearPosts()
      
      // Show message
      const uiStore = useUIStore()
      uiStore.showNotification('Logged out successfully', 'info')
    },
    
    updateProfile(updates) {
      if (this.user) {
        this.user = { ...this.user, ...updates }
      }
    }
  }
}, {
  persist: {
    paths: ['user', 'token'] // Persist auth data
  }
})