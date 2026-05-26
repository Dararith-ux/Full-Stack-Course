import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
  state: () => ({
    cartItems: []
  }),
  getters: {
    itemCount: (state) => {
      return state.cartItems.reduce((total, item) => total + item.quantity, 0)
    },
    subtotalPrice: (state) => {
      return state.cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
    },
    isEmpty: (state) => {
      return state.cartItems.length === 0
    }
  },
  actions: {
    hasItem(productId) {
      return this.cartItems.some((item) => item.id === productId)
    },
    addItem(product) {
      const existingItem = this.cartItems.find((item) => item.id === product.id)

      if (existingItem) {
        existingItem.quantity += 1
      } else {
        this.cartItems.push({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1
        })
      }

      this.saveToLocalStorage()
    },
    removeItem(productId) {
      this.cartItems = this.cartItems.filter((item) => item.id !== productId)
      this.saveToLocalStorage()
    },
    updateQuantity(productId, quantity) {
      const item = this.cartItems.find((cartItem) => cartItem.id === productId)

      if (!item) {
        return
      }

      if (quantity <= 0) {
        this.removeItem(productId)
        return
      }

      item.quantity = quantity
      this.saveToLocalStorage()
    },
    saveToLocalStorage() {
      localStorage.setItem('cart', JSON.stringify(this.cartItems))
    },
    loadFromLocalStorage() {
      const saved = localStorage.getItem('cart')

      if (saved) {
        this.cartItems = JSON.parse(saved)
      }
    },
    clearCart() {
      this.cartItems = []
      this.saveToLocalStorage()
    }
  }
})
