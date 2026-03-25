<template>
    <div>
        <bettercanvas-portal data-wxt-shadow-root=""
            style="overflow: visible; position: relative; width: 0px; height: 0px; display: block;"></bettercanvas-portal>
        <article
            class="overflow-hidden rounded-lg border border-gray-100 bg-white shadow-xs dark:border-gray-800 dark:bg-gray-900 dark:shadow-gray-700/25">
            <img alt=""
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&amp;fit=crop&amp;q=80&amp;w=1160"
                class="h-48 w-full object-cover">

            <bettercanvas-portal data-wxt-shadow-root=""
                style="overflow: visible; position: relative; width: 0px; height: 0px; display: block;"></bettercanvas-portal>
            <article class=" px-4 py-4">
                <time datetime="2022-10-10" class="block text-xs text-gray-500">{{date}}</time>

                <a href="#">
                    <h3 class="mt-0.5 text-lg font-medium dark:text-gray-100 text-gray-900">
                        {{ title }}
                    </h3>
                </a>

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
export default {
    name: 'Card',
    props: {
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
    }
}
</script>