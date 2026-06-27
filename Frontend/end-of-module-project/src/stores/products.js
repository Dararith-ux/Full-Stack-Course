import { defineStore } from 'pinia'
import axios from 'axios'
export const useProductsStore = defineStore('products', {
    state: () => ({
        products: [],
        loading: false,
        error: null,
        inputSearchRef : null,
        filter: {
            category: 'all',
            search: '',
            sortBy: 'default'
        }
    }),
    getters: {
        filteredProducts: (state) => {
            let result = [...state.products]
            if (state.filter.category !== 'all') {
                result = result.filter(p => p.category === state.filter.category)
            }
            if (state.filter.search) {
                result = result.filter(p => p.title.toLowerCase().includes(state.filter.search.toLowerCase()))
            }
            switch (state.filter.sortBy) {
                case 'price-low': result.sort((a, b) => a.price - b.price); break
                case 'price-high': result.sort((a, b) => b.price - a.price); break
                case 'name': result.sort((a, b) => a.title.localeCompare(b.title)); break;
                default: break
            }
            return result
        },
        getProductById: (state) => (id) => {
            return state.products.find((p) => p.id == id)
        },
        finalPrice: () => (productPrice, productDiscount) => {
            return (productPrice - (productPrice * productDiscount / 100)).toFixed(2)
        }
    },
    actions: {
        async fetchProducts() {
            try {
                this.loading = true
                this.error = null
                const res = await axios.get("https://dummyjson.com/products")
                this.products = res.data.products
                console.log(this.products);
            } catch (error) {
                this.error = error.message
            } finally {
                this.loading = false
            }
        }
    }
})