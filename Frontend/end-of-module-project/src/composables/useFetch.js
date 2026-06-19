import { ref } from "vue"
import axios from "axios"

export function useFetch(url) {
  const data = ref(null)
  const error = ref(null)
  const loading = ref(false)

  const fetchProducts = async () => {
    loading.value = true
    error.value = null

    try {
      const res = await axios.get(url)

      data.value = res.data
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  fetchProducts()

  return {
    data,
    error,
    loading,
    fetchProducts
  }
}