import { defineStore } from 'pinia'
import { useLocalStorage } from '@/composables/useLocalStorage'

const ORDER_STATUSES = ['pending', 'delivered', 'completed']

export const useOrdersStore = defineStore('orders', {
  state: () => {
    const { value } = useLocalStorage('orders', [])

    return {
      orders: value.value,
    }
  },
  getters: {
    hasOrders: (state) => state.orders.length > 0,
  },
  actions: {
    saveOrders() {
      const { setValue } = useLocalStorage('orders', [])
      setValue(this.orders)
    },
    addOrder(order) {
      this.orders.unshift({
        ...order,
        status: ORDER_STATUSES.includes(order.status) ? order.status : 'pending',
      })
      this.saveOrders()
    },
    updateOrderStatus(orderId, status) {
      if (!ORDER_STATUSES.includes(status)) return

      const order = this.orders.find((item) => item.id === orderId)
      if (!order) return

      order.status = status
      this.saveOrders()
    },
  },
})
