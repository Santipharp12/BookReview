<template>
  <div class="pending-books">
    <h1>หนังสือที่รออนุมัติ</h1>
    <div v-for="book in pendingBooks" :key="book.id" class="book-card">
      <p>{{ book.title }} - {{ book.author }}</p>
      <button @click="approveBook(book.id)">อนุมัติ</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const pendingBooks = ref([])

const fetchPending = async () => {
  const res = await axios.get('/api/pending-books')
  pendingBooks.value = res.data
}

const approveBook = async (id) => {
  await axios.post(`/api/approve-book/${id}`)
  await fetchPending()
}

onMounted(fetchPending)
</script>
