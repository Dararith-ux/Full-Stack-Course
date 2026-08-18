<template>
    <div class="bg-white min-h-screen text-black">

        <!-- Hero -->
        <div class="bg-white border-b-4 border-black px-6 py-20">
            <div class="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <span
                        class="inline-block text-xs font-mono font-bold uppercase tracking-wider text-black bg-accent border-2 border-black px-3 py-1 rounded-none mb-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">{{t('common.hero.badge')}}</span>
                    <h1
                        class="text-5xl md:text-7xl font-black text-black leading-none uppercase tracking-tighter mb-6 font-display">
                        {{t('common.hero.title.line1')}}<br />
                        <span
                            class="bg-accent px-2 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"> {{t('common.hero.title.highlight')}}</span>
                         {{t('common.hero.title.line2')}}
                    </h1>
                    <p class="text-black text-lg mb-8 max-w-md font-medium border-l-4 border-black pl-4">
                         {{t('common.hero.description')}}</p>
                    <div class="flex items-center gap-4">
                        <button
                            class="bg-accent text-black font-bold uppercase tracking-wider px-7 py-3.5 border-2 border-black rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all duration-100 ease-in-out cursor-pointer"> {{t('common.hero.buttons.shopNow')}}</button>
                        <button
                            class="bg-white text-black font-bold uppercase tracking-wider px-5 py-3.5 border-2 border-black rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all duration-100 ease-in-out cursor-pointer">{{t('common.hero.buttons.lookbook')}}</button>
                    </div>
                </div>
                <div
                    class="w-full aspect-[4/4] bg-white border-4 border-black rounded-none shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center text-gray-400 overflow-hidden">
                    <ProductImgLoading
                        src="http://img.magnific.com/free-vector/worldwide-e-commerce-concept_23-2147657845.jpg?semt=ais_hybrid&w=740&q=80"
                        alt="Worldwide e-commerce concept" wrapper-class="w-full h-full rounded-none"
                        img-class="w-full h-full object-cover rounded-none" />
                </div>
            </div>
        </div>

        <!-- Featured Products -->
        <div class="max-w-7xl mx-auto px-6 py-16">
            <div class="flex items-end justify-between mb-10">
                <h2 class="text-3xl font-black text-black uppercase tracking-tight font-display">{{t('common.products.featuredProduct')}}</h2>
                <router-link to="/products"
                    class="text-sm font-bold uppercase tracking-wider text-black bg-white border-2 border-black px-4 py-2 hover:bg-accent hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all">{{t('common.products.viewAllProducts')}}→</router-link>
            </div>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div v-for="product in products.slice(0, 4)" :key="product.id"
                    class="group cursor-pointer border-2 border-black bg-white rounded-none p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all duration-100 ease-in-out">
                    <div
                        class="aspect-[3/4] bg-white border-2 border-black rounded-none flex items-center justify-center text-gray-300 mb-4 overflow-hidden">
                        <ProductImgLoading :src="product.thumbnail" :alt="product.title"
                            wrapper-class="w-full h-full rounded-none"
                            img-class="w-full h-full object-contain rounded-none group-hover:scale-105 transition-transform duration-300" />
                    </div>
                    <p class="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-500 mb-1">ShopLane
                        Studio</p>
                    <h3
                        class="text-sm font-black text-black uppercase tracking-tight mb-2 group-hover:text-black transition-colors line-clamp-1">
                        {{ product.title }}</h3>
                    <div class="flex items-center gap-2">
                        <span
                            class="text-sm font-bold text-black font-mono bg-accent px-1.5 py-0.5 border border-black">
                            ${{ productsStore.finalPrice(product.price, product.discountPercentage) }}
                        </span>
                        <span class="text-xs text-gray-500 line-through font-mono">${{ product.price }}</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Promo Banner -->
        <div
            class="mx-6 mb-16 rounded-none bg-accent border-4 border-black px-10 py-14 max-w-7xl md:mx-auto shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-black">
            <div class="flex flex-col md:flex-row items-center justify-between gap-8">
                <div>
                    <p class="text-black text-xs font-mono font-black uppercase tracking-widest mb-2">
                        {{t('common.promo.limitedTimeOffer')}}
                    </p>
                    <h2 class="text-3xl md:text-5xl font-black text-black mb-3 uppercase tracking-tighter font-display ">
                        {{ t('common.promo.summerEssentials') }}<br/>Summer Essentials
                    </h2>
                    <p class="text-black text-sm font-medium">{{ t('common.promo.checkoutCode') }}<span
                            class="font-mono bg-white px-2 py-1 border border-black text-black font-extrabold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">SUMMER40</span> {{ t('common.promo.payment') }}</p>
                </div>
                <button
                @click="$router.push('/products')"
                    class="flex-shrink-0 bg-black text-white hover:bg-white hover:text-black font-black uppercase tracking-wider px-8 py-4 border-2 border-black rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all duration-100 ease-in-out cursor-pointer">{{ t('common.promo.shopTheSale') }}</button>
            </div>
        </div>

    </div>
</template>
<script>
import { useProductsStore } from '@/stores/products'
import { useI18n } from 'vue-i18n';
import ProductImgLoading from '@/components/loadingui/ProductImgLoading.vue'
export default {
    name: 'HomeView',
    components: { ProductImgLoading },
    setup() {
        const productsStore = useProductsStore()
        const {t, locale} = useI18n()
        return { productsStore , t, locale}
    },
    computed: {
        products() {
            return this.productsStore.products
        }
    },

}
</script>
