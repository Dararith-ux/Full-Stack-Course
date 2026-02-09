<template>
    <div>
        <button @click="clickHandler" class="bg-blue-500 py-4 px-2 rounded-lg">Click me</button>
    </div>
</template>
<script>
    export default {
        data(){
            return {
                name:'clicked'
            }
        },
        methods: {
            clickHandler(){
                alert(`Button ${this.name}`);
            } 
        }
    };
</script>