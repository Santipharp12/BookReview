<template>
  <div class="detail-container" v-if="book">
    <!-- ข้อมูลหนังสือ -->
    <div class="detail-card">
      <div class="left">
        <div class="zoom-container" @mousemove="zoomImage" @mouseleave="resetZoom">
          <img v-if="book.image" :src="book.image" alt="cover" class="cover" ref="zoomImg" />
        </div>
      </div>
      <div class="right">
        <h2 class="title">{{ book.title }}</h2>
        <p class="description">📖 เรื่องย่อ: {{ book.description }}</p>
      </div>
    </div>

    <!-- รายละเอียดหนังสือ -->
    <div class="b2s-section">
      <h3 class="b2s-heading">รายละเอียดหนังสือ</h3>
      <div class="b2s-info">
        <div><strong>ชื่อหนังสือ:</strong> {{ book.title }}</div>
        <div><strong>✍️ ผู้เขียน:</strong> {{ book.author }}</div>
        <div><strong>🏢 สำนักพิมพ์:</strong> {{ book.publisher }}</div>
        <div><strong>📚 หมวดหมู่:</strong> {{ categoryName }}</div>
        <div><strong>⭐ คะแนนเฉลี่ย:</strong> {{ book.rating }} / 5</div>
      </div>
    </div>

    <!-- ความคิดเห็น -->
    <h3 class="section-title">💬 ความคิดเห็น</h3>
    <ul class="comment-list">
      <li v-for="(comment, index) in book.comments" :key="index" class="comment-item">
        <div class="comment-content">
          <div class="comment-text">
            <strong>{{ comment.name }}:</strong> {{ comment.message }} -
            <span>
              <span v-for="n in 5" :key="n">
                <span v-if="n <= comment.rating">⭐</span>
                <span v-else>☆</span>
              </span>
            </span>
          </div>
          <button 
            v-if="auth.user && comment.userId == auth.user.id"
            @click="deleteComment(index, comment)"
            class="delete-btn"
          >
            🗑
          </button>
        </div>
      </li>
      <li v-if="book.comments.length === 0">ยังไม่มีความคิดเห็น</li>
    </ul>

    <!-- ฟอร์มเพิ่มความคิดเห็น -->
    <form @submit.prevent="addComment" class="comment-form" v-if="auth.user">
      <h3 class="section-title">⭐ คะแนนและแสดงความคิดเห็น</h3>
      <input v-model="nameInput" type="text" placeholder="กรอกชื่อหรือนามแฝง" required />

<div class="star-rating">
  <span
    v-for="n in 5"
    :key="n"
    @click="selectRating(n)"
    @mouseover="hoverRating = n"
    @mouseleave="hoverRating = 0"
    class="star"
  >
    {{ n <= (hoverRating || selectedRating) ? '⭐' : '☆' }}
  </span>
  <span class="rating-display">{{ selectedRating }} / 5</span>
</div>


      <textarea v-model="message" placeholder="แสดงความคิดเห็น..." required></textarea>
      <button type="submit">ส่งความคิดเห็น</button>
    </form>

    <p v-else class="login-note">
      กรุณา <router-link to="/Register">สมัครสมาชิก</router-link> เพื่อแสดงความคิดเห็น
    </p>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useBookStore } from '../store/bookStore'
import { useAuthStore } from '../store/authStore'

const route = useRoute()
const store = useBookStore()
const auth = useAuthStore()

const hoverRating = ref(0)
const nameInput = ref('')
const message = ref('')
const selectedRating = ref(0)

const book = computed(() =>
  store.books.find(b => b.id === parseInt(route.params.id))
)

// โหลดคอมเม้นจาก localStorage และแปลง userId ให้เป็น number
onMounted(() => {
  if (!book.value) return
  const savedComments = localStorage.getItem(`comments-${book.value.id}`)
  if (savedComments) {
    const parsed = JSON.parse(savedComments)
    book.value.comments = parsed.map(c => ({
      ...c,
      userId: Number(c.userId),
      rating: Number(c.rating)
    }))
  }
})

// อัปเดต localStorage ทุกครั้งที่ book.comments เปลี่ยน
watch(() => book.value?.comments, (newVal) => {
  if (book.value) localStorage.setItem(`comments-${book.value.id}`, JSON.stringify(newVal))
}, { deep: true })

const selectRating = (n) => selectedRating.value = n

