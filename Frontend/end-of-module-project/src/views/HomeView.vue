<template>
    <div class="bg-white">

        <!-- Hero -->
        <div class="bg-gradient-to-br from-indigo-50 via-white to-purple-50 px-6 py-20">
            <div class="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <span
                        class="inline-block text-xs font-semibold uppercase tracking-widest text-indigo-600 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full mb-4">New
                        Season 2026</span>
                    <h1 class="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                        Style That<br />
                        <span class="text-indigo-600">Speaks</span> For You
                    </h1>
                    <p class="text-gray-500 text-lg mb-8 max-w-md">Discover curated collections designed for the way you
                        live — effortlessly modern, endlessly versatile.</p>
                    <div class="flex items-center gap-4">
                        <button
                            class="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-7 py-3.5 rounded-xl transition-colors shadow-md shadow-indigo-200">Shop
                            Now</button>
                        <button
                            class="text-gray-700 font-semibold px-5 py-3.5 border border-gray-200 rounded-xl hover:border-indigo-300 hover:text-indigo-600 transition-colors">View
                            Lookbook</button>
                    </div>
                </div>
                <div
                    class="w-full aspect-[4/4] bg-gradient-to-br from-indigo-100 to-purple-100 rounded-3xl flex items-center justify-center text-gray-400 overflow-hidden">
                    <ProductImgLoading
                        src="http://img.magnific.com/free-vector/worldwide-e-commerce-concept_23-2147657845.jpg?semt=ais_hybrid&w=740&q=80"
                        alt="Worldwide e-commerce concept"
                        wrapper-class="w-full h-full rounded-3xl"
                        img-class="w-full h-full object-cover rounded-3xl"
                    />
                </div>
            </div>
        </div>

        <!-- Featured Products -->
        <div class="max-w-7xl mx-auto px-6 py-16">
            <div class="flex items-end justify-between mb-10">
                <h2 class="text-3xl font-bold text-gray-900">Featured Products</h2>
                <router-link to="/products" class="text-sm font-semibold text-indigo-600 hover:underline">View all →</router-link>
            </div>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div v-for="product in products.slice(0,4)" :key="product.id" class="group cursor-pointer">
                    <div
                        class="aspect-[3/4] bg-gray-50 rounded-2xl flex items-center justify-center text-gray-300 mb-4">
                        <ProductImgLoading
                            :src="product.thumbnail"
                            :alt="product.title"
                            wrapper-class="w-full h-full rounded-2xl"
                            img-class="w-full h-full object-contain rounded-2xl"
                        />
                    </div>
                    <p class="text-xs text-gray-400 mb-0.5">ShopLane Studio</p>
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

        <!-- Promo Banner -->
        <div
            class="mx-6 mb-16 rounded-3xl bg-gradient-to-r from-indigo-600 to-violet-600 px-10 py-14 max-w-7xl md:mx-auto">
            <div class="flex flex-col md:flex-row items-center justify-between gap-8">
                <div>
                    <p class="text-indigo-200 text-sm font-semibold uppercase tracking-widest mb-2">Limited Time Offer
                    </p>
                    <h2 class="text-3xl md:text-4xl font-extrabold text-white mb-3">Up to 40% Off<br />Summer Essentials
                    </h2>
                    <p class="text-indigo-200 text-sm">Use code <span
                            class="font-mono bg-white/20 px-2 py-0.5 rounded text-white font-bold">SUMMER40</span> at
                        checkout</p>
                </div>
                <button
                    class="flex-shrink-0 bg-white text-indigo-700 font-bold px-8 py-4 rounded-2xl hover:bg-indigo-50 transition-colors shadow-lg">Shop
                    the Sale</button>
            </div>
        </div>

    </div>
</template>
<script>
import { useProductsStore } from '@/stores/products'
import ProductImgLoading from '@/components/loadingui/ProductImgLoading.vue'
export default {
    name: 'HomeView',
    components: { ProductImgLoading },
    setup() {
        const productsStore = useProductsStore()
        return { productsStore }
    },
    computed: {
        products() {
            return this.productsStore.products
        }
    },

}
</script>
