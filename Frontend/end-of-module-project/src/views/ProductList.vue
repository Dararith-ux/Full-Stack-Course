<template>
    <Transition name="slide-in">
        <div class="min-h-screen bg-white px-6 py-8 max-w-7xl mx-auto text-black">
            <div class="flex items-center gap-4 mb-8">
                <button @click="$router.back()"
                    class="flex items-center gap-2 text-xs font-mono font-bold uppercase text-black transition-all group cursor-pointer">
                    <span
                        class="w-8 h-8 rounded-none border-2 border-black bg-white flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] group-hover:-translate-y-0.5 group-hover:-translate-x-0.5 group-hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] group-active:translate-y-0.5 group-active:translate-x-0.5 group-active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] transition-all">
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                        </svg>
                    </span>
                    {{ t('common.global.back') }}
                </button>
                <h1 class="text-3xl font-black text-black uppercase tracking-tight font-display">{{
                    t('common.productList.allProduct') }}</h1>
            </div>

            <div class="flex flex-col sm:flex-row gap-3 mb-4">
                <div class="relative flex-1">
                    <svg xmlns="http://www.w3.org/2000/svg"
                        class="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-black" fill="none"
                        viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                    </svg>
                    <input ref="inputSearchRef" v-model="productsStore.filter.search" type="text"
                        :placeholder="t('common.productList.search')"
                        class="w-full pl-10 pr-4 py-2.5 text-sm border-2 border-black rounded-none bg-white text-black font-mono placeholder-gray-500 focus:outline-none focus:bg-accent/10 transition-all" />
                </div>
                <select v-model="productsStore.filter.sortBy"
                    class="text-sm border-2 border-black rounded-none px-4 py-2.5 focus:outline-none focus:bg-accent/10 text-black font-mono bg-white cursor-pointer">
                    <option value="">Sort: Default</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="name">Name: A → Z</option>
                </select>
            </div>

            <div class="flex items-center gap-2 overflow-x-auto pb-2 mb-8 scrollbar-hide">
                <button v-for="category in categories" :key="category.value"
                    @click="productsStore.filter.category = category.value" :class="[
                        'flex-shrink-0 text-xs font-mono uppercase tracking-wider px-4 py-2 rounded-none border-2 border-black transition-all cursor-pointer',
                        productsStore.filter.category === category.value
                            ? 'bg-accent text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold'
                            : 'text-black bg-white hover:bg-accent/30'
                    ]">
                    {{ $t(category.label) }}
                </button>
            </div>

            <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
                <ProductCard v-for="product in productsStore.filteredProducts" :key="product.id" :product="product" />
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
import ProductCard from '@/components/product/ProductCard.vue';
import { useI18n } from 'vue-i18n';
export default {
    name: 'ProductList',
    components: { ProductCard },
    setup() {
        const productsStore = useProductsStore()
        const { t, locale } = useI18n()
        return { productsStore, t, locale }
    },
    data() {
        return {
            categories: [
                { value: 'all', label: 'common.productList.category.all' },
                { value: 'beauty', label: 'common.productList.category.beauty' },
                { value: 'fragrances', label: 'common.productList.category.fragrances' },
                { value: 'groceries', label: 'common.productList.category.groceries' },
                { value: 'furniture', label: 'common.productList.category.furniture' }
            ]
        }
    },
    mounted() {
        this.productsStore.inputSearchRef?.focus()
    }
}
</script>