const addComment = () => {
  if (!auth.user) return
  if (!nameInput.value.trim() || !message.value.trim() || !selectedRating.value) return alert('กรอกข้อมูลให้ครบ')

  const newComment = {
    userId: auth.user.id,
    name: nameInput.value,
    message: message.value,
    rating: selectedRating.value
  }

  book.value.comments.push(newComment)
  nameInput.value = ''
  message.value = ''
  selectedRating.value = 0
}

const deleteComment = (index, comment) => {
  if (!auth.user || comment.userId != auth.user.id) return
  if (!confirm('คุณต้องการลบความคิดเห็นนี้หรือไม่?')) return

  book.value.comments.splice(index, 1)
}

const categories = computed(() => store.categories || [])
const categoryName = computed(() => {
  if (!book.value) return ''
  const cat = categories.value.find(c => c.id === book.value.category_id)
  return cat ? cat.name : 'ไม่ทราบหมวดหมู่'
})

// Zoom image
const zoomImg = ref(null)
const zoomImage = (event) => {
  if (!zoomImg.value) return
  const rect = zoomImg.value.getBoundingClientRect()
  const x = ((event.clientX - rect.left) / rect.width) * 100
  const y = ((event.clientY - rect.top) / rect.height) * 100
  zoomImg.value.style.transformOrigin = `${x}% ${y}%`
  zoomImg.value.style.transform = 'scale(2)'
}
const resetZoom = () => {
  if (!zoomImg.value) return
  zoomImg.value.style.transform = 'scale(1)'
  zoomImg.value.style.transformOrigin = 'center center'
}
</script>

<style scoped>

.comment-form input[type="text"] {
  width: 100%;
  padding: 0.75rem 1rem;
  font-size: 1rem;
  border: 2px solid #eee9e9;          /* เส้นขอบสีครีมอ่อน */
  border-radius: 0.75rem;              /* มุมโค้งมน */
  outline: none;
  transition: all 0.3s ease;  
  background: #ffffff;                 /* พื้นหลังสีไข่อ่อน */
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05); /* เงา subtle */
}

.comment-form input[type="text"]:focus {
  border-color: #fffffe;               /* สีขอบโทนสว่างเมื่อโฟกัส */
  box-shadow: 0 0 0 3px rgba(8, 8, 8, 0.3); /* glow เล็กๆ */
  background: #fff;                     /* พื้นหลังขาวเวลาโฟกัส */
}

.comment-form input[type="text"]::placeholder {
  color: #c5b89a;                       /* สี placeholder โทนครีมเข้ม */
  font-style: italic;
}

input, button {
  width: 100%;        /* ให้เต็มความกว้างเท่ากัน */
  box-sizing: border-box; /* กัน padding บวกเข้าไป */
}
.detail-card {
  display: flex;
  gap: 2rem; /* ช่องว่างระหว่างรูปและข้อมูล */
}

.left {
  flex: 0 0 45%; /* ปรับความกว้างเป็น 45% ของการ์ด */
}

.right {
  flex: 1; /* ให้ขวากว้างที่เหลือ */
}

/* Zoom Image */
.zoom-container {
  width: 100%;       /* กินเต็มความกว้างของ .left */
  height: 300px;     /* ความสูงปรับตามต้องการ */
  overflow: hidden;
  border-radius: 8px;
}

.zoom-container img {
  width: 100%;
  height: 100%;
  transition: transform 0.1s ease;
  transform-origin: center center;
}

/* Star rating */
.star-rating {
  display: flex;
  align-items: center;
  gap: 8px; /* เว้นระยะระหว่างดาวกับตัวเลข */
  font-size: 1.5rem;
}

.star {
  cursor: pointer;
  transition: transform 0.15s ease;
}

.star:hover {
  transform: scale(1.2);
}

.rating-display {
  margin-left: 12px; /* เว้นระยะไม่ให้บังดาว */
  font-weight: bold;
  pointer-events: none; /* คลิกไม่ได้ */
  font-size: 1.2rem;
}

/* Responsive */
@media (max-width: 500px) {
  .star-rating {
    gap: 6px;
    font-size: 1.2rem;
  }
  .rating-display {
    font-size: 1rem;
    margin-left: 8px;
  }
}

.star-rating span {
  font-size: 2.5rem;      /* ขนาดดาวใหญ่ขึ้น */
  color: #ccc;            /* ดาวยังไม่เลือก */
  transition: color 0.2s ease, transform 0.2s ease;
}

.star-rating span.selected,
.star-rating span:hover {
  color: #f5d876;         /* ดาวสีทองอ่อน */
  transform: scale(1.2);  /* effect เล็กเมื่อ hover/selected */
}

