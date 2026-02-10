<template>
    <div class="fixed top-0 inset-x-0 z-50 shadow-2xl">
        <nav-component></nav-component>
    </div>
    <div class="h-screen flex justify-center items-center dark:bg-gray-900">
        <router-view></router-view>
    </div>

    <footer-component></footer-component>
</template>

<script>
import NavComponent from '@/view/navcomponent.vue';
import FooterComponent from '@/view/footercomponent.vue';
export default {
    components: {
        NavComponent,
        FooterComponent,
    },
    data() {
        return {
            name: 'Vue'
        }
    }
};
</script>
