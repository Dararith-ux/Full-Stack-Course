<template>
 <div>
    
 </div>
</template>

<script>
import { useUserStore } from "../stores/user";

export default {
    setup() {
        const userStore = useUserStore();
        return { userStore };
    }
}
</script>