.star-rating .rating-display {
  font-size: 1.2rem;
  font-weight: 600;
  color: #4b5563;         /* ตัวเลขคะแนนโทนเข้มสวย */
  min-width: 40px;        /* ให้พื้นที่เพียงพอ */
  text-align: left;
}

textarea {
  width: 100%;
  min-height: 80px;
  margin-bottom: 0.5rem;
}
button {
  padding: 0.5rem 1rem;
}
.comment-list li {
  margin-bottom: 0.5rem;
}
.detail-container {
  max-width: 960px;
  margin: 3rem auto;
  padding: 2rem;
  background: #fefefe;
  border-radius: 1rem;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
  font-family: 'Segoe UI', sans-serif;
}

.detail-card {
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
  align-items: flex-start;
  margin-bottom: 2rem;
}

.left {
  flex: 0 0 220px;
}

.cover {
  width: 100%;
  max-width: 220px;
  height: auto;
  object-fit: cover;
  border-radius: 0.75rem;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.right {
  flex: 1;
  min-width: 200px;
  display: flex;
  flex-direction: column;
}

.title {
  font-size: 1.8rem;
  font-weight: 600;
  color: #4a154b;
  margin-bottom: 1rem;
  line-height: 1.3;
}

.author, .publisher, .rating, .book-category, .description {
  margin-bottom: 0.6rem;
  font-size: 1rem;
  color: #555;
}

.b2s-section {
  margin-top: 2rem;
  padding: 1.5rem;
  background: #fdf5f9;
  border-left: 5px solid #d946ef;
  border-radius: 0.75rem;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.02);
}

.b2s-heading {
  font-size: 1.4rem;
  color: #86198f;
  margin-bottom: 1rem;
  font-weight: bold;
}

.b2s-info div {
  margin-bottom: 0.5rem;
  color: #4b5563;
  font-size: 1rem;
}

.section-title {
  font-size: 1.3rem;
  font-weight: bold;
  color: #4b5563;
  margin-top: 2rem;
  margin-bottom: 0.5rem;
}

.comment-list {
  list-style: none;
  padding-left: 0;
  margin-top: 1rem;
}
.comment-text {
  display: block;
  padding-right: 40px;           /* เผื่อพื้นที่ให้ปุ่มลบ */
}
.comment-list li {
  position: relative;            /* เพื่อให้ปุ่มลบสามารถ absolute ได้ */
  padding: 0.6rem 0.8rem;
  margin-bottom: 0.75rem;
  background-color: #faf5ff;
  border-left: 4px solid #e037f0;
  border-radius: 0.5rem;
  color: #4b5563;
}

.comment-form {
  margin-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.comment-form textarea {
  width: 100%;
  min-height: 100px;
  padding: 0.75rem;
  border: 1px solid #e5e7eb;
  border-radius: 0.75rem;
  resize: vertical;
  font-size: 1rem;
}

.comment-form button {
  align-self: flex-start;
  background: linear-gradient(to right, #a855f7, #ec4899);
  color: white;
  padding: 0.6rem 1.4rem;
  border: none;
  border-radius: 0.75rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.3s ease;
}

.comment-form button:hover {
  background: linear-gradient(to right, #9333ea, #db2777);
}

.login-note {
  margin-top: 2rem;
  color: #6b7280;
  text-align: center;
}

.login-note a {
  color: #a21caf;
  font-weight: bold;
  text-decoration: underline;
}
.delete-btn {
  position: absolute;
  top: 50%;                      /* อยู่กลางแนวตั้งของ li */
  right: 8px;                     /* อยู่ด้านขวา */
  transform: translateY(-50%);
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f3f4f6;           /* เทาอ่อน */
  border: none;
  border-radius: 6px;
  color: #e27e7e;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.2s ease;
}

.delete-btn:hover {
  background: #fee2e2;
  color: #b91c1c;
}

.comment-list {
  list-style: none;
  padding: 0;
}

.comment-list li {
  display: flex;
  justify-content: space-between; /* ดันข้อความไปซ้าย ปุ่มไปขวา */
  align-items: center;
  padding: 0.6rem 0.8rem;
  border-bottom: 1px solid #e5e7eb;
}

.comment-text {
  flex: 1; /* ดันให้ข้อความกินพื้นที่ที่เหลือ */
}

.delete-btn {
  width: 28px;   /* ขนาดสี่เหลี่ยมเล็กๆ */
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f3f4f6; /* เทาอ่อน */
  border: none;
  border-radius: 6px;
  color: #ef4444;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.2s ease;
  margin-left: 8px;
}

.delete-btn:hover {
  background: #fee2e2;
  color: #b91c1c;
}
</style>


