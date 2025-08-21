import { defineStore } from 'pinia'
import axios from 'axios'

export const useCategoryStore = defineStore('category', {
  state: () => ({
    categories: []
  }),
  actions: {
    async fetchCategories() {
      const res = await axios.get('http://localhost:3000/api/categories')
      this.categories = res.data
    }
  }
})
