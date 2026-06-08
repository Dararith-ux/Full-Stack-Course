import { onMounted, onUnmounted, ref } from 'vue'
export function useWindowSize() {
    const width = ref(window.innerWidth)
    const height = ref(window.innerWidth)

    const update = () => {
        width.value = window.innerWidth
        height.value = window.innerHeight
    }
    onMounted(() => {
        window.addEventListener('resize', update)
    })
    onUnmounted(()=>{
        window.addEventListener('resize', update)
    })
    return {width, height}
}