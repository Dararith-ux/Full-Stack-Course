import { defineStore } from 'pinia'

export const useProductsStore = defineStore('products', {
  state: () => ({
    products: [
      {
        id: 1,
        name: 'Laptop',
        price: 999,
        category: 'electronics',
        image: '💻',
        description: 'Powerful laptop for work and gaming',
        rating: 4.5,
        stock: 15
      },
      {
        id: 2,
        name: 'Smartphone',
        price: 699,
        category: 'electronics',
        image: '📱',
        description: 'Latest smartphone with great features',
        rating: 4.2,
        stock: 20
      },
      {
        id: 3,
        name: 'Headphones',
        price: 199,
        category: 'electronics',
        image: '🎧',
        description: 'High-quality headphones for immersive audio',
        rating: 4.0,
        stock: 25
      },
      {
        id: 4,
        name: 'Coffee Maker',
        price: 49,
        category: 'home appliances',
        image: '☕',
        description: 'Brew delicious coffee at home',
        rating: 4.3,
        stock: 30
      },
      {
        id: 5,
        name: 'Blender',
        price: 89,
        category: 'home appliances',
        image: '🍹',
        description: 'Blend your favorite drinks with ease',
        rating: 4.1,
        stock: 25
      },
      {
        id: 6,
        name: 'Vacuum Cleaner',
        price: 149,
        category: 'home appliances',
        image: '🧹',
        description: 'Keep your home clean with this powerful vacuum cleaner',
        rating: 4.4,
        stock: 20
      },
      {
        id: 7,
        name: 'T-Shirt',
        price: 19,
        category: 'clothing',
        image: '👕',
        description: 'Comfortable and stylish t-shirt for everyday wear',
        rating: 4.0,
        stock: 50
      },
      {
        id: 8,
        name: 'Jeans',
        price: 49,
        category: 'clothing',
        image: '👖',
        description: 'Classic jeans with a modern fit',
        rating: 4.2,
        stock: 40
      },
      {
        id: 9,
        name: 'Sneakers',
        price: 89,
        category: 'clothing',
        image: '👟',
        description: 'Trendy sneakers for casual wear',
        rating: 4.3,
        stock: 30
      }
    ],
    categories: ['all', 'electronics', 'accessories', 'clothing', 'home appliances'],
    selectedCategory: 'all',
    searchQuery: '',
    sortBy: 'name',
    priceRange: [0, 2000]
  }),
  getters: {
    filteredProducts: (state) => {
      let filtered = [...state.products]

      if (state.selectedCategory !== 'all') {
        filtered = filtered.filter((product) => product.category === state.selectedCategory)
      }

      if (state.searchQuery) {
        filtered = filtered.filter((product) =>
          product.name.toLowerCase().includes(state.searchQuery.toLowerCase())
        )
      }

      if (state.sortBy === 'price-low') {
        filtered.sort((a, b) => a.price - b.price)
      } else if (state.sortBy === 'price-high') {
        filtered.sort((a, b) => b.price - a.price)
      } else if (state.sortBy === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating)
      } else {
        filtered.sort((a, b) => a.name.localeCompare(b.name))
      }

      return filtered
    },
    getProductById: (state) => {
      return (id) => state.products.find((product) => product.id === id)
    },
    featuredProducts: (state) => {
      return state.products.filter((product) => product.rating >= 4.5)
    }
  },
  actions: {
    setCategory(category) {
      this.selectedCategory = category
    },
    setSearchQuery(query) {
      this.searchQuery = query
    },
    setSortBy(sortBy) {
      this.sortBy = sortBy
    },
    setPriceRange(range) {
      this.priceRange = range
    }
  }
})
