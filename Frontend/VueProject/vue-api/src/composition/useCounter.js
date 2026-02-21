// composables/useCounter.js
import { ref, computed } from 'vue';

export function useCounter(initialValue = 0, options = {}) {
  const { min = -Infinity, max = Infinity } = options;
  
  const count = ref(initialValue);
  
  const increment = () => {
    if (count.value < max) {
      count.value++;
    }
  };
  
  const decrement = () => {
    if (count.value > min) {
      count.value--;
    }
  };
  
  const reset = () => {
    count.value = initialValue;
  };
  
  const set = (value) => {
    if (value >= min && value <= max) {
      count.value = value;
    }
  };
  
  const isAtMax = computed(() => count.value >= max);
  const isAtMin = computed(() => count.value <= min);
  
  return {
    count,
    increment,
    decrement,
    reset,
    set,
    isAtMax,
    isAtMin
  };
}