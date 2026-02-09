<template>
    <p>{{name}}</p>
    <SimpleComponent></SimpleComponent>
    <Clock></Clock>
</template>

<script>
import SimpleComponent from '@/components/simplecomponent.vue'; 
import Clock from '@/components/clock.vue';
export default {
    components: {
        SimpleComponent,
        Clock
    },
    data(){
        return {
            name: 'Vue'
        }
    }
};
</script>
