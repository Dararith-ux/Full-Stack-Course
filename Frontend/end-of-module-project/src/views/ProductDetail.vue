<template>
    <div v-if="loading" class="max-w-5xl mx-auto px-4 py-8 text-gray-500">
        Loading product details...
    </div>

    <div v-else-if="!product" class="max-w-5xl mx-auto px-4 py-8 text-black font-mono font-bold border-2 border-black bg-white">
        Product not found.
    </div>

    <div v-else class="max-w-5xl mx-auto px-4 py-8 font-sans text-black">
        <button @click="$router.back()"
            class="cursor-pointer flex items-center gap-2 text-xs font-mono font-bold uppercase text-black transition-all group">
            <span
                class="w-8 h-8 rounded-none border-2 border-black bg-white flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] group-hover:-translate-y-0.5 group-hover:-translate-x-0.5 group-hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] group-active:translate-y-0.5 group-active:translate-x-0.5 group-active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                </svg>
            </span>
            {{ t('common.global.back') }}
        </button>
        <!-- Breadcrumb -->
        <nav class="text-xs font-mono uppercase tracking-wider text-black my-6 flex items-center gap-1">
            <span>{{ t('common.productDetail.breadCrumps.home') }}</span>
            <span class="mx-1">/</span>
            <span>{{ t(`common.productDetail.breadCrumps.${product.category}`)  }}</span>
            <span class="mx-1">/</span>
            <span class="font-extrabold bg-accent border border-black px-1.5 py-0.5 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">{{ product.title }}</span>
        </nav>

        <!-- Main Section -->
        <div class="bg-white border-4 border-black rounded-none shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-10 text-black">

            <!-- Image Gallery -->
            <div class="flex flex-col gap-3">
                <div class="w-full aspect-square border-2 border-black rounded-none overflow-hidden bg-white">
                    <ProductImgLoading
                        :src="activeImage"
                        :alt="product.title"
                        wrapper-class="w-full h-full rounded-none"
                        img-class="w-full h-full object-contain rounded-none"
                    />
                </div>
                <div class="flex gap-2 flex-wrap">
                    <button
                        v-for="(img, index) in product.images"
                        :key="index"
                        type="button"
                        @click="activeImage = img"
                        :class="[
                            'w-16 h-16 border-2 border-black rounded-none overflow-hidden cursor-pointer transition shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 hover:-translate-x-0.5 hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]',
                            activeImage === img ? 'bg-accent opacity-100' : 'bg-white opacity-70 hover:opacity-100'
                        ]"
                    >
                        <ProductImgLoading
                            :src="img"
                            :alt="`${product.title} ${index + 1}`"
                            wrapper-class="w-full h-full rounded-none"
                            img-class="w-full h-full object-cover rounded-none"
                        />
                    </button>
                </div>
            </div>

            <!-- Product Info -->
            <div class="flex flex-col gap-4">

                <!-- Brand & SKU -->
                <div class="flex justify-between text-xs font-mono font-bold uppercase tracking-wider text-gray-600">
                    <span>{{ product.brand }}</span>
                    <span>SKU: {{ product.sku }}</span>
                </div>

                <!-- Title -->
                <h1 class="text-3xl font-black uppercase leading-tight font-display text-black">{{ product.title }}</h1>

                <!-- Rating -->
                <div class="flex items-center gap-2">
                    <div class="flex">
                        <span v-for="n in 5" :key="n"
                            :class="n <= Math.round(product.rating) ? 'text-black' : 'text-gray-200'"
                            class="text-lg">★</span>
                    </div>
                    <span class="font-mono text-sm font-bold text-black">{{ product.rating }}</span>
                    <span class="text-xs font-mono text-gray-500">({{ reviews.length }} {{ t('common.productDetail.detail.review') }})</span>
                </div>

                <!-- Price -->
                <div class="flex items-center gap-3">
                    <span class="text-3xl font-black font-mono text-black bg-accent border-2 border-black px-3 py-1 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mr-1">${{ discountedPrice }}</span>
                    <span class="text-base text-gray-500 line-through font-mono">${{ product.price.toFixed(2) }}</span>
                    <span class="bg-black text-white text-xs font-mono font-bold px-2.5 py-1 border border-black rounded-none shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                        -{{ product.discountPercentage }}%
                    </span>
                </div>

                <!-- Description -->
                <p class="text-sm font-medium text-black leading-relaxed">{{ product.description }}</p>

                <!-- Availability -->
                <div class="flex items-center gap-2 text-sm">
                    <span :class="product.availabilityStatus === 'In Stock' ? 'bg-accent' : 'bg-red-500'"
                        class="w-2.5 h-2.5 border border-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"></span>
                    <span class="font-mono text-sm font-bold text-black">{{ t(`common.productDetail.detail.${product.availabilityStatus.trim().toLowerCase().replace(/\s+/g, '')}`) }}</span>
                    <span class="text-xs font-mono text-gray-500">({{ product.stock }} left)</span>
                </div>

                <!-- Quantity -->
                <div class="flex items-center gap-3 flex-wrap">
                    <span class="text-xs font-mono font-bold uppercase text-black">{{ t('common.productDetail.detail.quantity') }}</span>
                    <div class="flex items-center border-2 border-black bg-white rounded-none overflow-hidden">
                        <button @click="decrementQty"
                            class="w-9 h-9 bg-white hover:bg-accent border-r-2 border-black text-lg font-bold transition flex items-center justify-center cursor-pointer">−</button>
                        <input v-model.number="quantity" type="number" min="1" :max="product.stock"
                            class="w-12 h-9 text-center text-sm font-mono font-bold text-black outline-none" />
                        <button @click="incrementQty" :disabled="quantity >= product.stock"
                            class="w-9 h-9 bg-white hover:bg-accent border-l-2 border-black text-lg font-bold transition flex items-center justify-center cursor-pointer">+</button>
                    </div>
                </div>

                <!-- Actions -->
                <div class="flex gap-3 mt-4">
                    <button @click="addToCart"
                        class="flex-1 py-3 border-2 border-black bg-black text-white hover:bg-accent hover:text-black font-black uppercase text-sm rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer">{{ t('common.productDetail.detail.addtocart') }}</button>
                    <button @click="buyNow"
                        class="flex-1 py-3 border-2 border-black bg-accent text-black hover:bg-black hover:text-white font-black uppercase text-sm rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer">{{ t('common.productDetail.detail.buyNow') }}</button>
                </div>

                <!-- Tags -->
                <div class="flex gap-2 flex-wrap pt-3 border-t border-dashed border-black mt-2">
                    <span v-for="tag in tags" :key="tag"
                        class="text-xs font-mono text-black border border-black bg-accent px-2.5 py-1 rounded-none shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">#{{ tag }}</span>
                </div>

            </div>
        </div>

        <!-- Details Panel -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mt-8">

            <div class="bg-white border-2 border-black rounded-none p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-black">
                <h3 class="text-base font-black uppercase mb-4 font-display">{{ t('common.productDetail.productInfo.productdetail') }}</h3>
                <ul class="flex flex-col gap-3">
                    <li class="flex justify-between items-center text-sm">
                        <span class="text-gray-600 font-mono text-xs uppercase tracking-wider">{{ t('common.productDetail.productInfo.weight') }}</span>
                        <span class="font-bold font-mono text-sm">{{ product.weight }}g</span>
                    </li>
                    <li class="flex justify-between items-center text-sm">
                        <span class="text-gray-600 font-mono text-xs uppercase tracking-wider">{{ t('common.productDetail.productInfo.dimensions') }}</span>
                        <span class="font-bold font-mono text-sm text-right">{{ product.dimensions.width }} × {{
                            product.dimensions.height }} × {{ product.dimensions.depth }} cm</span>
                    </li>
                    <li class="flex justify-between items-center text-sm">
                        <span class="text-gray-600 font-mono text-xs uppercase tracking-wider">{{ t('common.productDetail.productInfo.barcode') }}</span>
                        <span class="font-bold font-mono text-sm">{{ product.meta.barcode }}</span>
                    </li>
                </ul>
            </div>

            <div class="bg-white border-2 border-black rounded-none p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-black">
                <h3 class="text-base font-black uppercase mb-4 font-display">{{ t('common.productDetail.shipping.shippingandreturn') }}</h3>
                <ul class="flex flex-col gap-3">
                    <li class="flex justify-between items-center text-sm">
                        <span class="text-gray-600 font-mono text-xs uppercase tracking-wider">{{ t('common.productDetail.shipping.shipping') }}</span>
                        <span class="font-bold font-mono text-sm text-right">{{ product.shippingInformation }}</span>
                    </li>
                    <li class="flex justify-between items-center text-sm">
                        <span class="text-gray-600 font-mono text-xs uppercase tracking-wider">{{ t('common.productDetail.shipping.warranty') }}</span>
                        <span class="font-bold font-mono text-sm">{{ product.warrantyInformation }}</span>
                    </li>
                    <li class="flex justify-between items-center text-sm">
                        <span class="text-gray-600 font-mono text-xs uppercase tracking-wider">{{ t('common.productDetail.shipping.return') }}</span>
                        <span class="font-bold font-mono text-sm">{{ product.returnPolicy }}</span>
                    </li>
                </ul>
            </div>

        </div>

        <!-- Reviews -->
        <div class="bg-white border-2 border-black rounded-none p-6 md:p-8 mt-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-black">
            <h2 class="text-xl font-black uppercase mb-6 font-display">{{ t('common.productDetail.customerReview.review') }}</h2>
            <div class="flex flex-col gap-5">
                <div v-for="(review, index) in reviews" :key="index"
                    :class="index < reviews.length - 1 ? 'border-b-2 border-dashed border-black pb-5' : ''">
                    <div class="flex items-center gap-3 mb-3">
                        <div
                            class="w-10 h-10 rounded-none border-2 border-black bg-accent text-black flex items-center justify-center font-black text-base flex-shrink-0 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                            {{ review.reviewerName.charAt(0) }}
                        </div>
                        <div class="flex-1">
                            <p class="text-sm font-black text-black uppercase">{{ review.reviewerName }}</p>
                            <p class="text-xs font-mono text-gray-500">{{ formatDate(review.date) }}</p>
                        </div>
                        <div class="flex">
                            <span v-for="n in 5" :key="n"
                                :class="n <= review.rating ? 'text-black' : 'text-gray-200'"
                                class="text-sm">★</span>
                        </div>
                    </div>
                    <p class="text-sm font-medium text-black leading-relaxed">{{ review.comment }}</p>
                </div>
            </div>
        </div>

    </div>
