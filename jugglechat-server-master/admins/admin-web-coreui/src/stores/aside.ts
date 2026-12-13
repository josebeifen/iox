import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useAsideStore = defineStore('aside', () => {
  const visible = ref<boolean | undefined>(undefined)

  const toggleVisible = (value?: boolean) => {
    visible.value = value !== undefined ? value : !visible.value
  }

  return { visible, toggleVisible }
})
