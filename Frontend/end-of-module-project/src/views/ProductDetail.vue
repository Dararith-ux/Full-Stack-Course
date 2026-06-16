<template>
    <div v-if="loading" class="max-w-5xl mx-auto px-4 py-8 text-gray-500">
        Loading product details...
    </div>

    <div v-else-if="!product" class="max-w-5xl mx-auto px-4 py-8 text-gray-500">
        Product not found.
    </div>

    <div v-else class="max-w-5xl mx-auto px-4 py-8 font-sans text-gray-900 ">
        <button @click="$router.back()"
            class="cursor-pointer flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-indigo-600 transition-colors group">
            <span
                class="w-8 h-8 rounded-xl border border-gray-200 flex items-center justify-center group-hover:border-indigo-300 group-hover:bg-indigo-50 transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                </svg>
            </span>
            Back
        </button>
        <!-- Breadcrumb -->
        <nav class="text-sm text-gray-400 mb-6 capitalize">
            <span>Home</span>
            <span class="mx-2">/</span>
            <span>{{ product.category }}</span>
            <span class="mx-2">/</span>
            <span class="text-gray-800 font-medium">{{ product.title }}</span>
        </nav>

        <!-- Main Section -->
        <div class="bg-white rounded-2xl shadow-sm p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-10">

            <!-- Image Gallery -->
            <div class="flex flex-col gap-3">
                <div class="w-full aspect-square rounded-xl overflow-hidden bg-gray-100">
                    <ProductImgLoading
                        :src="activeImage"
                        :alt="product.title"
                        wrapper-class="w-full h-full rounded-xl"
                        img-class="w-full h-full object-cover"
                    />
                </div>
                <div class="flex gap-2 flex-wrap">
                    <button
                        v-for="(img, index) in product.images"
                        :key="index"
                        type="button"
                        @click="activeImage = img"
                        :class="[
                            'w-16 h-16 rounded-lg border-2 overflow-hidden cursor-pointer transition',
                            activeImage === img ? 'border-red-500' : 'border-transparent hover:border-red-300'
                        ]"
                    >
                        <ProductImgLoading
                            :src="img"
                            :alt="`${product.title} ${index + 1}`"
                            wrapper-class="w-full h-full"
                            img-class="w-full h-full object-cover"
                        />
                    </button>
                </div>
            </div>

            <!-- Product Info -->
            <div class="flex flex-col gap-4">

                <!-- Brand & SKU -->
                <div class="flex justify-between text-xs text-gray-400 uppercase tracking-widest">
                    <span>{{ product.brand }}</span>
                    <span>SKU: {{ product.sku }}</span>
                </div>

                <!-- Title -->
                <h1 class="text-2xl font-bold leading-snug">{{ product.title }}</h1>

                <!-- Rating -->
                <div class="flex items-center gap-2">
                    <div class="flex">
                        <span v-for="n in 5" :key="n"
                            :class="n <= Math.round(product.rating) ? 'text-amber-400' : 'text-gray-200'"
                            class="text-lg">★</span>
                    </div>
                    <span class="font-semibold text-sm">{{ product.rating }}</span>
                    <span class="text-gray-400 text-sm">({{ reviews.length }} reviews)</span>
                </div>

                <!-- Price -->
                <div class="flex items-center gap-3">
                    <span class="text-3xl font-extrabold text-red-500">${{ discountedPrice }}</span>
                    <span class="text-base text-gray-400 line-through">${{ product.price.toFixed(2) }}</span>
                    <span class="bg-red-50 text-red-500 text-xs font-bold px-2.5 py-1 rounded-full">
                        -{{ product.discountPercentage }}%
                    </span>
                </div>

                <!-- Description -->
                <p class="text-sm text-gray-600 leading-relaxed">{{ product.description }}</p>

                <!-- Availability -->
                <div class="flex items-center gap-2 text-sm">
                    <span :class="product.availabilityStatus === 'In Stock' ? 'bg-emerald-400' : 'bg-red-400'"
                        class="w-2.5 h-2.5 rounded-full"></span>
                    <span>{{ product.availabilityStatus }}</span>
                    <span class="text-gray-400">({{ product.stock }} left)</span>
                </div>

                <!-- Quantity -->
                <div class="flex items-center gap-3 flex-wrap">
                    <span class="text-sm font-medium">Quantity</span>
                    <div class="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                        <button @click="decrementQty"
                            class="w-9 h-9 bg-gray-50 hover:bg-gray-100 text-lg transition flex items-center justify-center">−</button>
                        <input v-model.number="quantity" type="number" min="1" :max="product.stock"
                            class="w-12 h-9 text-center text-sm border-x border-gray-200 outline-none" />
                        <button @click="incrementQty" :disabled="quantity >= product.stock"
                            class="w-9 h-9 bg-gray-50 hover:bg-gray-100 text-lg transition flex items-center justify-center">+</button>
                    </div>
                    <span class="text-xs text-gray-400">Min. order: {{ product.minimumOrderQuantity }}</span>
                </div>

                <!-- Actions -->
                <div class="flex gap-3">
                    <button @click="addToCart"
                        class="flex-1 py-3 rounded-xl bg-gray-900 text-white font-semibold text-sm hover:bg-gray-700 active:scale-95 transition">Add
                        to Cart</button>
                    <button @click="buyNow"
                        class="flex-1 py-3 rounded-xl bg-red-500 text-white font-semibold text-sm hover:bg-red-600 active:scale-95 transition">Buy
                        Now</button>
                </div>

                <!-- Tags -->
                <div class="flex gap-2 flex-wrap pt-1">
                    <span v-for="tag in tags" :key="tag"
                        class="text-xs text-gray-400 bg-gray-100 rounded-full px-3 py-1">#{{ tag }}</span>
                </div>

            </div>
        </div>

        <!-- Details Panel -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">

            <div class="bg-white rounded-2xl shadow-sm p-6">
                <h3 class="text-sm font-bold mb-4">Product Details</h3>
                <ul class="flex flex-col gap-3">
                    <li class="flex justify-between text-sm">
                        <span class="text-gray-400">Weight</span>
                        <span class="font-medium">{{ product.weight }}g</span>
                    </li>
                    <li class="flex justify-between text-sm">
                        <span class="text-gray-400">Dimensions</span>
                        <span class="font-medium text-right">{{ product.dimensions.width }} × {{
                            product.dimensions.height }} × {{ product.dimensions.depth }} cm</span>
                    </li>
                    <li class="flex justify-between text-sm">
                        <span class="text-gray-400">Barcode</span>
                        <span class="font-medium">{{ product.meta.barcode }}</span>
                    </li>
                </ul>
            </div>

            <div class="bg-white rounded-2xl shadow-sm p-6">
                <h3 class="text-sm font-bold mb-4">Shipping & Returns</h3>
                <ul class="flex flex-col gap-3">
                    <li class="flex justify-between text-sm">
                        <span class="text-gray-400">Shipping</span>
                        <span class="font-medium text-right">{{ product.shippingInformation }}</span>
                    </li>
                    <li class="flex justify-between text-sm">
                        <span class="text-gray-400">Warranty</span>
                        <span class="font-medium">{{ product.warrantyInformation }}</span>
                    </li>
                    <li class="flex justify-between text-sm">
                        <span class="text-gray-400">Returns</span>
                        <span class="font-medium">{{ product.returnPolicy }}</span>
                    </li>
                </ul>
            </div>

        </div>

        <!-- Reviews -->
        <div class="bg-white rounded-2xl shadow-sm p-6 md:p-8 mt-5">
            <h2 class="text-lg font-bold mb-6">Customer Reviews</h2>
            <div class="flex flex-col gap-5">
                <div v-for="(review, index) in reviews" :key="index"
                    :class="index < reviews.length - 1 ? 'border-b border-gray-100 pb-5' : ''">
                    <div class="flex items-center gap-3 mb-2">
                        <div
                            class="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center font-bold text-base flex-shrink-0">
                            {{ review.reviewerName.charAt(0) }}
                        </div>
                        <div class="flex-1">
                            <p class="text-sm font-semibold">{{ review.reviewerName }}</p>
                            <p class="text-xs text-gray-400">{{ formatDate(review.date) }}</p>
                        </div>
                        <div class="flex">
                            <span v-for="n in 5" :key="n"
                                :class="n <= review.rating ? 'text-amber-400' : 'text-gray-200'"
                                class="text-sm">★</span>
                        </div>
                    </div>
                    <p class="text-sm text-gray-600 leading-relaxed">{{ review.comment }}</p>
                </div>
            </div>
        </div>

    </div>
</template>
<script>
import { useProductsStore } from '@/stores/products';
import { useCartStore } from '@/stores/cart';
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
        return { productsStore, cartStore }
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