</template>
<script>
import { useProductsStore } from '@/stores/products';
import { useCartStore } from '@/stores/cart';
import { useI18n } from 'vue-i18n';
import ProductImgLoading from '@/components/loadingui/ProductImgLoading.vue';
export default {
    name: "Product Detail",
    components: { ProductImgLoading },
    data() {
        return {
            activeImage: '',
            quantity: 0
        }
    },
    setup() {
        const productsStore = useProductsStore()
        const cartStore = useCartStore()
        const {t, locale} = useI18n()
        return { productsStore, cartStore, t, locale }
    },
    async created() {
        if (!this.productsStore.products.length) {
            await this.productsStore.fetchProducts()
        }
    },
    computed: {
        loading() {
            return this.productsStore.loading
        },
        product() {
            return this.productsStore.getProductById(this.$route.params.id)
        },
        discountedPrice() {
            if (!this.product) return '0.00'
            return this.productsStore.finalPrice(this.product.price, this.product.discountPercentage)
        },
        reviews() {
            return this.product?.reviews ?? []
        },
        tags() {
            return this.product?.tags ?? []
        }
    },
    watch: {
        product: {
            immediate: true,
            handler(product) {
                if (!product) return
                this.activeImage = product.images?.[0] || product.thumbnail || ''
                this.quantity = 1
            }
        },
        '$route.params.id': {
            async handler() {
                if (!this.productsStore.products.length) {
                    await this.productsStore.fetchProducts()
                }
            }
        },
        quantity(value) {
            if (!this.product) return
            const minimum = 1
            const maximum = this.product.stock
            const nextValue = Number(value) || minimum

            if (nextValue < minimum) {
                this.quantity = minimum
                return
            }

            if (nextValue > maximum) {
                this.quantity = maximum
            }
        }
    },
    methods: {
        incrementQty() {
            if (!this.product) return
            const maximum = this.product.stock
            if (this.quantity < maximum) {
                this.quantity += 1
            }
        },
        decrementQty() {
            if (!this.product) return
            const minimum = 1
            if (this.quantity > minimum) {
                this.quantity -= 1
            }
        },
        addToCart() {
            if (!this.product) return
            this.cartStore.addToCart(this.product.id, this.quantity)
        },
        buyNow() {
            console.log(`Buy now: ${this.product?.title} x ${this.quantity}`)
        },
        formatDate(date) {
            return new Date(date).toLocaleDateString()
        }
    }
}
</script>
