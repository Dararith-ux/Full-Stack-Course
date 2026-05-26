<template>
  <div class="max-w-7xl mx-auto p-8">
    <h1 class="text-4xl font-bold text-gray-800 mb-8">Shop</h1>
    
    <!-- Filters -->
    <div class="bg-white p-6 rounded-lg shadow mb-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <!-- Category -->
        <div>
          <label class="block text-gray-700 font-semibold mb-2">Category</label>
          <select 
            v-model="products.selectedCategory"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500">
            <option value="all">All Categories</option>
            <option v-for="cat in products.categories.filter(c => c !== 'all')" :key="cat" :value="cat">
              {{ cat.charAt(0).toUpperCase() + cat.slice(1) }}
            </option>
          </select>
        </div>
        
        <!-- Search -->
        <div>
          <label class="block text-gray-700 font-semibold mb-2">Search</label>
          <input 
            v-model="products.searchQuery"
            type="text"
            placeholder="Search products..."
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500">
        </div>
        
        <!-- Sort -->
        <div>
          <label class="block text-gray-700 font-semibold mb-2">Sort By</label>
          <select 
            v-model="products.sortBy"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500">
            <option value="name">Name</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Rating</option>
          </select>
        </div>
        
        <!-- Results Count -->
        <div class="flex items-end">
          <p class="text-gray-700">
            Showing <span class="font-bold text-emerald-600">{{ products.filteredProducts.length }}</span> products
          </p>
        </div>
      </div>
    </div>
    
    <!-- Products Grid -->
    <div v-if="products.filteredProducts.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <ProductCard 
        v-for="product in products.filteredProducts" 
        :key="product.id"
        :product="product" />
    </div>
    
    <!-- Empty State -->
    <div v-else class="text-center py-16">
      <p class="text-6xl mb-4">🔍</p>
      <h2 class="text-2xl font-bold text-gray-800 mb-2">No products found</h2>
      <p class="text-gray-600">Try adjusting your filters</p>
    </div>
  </div>
</template>

<script>
import { useProductsStore } from '@/stores/products'
import ProductCard from '@/components/ProductCard.vue'

export default {
  name: 'ShopView',
  components: { ProductCard },
  setup() {
    const products = useProductsStore()
    return { products }
  }
}
</script>