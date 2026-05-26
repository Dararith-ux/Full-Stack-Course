import { defineStore } from 'pinia'
import { useCartStore } from './cart'

export const useUserStore = defineStore('user', {
  state: () => ({
    user: null,
    isLoggedIn: false,
    orderHistory: []
  }),
  getters: {
    userName: (state) => state.user?.name || 'Guest',
    userEmail: (state) => state.user?.email || '',
    orderCount: (state) => state.orderHistory.length
  },
  actions: {
    login(email) {
      const user = {
        id: Date.now(),
        name: email.split('@')[0],
        email
      }

      this.user = user
      this.isLoggedIn = true
      localStorage.setItem('user', JSON.stringify(user))

      const cartStore = useCartStore()
      cartStore.loadFromLocalStorage()
    },
    logout() {
      this.user = null
      this.isLoggedIn = false
      localStorage.removeItem('user')

      const cartStore = useCartStore()
      cartStore.clearCart()
    },
    addOrder(orderData) {
      const order = {
        id: Date.now(),
        date: new Date().toISOString(),
        items: orderData.items,
        total: orderData.total,
        status: 'processing'
      }

      this.orderHistory.push(order)
      localStorage.setItem('orderHistory', JSON.stringify(this.orderHistory))
    },
    loadUserData() {
      const savedUser = localStorage.getItem('user')
      if (savedUser) {
        this.user = JSON.parse(savedUser)
        this.isLoggedIn = true
      }

      const savedOrder = localStorage.getItem('orderHistory')
      if (savedOrder) {
        this.orderHistory = JSON.parse(savedOrder)
      }
    }
  }
})
