import { defineStore } from 'pinia'
import { useProductsStore } from './products'
import { useLocalStorage } from '@/composables/useLocalStorage'
export const useCartStore = defineStore('cart', {
  state: () => {
    const { value } = useLocalStorage("cartItems", [])
    return {
      cartItems: value.value,
      loading: false,
      error: null,
      showCart: false
    }
  },
  getters: {
    itemCount: (state) => state.cartItems.reduce((total, item) => total + item.quantity, 0),
    subTotal: (state) =>
      state.cartItems.reduce((total, item) => total + item.price * item.quantity, 0),
    tax() {
      return Number((this.subTotal * 0.1).toFixed(2))
    },
    shipping() {
      return this.subTotal > 0 ? 5 : 0
    },
    total() {
      return Number((this.subTotal + this.tax + this.shipping).toFixed(2))
    }
  },
  actions: {
    saveCart(){
      const { setValue } = useLocalStorage("cartItems", [])
      setValue(this.cartItems)
    },
    addToCart(productId, quantity = 1) {
      const productStore = useProductsStore()
      const product = productStore.products.find((p) => p.id == productId)
      const safeQuantity = Math.max(1, Number(quantity) || 1)

      if (!product) {
        this.error = 'Product not found'
        return
      }

      const existingProduct = this.cartItems.find((item) => item.id === product.id)

      if (existingProduct) {
        existingProduct.quantity += safeQuantity
      } else {
        this.cartItems.push({
          id: product.id,
          title: product.title,
          price: product.price,
          thumbnail: product.thumbnail,
          quantity: safeQuantity,
          stock: product.stock
        })
      }
      this.saveCart()

    },
    updateQuantity(productId, quantity) {
      const cartItem = this.cartItems.find((item) => item.id === productId)

      if (!cartItem) return

      const nextQuantity = Math.max(1, Number(quantity) || 1)
      const maximum = cartItem.stock ?? nextQuantity
      cartItem.quantity = Math.min(nextQuantity, maximum)

      this.saveCart()
    },
    removeFromCart(productId) {
      this.cartItems = this.cartItems.filter((item) => item.id !== productId)
      this.saveCart()
    },
    clearCart() {
      this.cartItems = []
      this.saveCart()
    }
  }
})
