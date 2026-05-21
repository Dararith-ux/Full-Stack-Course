<template>
    <div class="h-full">
        <bettercanvas-portal data-wxt-shadow-root=""
            style="overflow: visible; position: relative; width: 0px; height: 0px; display: block;"></bettercanvas-portal>
        <article
            class="h-full overflow-hidden rounded-lg border border-gray-100 bg-white shadow-xs dark:border-gray-800 dark:bg-gray-900 dark:shadow-gray-700/25 flex flex-col">
            <img alt=""
                :src="img || fallbackImage"
                @error="onImageError"
                class="h-48 w-full object-cover">

            <bettercanvas-portal data-wxt-shadow-root=""
                style="overflow: visible; position: relative; width: 0px; height: 0px; display: block;"></bettercanvas-portal>
            <article class="px-4 py-4 flex flex-1 flex-col">
                <time datetime="2022-10-10" class="block text-xs text-gray-500">{{date}}</time>

                <p class="mt-0.5 text-lg font-medium dark:text-gray-100 text-gray-900">
                        {{ title }}
                </p>

                <div class="mt-4 flex flex-wrap gap-1">
                    <span v-for="(tech, index) in techstacks" :key="index" class="rounded-full bg-purple-100 px-2.5 py-0.5 text-xs whitespace-nowrap text-purple-600">
                        {{ tech }}
                    </span>
                </div>
            </article>
        </article>
    </div>
</template>
<script>
const fallbackImage = `data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="400"><rect width="100%" height="100%" fill="#e5e7eb"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#6b7280" font-size="28" font-family="Arial, sans-serif">Project Image</text></svg>')}`

export default {
    name: 'CardView',
    data() {
        return {
            fallbackImage,
        }
    },
    props: {
        img:{
            type: String,
            default: ''
        },
        title: {
            type: String,
            required: true
        },
        date: {
            type: String,
            required: true
        },
        techstacks: {
            type: Array,
            required: true
        }
    },
    methods: {
        onImageError(event) {
            if (event?.target?.src !== this.fallbackImage) {
                event.target.src = this.fallbackImage
            }
        }
    }
}
</script>
