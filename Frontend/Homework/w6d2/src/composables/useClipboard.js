import { ref } from 'vue';

export function useClipboard() {
  const copied = ref(false);
  const error = ref(null);
  
  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      copied.value = true;
      error.value = null;
      
      setTimeout(() => {
        copied.value = false;
      }, 2000);
    } catch (err) {
      error.value = 'Failed to copy';
      console.error('Copy failed:', err);
    }
  };
  
  return { copied, error, copy };
}