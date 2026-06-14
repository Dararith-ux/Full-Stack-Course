<template>
    <Transition name="slide-in">
        <div class="min-h-screen bg-white px-6 py-8 max-w-7xl mx-auto">
            <div class="flex items-center gap-4 mb-8">
                <button @click="$router.back()"
                    class="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-indigo-600 transition-colors group">
                    <span
                        class="w-8 h-8 rounded-xl border border-gray-200 flex items-center justify-center group-hover:border-indigo-300 group-hover:bg-indigo-50 transition-all">
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                        </svg>
                    </span>
                    Back
                </button>
                <h1 class="text-2xl font-bold text-gray-900">All Products</h1>
            </div>

            <div class="flex flex-col sm:flex-row gap-3 mb-4">
                <div class="relative flex-1">
                    <svg xmlns="http://www.w3.org/2000/svg"
                        class="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none"
                        viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                    </svg>
                    <input v-model="productsStore.filter.search" type="text" placeholder="Search products..."
                        class="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all" />
                </div>
                <select v-model="productsStore.filter.sortBy"
                    class="text-sm border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all text-gray-700 bg-white cursor-pointer">
                    <option value="">Sort: Default</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="name">Name: A → Z</option>
                </select>
            </div>

            <div class="flex items-center gap-2 overflow-x-auto pb-2 mb-8 scrollbar-hide">
                <button v-for="(category, index) in categories" :key="index"
                    @click="productsStore.filter.category = category.toLowerCase()" :class="[
                        'flex-shrink-0 text-xs font-medium px-4 py-2 rounded-full border transition-all',
                        productsStore.filter.category === category.toLowerCase()
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'text-gray-600 border-gray-200 hover:border-indigo-300 hover:text-indigo-600'
                    ]">
                    {{ category }}
                </button>
            </div>

            <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div v-for="product in productsStore.filteredProducts" :key="product.id" class="group cursor-pointer">
                    <div @click="productDetail(product.id)"
                        class="aspect-[3/4] bg-gray-50 rounded-2xl flex items-center justify-center text-gray-300 mb-4">
                        <img :src="product.thumbnail" :alt="product.title"
                            class="w-full h-full object-contain rounded-2xl" />
                    </div>
                    <p class="text-xs text-gray-400 mb-0.5">{{ product.brand ? product.brand : 'Unknown Brand' }}</p>
                    <h3 class="text-sm font-semibold text-gray-800 mb-1 group-hover:text-indigo-600 transition-colors">
                        {{ product.title }}</h3>
                    <div class="flex items-center gap-2">
                        <span class="text-base font-bold text-gray-900">
                            ${{ productsStore.finalPrice(product.price, product.discountPercentage) }}
                        </span>
                        <span class="text-sm text-gray-400 line-through">${{ product.price }}</span>
                    </div>
                </div>
            </div>

        </div>
    </Transition>
</template>

<style scoped>
.slide-in-enter-active {
    transition: transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.35s ease;
}

.slide-in-enter-from {
    transform: translateX(60px);
    opacity: 0;
}

.slide-in-enter-to {
    transform: translateX(0);
    opacity: 1;
}

.scrollbar-hide::-webkit-scrollbar {
    display: none;
}

.scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
}
</style>
<script>
import { useProductsStore } from '@/stores/products'
export default {
    name: 'ProductList',
    setup() {
        const productsStore = useProductsStore()
        return { productsStore }
    },
    data() {
        return {
            categories: ['All', 'Beauty', 'Fragrances', 'Groceries', 'Furniture']
        }
    },
    computed: {
        products() {
            return this.productsStore.products
        },
    },
    methods: {
        productDetail(productId) {
            this.$router.push({
                name: 'product-detail',
                params: { id: productId }
            })
        }
    }

}
</script>
