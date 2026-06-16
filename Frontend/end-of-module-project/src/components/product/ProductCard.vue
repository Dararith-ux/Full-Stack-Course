<template>
    <div class="group cursor-pointer">
        <div @click="productDetail(product.id)"
            class="aspect-[3/4] bg-gray-50 rounded-2xl flex items-center justify-center text-gray-300 mb-4">
            <ProductImgLoading
                :src="product.thumbnail"
                :alt="product.title"
                wrapper-class="w-full h-full rounded-2xl"
                img-class="w-full h-full object-contain rounded-2xl"
            />
        </div>

        <p class="text-xs text-gray-400 mb-0.5">
            {{ product.brand || 'Unknown Brand' }}
        </p>

        <h3 class="text-sm font-semibold text-gray-800 mb-1 group-hover:text-indigo-600 transition-colors">
            {{ product.title }}
        </h3>

        <div class="flex items-center gap-2">
            <span class="text-base font-bold text-gray-900">
                ${{ productsStore.finalPrice(product.price, product.discountPercentage) }}
            </span>

            <span class="text-sm text-gray-400 line-through">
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
