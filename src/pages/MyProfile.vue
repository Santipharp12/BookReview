<template>
  <div class="profile-container" v-if="user">
    <!-- Header: Avatar + User Info -->
    <div class="profile-header">
      <div class="avatar-wrapper">
        <img :src="avatarPreview || userAvatar || '/images/Prof.png'" alt="avatar" class="avatar" />
        <label class="upload-btn">
          เปลี่ยนรูป
          <input type="file" @change="onFileChange" accept="image/*" />
        </label>
      </div>
      <div class="user-info">
        <h2>Welcome!: {{ user.username }} 👋</h2>
      </div>
    </div>

    <!-- ข้อความต้อนรับ -->
    <div class="welcome-message">
      <h3>📚 ยินดีต้อนรับเข้าสู่เว็บไซต์แหล่งรวมรีวิวหนังสือน่าอ่าน!</h3>
      <p>ขอให้มีความสุขกับการอ่านหนังสือ พบเจอเรื่องราวดี ๆ และสนุกกับทุกหน้านะ 📖</p>

      <!-- ไอคอนหนังสือลอย -->
      <div class="floating-books">
        <span class="book">&#128214;</span>
        <span class="book">&#128218;</span>
        <span class="book">&#128218;</span>
        <span class="book">&#128214;</span>
        <span class="book">&#128218;</span>
      </div>
    </div>
  </div>

  <div v-else class="not-logged-in">
    <p>กรุณาเข้าสู่ระบบเพื่อดูโปรไฟล์ของคุณ</p>
    <router-link to="/login" class="btn">เข้าสู่ระบบ</router-link>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '../store/authStore'

const auth = useAuthStore()
const user = computed(() => auth.user)

const avatarPreview = ref(null)
const userAvatar = ref(null)

// โหลดรูปจาก localStorage ของ user
onMounted(() => {
  if (user.value) {
    const savedAvatar = localStorage.getItem(`avatar-${user.value.username}`)
    if (savedAvatar) userAvatar.value = savedAvatar
  }
})

const onFileChange = (e) => {
  const file = e.target.files[0]
  if (!file || !user.value) return

  const reader = new FileReader()
  reader.onload = (ev) => {
    avatarPreview.value = ev.target.result
    userAvatar.value = ev.target.result
    // บันทึกรูปลง localStorage เฉพาะ user
    localStorage.setItem(`avatar-${user.value.username}`, ev.target.result)
  }
  reader.readAsDataURL(file)
}
</script>

<style scoped>
.profile-container {
  max-width: 720px;
  margin: 3rem auto;
  padding: 2.5rem;
  border-radius: 1.5rem;
  background: linear-gradient(135deg, #e0f2ff, #f0f9ff);
  box-shadow: 0 12px 28px rgba(0, 123, 255, 0.2);
  font-family: 'Segoe UI', sans-serif;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.profile-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;
}

.avatar-wrapper {
  position: relative;
}
.avatar {
  width: 140px;
  height: 140px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 8px 20px rgba(0, 123, 255, 0.3);
  border: 3px solid #3b82f6;
  transition: transform 0.3s ease;
}
.avatar:hover {
  transform: scale(1.05);
}

.upload-btn {
  position: absolute;
  bottom: -10px;
  right: -10px;
  background: linear-gradient(135deg, #3b82f6, #60a5fa);
  color: white;
  padding: 0.5rem 1rem;
  font-size: 0.85rem;
  border-radius: 1rem;
  cursor: pointer;
  font-weight: 500;
  box-shadow: 0 4px 12px rgba(0, 123, 255, 0.4);
  transition: background 0.3s ease, transform 0.2s ease;
}
.upload-btn input[type="file"] {
  display: none;
}
.upload-btn:hover {
  background: linear-gradient(135deg, #60a5fa, #3b82f6);
  transform: translateY(-2px);
}

.user-info h2 {
  font-size: 1.9rem;
  font-weight: bold;
  color: #1e40af;
  margin-bottom: 0.3rem;
}
.user-info p {
  color: #1e3a8a;
  font-size: 1rem;
}

.welcome-message {
  background: #ffffffa0;
  backdrop-filter: blur(6px);
  padding: 2rem 1.5rem;
  border-radius: 1rem;
  box-shadow: 0 8px 20px rgba(0, 123, 255, 0.15);
  margin-top: 1.5rem;
  position: relative;
  overflow: hidden;
}

.welcome-message h3 {
  font-size: 1.6rem;
  color: #2563eb;
  margin-bottom: 0.8rem;
}
.welcome-message p {
  font-size: 1.1rem;
  color: #1e40af;
  line-height: 1.5;
}

/* ไอคอนหนังสือลอย */
.floating-books {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.floating-books .book {
  position: absolute;
  font-size: 1.5rem;
  animation: floatBooks linear infinite;
  color: #3b82f6;
}
.floating-books .book:nth-child(1) { left: 5%; animation-duration: 12s; animation-delay: 0s; }
.floating-books .book:nth-child(2) { left: 25%; animation-duration: 14s; animation-delay: 2s; }
.floating-books .book:nth-child(3) { left: 45%; animation-duration: 10s; animation-delay: 1s; }
.floating-books .book:nth-child(4) { left: 65%; animation-duration: 13s; animation-delay: 3s; }
.floating-books .book:nth-child(5) { left: 85%; animation-duration: 11s; animation-delay: 0s; }

@keyframes floatBooks {
  0% { transform: translateY(100%) rotate(0deg); opacity: 0; }
  10% { opacity: 1; }
  50% { transform: translateY(-50%) rotate(180deg); opacity: 1; }
  100% { transform: translateY(-100%) rotate(360deg); opacity: 0; }
}

.not-logged-in {
  text-align: center;
  margin-top: 4rem;
  font-size: 1.1rem;
  color: #1e3a8a;
}

.btn {
  margin-top: 1rem;
  display: inline-block;
  background: linear-gradient(to right, #3b82f6, #60a5fa);
  color: white;
  padding: 0.6rem 1.6rem;
  border-radius: 0.75rem;
  text-decoration: none;
  font-weight: 500;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
  transition: background 0.3s ease, transform 0.2s ease;
}
.btn:hover {
  background: linear-gradient(to right, #60a5fa, #3b82f6);
  transform: translateY(-2px);
}
</style>
