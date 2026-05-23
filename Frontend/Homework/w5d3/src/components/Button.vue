<template>
    <button class="px-6 py-3 rounded-lg"
        :class="theme">
        {{ text }}
    </button>
</template>
<script>
export default {
    name: 'DynamicButton',
    props: {
        text: {
            type: String,
            default: 'Click Me',
        },
        theme: {
            type: String,
            default: 'bg-indigo-600 text-white font-medium shadow hover:bg-indigo-700',
        },
    },
}
</script>