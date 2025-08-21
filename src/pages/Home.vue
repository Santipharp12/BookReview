<template>
  <div class="home-wrapper">
    <div class="container">
      <h2 class="heading">รายการหนังสือทั้งหมด</h2>
      
      <div class="search-bar">
        <input
          v-model="search"
          type="text"
          placeholder="🔍 ค้นหาชื่อหนังสือหรือผู้แต่ง..."
          class="search-input"
        />

        <!-- 🔻 Dropdown เลือกหมวดหมู่ -->
        <select v-model="selectedCategory" class="category-select">
          <option value="">📁 ทุกหมวดหมู่</option>
          <option v-for="cat in categories" :key="cat.id" :value="cat.id">
            {{ cat.name }}
          </option>
        </select>

        <button v-if="search || selectedCategory" @click="resetSearch" class="reset-btn">
          ดูทั้งหมด
        </button>
      </div>

      <!-- ✅ Animation Slide + Fade ทีละอัน -->
      <transition-group name="book" appear tag="div" class="book-grid">
        <div
          v-for="(book, index) in filteredBooks"
          :key="`book-${book.id}`"
          class="book-card animated-slide"
          :style="{ animationDelay: `${index * 100}ms` }"
        >
          <!-- 🔹 คลิกที่รูปก็ไปหน้ารายละเอียด -->
          <img
            :src="book.image"
            alt="ปกหนังสือ"
            class="book-image"
            @click="$router.push(`/book/${book.id}`)"
            style="cursor: pointer;"
          />
          <h3 class="book-title">{{ book.title }}</h3>
          <p class="book-author">✍️ {{ book.author }}</p>
          <p class="book-publisher">🏢 {{ book.publisher }}</p>
          <p class="book-rating">⭐ {{ book.rating }} / 5</p>
          <router-link :to="`/book/${book.id}`" class="detail-link">
            ดูรายละเอียด →
          </router-link>
        </div>
      </transition-group>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'
import { useBookStore } from '../store/bookStore'

const store = useBookStore()
const search = ref('')
const selectedCategory = ref('')
const categories = ref([])

const filteredBooks = computed(() => {
  return store.books.filter(book => {
    const keyword = search.value.toLowerCase()
    const matchSearch =
      book.title.toLowerCase().includes(keyword) ||
      book.author.toLowerCase().includes(keyword)

    const matchCategory =
      !selectedCategory.value || book.category_id === Number(selectedCategory.value)

    return matchSearch && matchCategory
  })
})

const resetSearch = () => {
  search.value = ''
  selectedCategory.value = ''
}

onMounted(async () => {
  try {
    const res = await axios.get('http://localhost:3000/api/categories')
    categories.value = res.data
  } catch (err) {
    console.error('โหลดหมวดหมู่ล้มเหลว:', err)
  }
})
</script>

<style scoped>
@keyframes slideFadeIn {
  0% { opacity: 0; transform: translateY(20px); }
  100% { opacity: 1; transform: translateY(0); }
}

.animated-slide {
  opacity: 0;
  animation: slideFadeIn 0.6s ease forwards;
  animation-fill-mode: both;
}

/* 🌸 พื้นหลังธีมพาสเทล */
.home-wrapper {
  background: linear-gradient(135deg, #f0f9ff, #ede9fe, #fff1f2);
  background-size: 400% 400%;
  animation: gradientFlow 20s ease infinite;
  min-height: 100vh;
  padding: 2rem 1rem;
}

@keyframes gradientFlow {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

/* 📦 กล่องเนื้อหาหลัก */
.container {
  max-width: 1024px;
  margin: 0 auto;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(10px);
  border-radius: 1.5rem;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  padding: 2rem;
}

/* 🔍 ค้นหา */
.search-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 1rem 0 2rem;
}
.search-input {
  flex: 2;
  padding: 0.6rem 1rem;
  border-radius: 999px;
  border: 1px solid #ccc;
}
.category-select {
  flex: 1;
  padding: 0.6rem 1rem;
  border-radius: 999px;
  border: 1px solid #ccc;
  background-color: white;
  font-size: 0.95rem;
}
.reset-btn {
  background-color: #ec4899;
  color: white;
  padding: 0.6rem 1.2rem;
  border-radius: 999px;
  border: none;
  cursor: pointer;
  transition: 0.3s;
}
.reset-btn:hover {
  background-color: #db2777;
}

/* 📚 รายการหนังสือ */
.book-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1.5rem;
}
.book-card {
  background-color: white;
  border-radius: 1rem;
  padding: 1rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  transition: 0.3s;
}
.book-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
}
.book-image {
  width: 100%;
  height: 250px;
  object-fit: cover;
  border-radius: 0.75rem;
  cursor: pointer;
  transition: 0.3s;
}
.book-image:hover {
  opacity: 0.9;
  transform: scale(1.02);
}
.book-title {
  font-size: 1.1rem;
  font-weight: bold;
  margin-top: 0.5rem;
}
.book-author, .book-publisher, .book-rating {
  font-size: 0.95rem;
  margin-top: 0.25rem;
  color: #555;
}
.detail-link {
  display: inline-block;
  margin-top: 0.5rem;
  color: #6366f1;
  font-weight: 500;
  text-decoration: none;
}
.detail-link:hover {
  text-decoration: underline;
}
</style>
