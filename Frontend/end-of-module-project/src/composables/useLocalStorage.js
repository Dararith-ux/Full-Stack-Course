import { ref, onMounted, onUnmounted } from "vue"

export function useLocalStorage(key, initialValue) {
    const readValue = () => {
        try {
            const storedValue = localStorage.getItem(key)
            return (storedValue) ? JSON.parse(storedValue) : initialValue
        }
        catch {
            return initialValue
        }
    }
    const value = ref(readValue())

    const setValue = (newValue) => {
        value.value = newValue
        localStorage.setItem(key, JSON.stringify(newValue))
    }
    const getValue = () => {
        value.value = readValue()
    }

    const handleStorage = (e) => {
        if (e.key === key) {
            getValue()
        }
    }
    onMounted(() => {
        window.addEventListener("storage", handleStorage)
    })

    onUnmounted(() => {
        window.removeEventListener("storage", handleStorage)
    })
    return { value, setValue, getValue }
}