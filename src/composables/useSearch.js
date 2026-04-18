import { ref } from 'vue'

// Shared search query between header and storefront
const query = ref('')

export function useSearch() {
  return { query }
}
