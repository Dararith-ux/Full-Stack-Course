<template>
    <div class="group cursor-pointer border-2 border-black bg-white rounded-none p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all duration-100 ease-in-out">
        <div @click="productDetail(product.id)"
            class="aspect-[3/4] bg-white border-2 border-black rounded-none flex items-center justify-center text-gray-300 mb-4 overflow-hidden">
            <ProductImgLoading
                :src="product.thumbnail"
                :alt="product.title"
                wrapper-class="w-full h-full rounded-none"
                img-class="w-full h-full object-contain rounded-none group-hover:scale-105 transition-transform duration-300"
            />
        </div>

        <p class="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-500 mb-1">
            {{ product.brand || 'Unknown Brand' }}
        </p>

        <h3 class="text-sm font-black text-black uppercase tracking-tight mb-2 group-hover:text-black transition-colors line-clamp-1">
            {{ product.title }}
        </h3>

        <div class="flex items-center gap-2">
            <span class="text-sm font-bold text-black font-mono bg-accent px-1.5 py-0.5 border border-black">
                ${{ productsStore.finalPrice(product.price, product.discountPercentage) }}
            </span>

            <span class="text-xs text-gray-500 line-through font-mono">
                ${{ product.price }}
            </span>
        </div>
    </div>
</template>

<script>
import { useProductsStore } from '@/stores/products'
import ProductImgLoading from '@/components/loadingui/ProductImgLoading.vue'

export default {
    name: 'ProductCard',
    components: { ProductImgLoading },

    props: {
        product: {
            type: Object,
            required: true
        }
    },

    setup() {
        const productsStore = useProductsStore()
        return {
            productsStore,
        }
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
