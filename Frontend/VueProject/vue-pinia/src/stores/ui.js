import { defineStore } from 'pinia'

export const useUIStore = defineStore('ui', {
  state: () => ({
    notifications: [],
    isCreateModalOpen: false,
    isSidebarOpen: false,
    theme: 'light'
  }),
  
  actions: {
    showNotification(message, type = 'info') {
      const notification = {
        id: Date.now(),
        message,
        type // 'success', 'error', 'info', 'warning'
      }
      
      this.notifications.push(notification)
      
      // Auto-remove after 3 seconds
      setTimeout(() => {
        this.removeNotification(notification.id)
      }, 3000)
    },
    
    removeNotification(id) {
      this.notifications = this.notifications.filter(n => n.id !== id)
    },
    
    openCreateModal() {
      this.isCreateModalOpen = true
    },
    
    closeCreateModal() {
      this.isCreateModalOpen = false
    },
    
    toggleSidebar() {
      this.isSidebarOpen = !this.isSidebarOpen
    },
    
    toggleTheme() {
      this.theme = this.theme === 'light' ? 'dark' : 'light'
    }
  }
}, {
  persist: {
    paths: ['theme'] // Only persist theme
  }
})