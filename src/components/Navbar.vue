<template>
  <transition name="navbar-slide">
    <nav v-show="show" class="navbar">
      <div class="logo-area">
        <router-link to="/" class="logo-link">BookReview</router-link>
      </div>

      <div class="nav-links">
        <router-link
          v-for="(link, i) in navItems"
          :key="i"
          :to="link.to"
          class="nav-btn fade-link"
          :class="[link.class]"
          :style="{ animationDelay: `${i * 200}ms` }"
        >
          {{ link.label }}
        </router-link>
      </div>
    </nav>
  </transition>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const show = ref(false)

onMounted(() => {
  setTimeout(() => {
    show.value = true
  }, 10)
})

const navItems = [
  { label: '🏠 หน้าหลัก', to: '/', class: '' },
  { label: '🔐 เข้าสู่ระบบ', to: '/login', class: 'outline' },
  { label: '📝 สมัครสมาชิก', to: '/register', class: 'outline' },
  { label: '👤 โปรไฟล์', to: '/profile', class: 'gradient' }
]
</script>

<style scoped>
/* ====== Navbar ====== */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: linear-gradient(to right, #3b82f6, #8b5cf6);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 999;
}

/* ====== Logo ====== */
.logo-link {
  font-size: 1.5rem;
  font-weight: bold;
  color: white;
  text-decoration: none;
  transition: transform 0.2s ease, text-shadow 0.2s ease;
}
.logo-link:hover {
  transform: scale(1.05);
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
}

/* ====== Nav Buttons ====== */
.nav-links {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.nav-btn {
  padding: 0.55rem 1.3rem;
  font-size: 1rem;
  font-weight: 500;
  border-radius: 9999px;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
  position: relative;
}

/* Hover animation modern */
.nav-btn:hover {
  transform: translateY(-3px) scale(1.03);
  box-shadow: 0 8px 20px rgba(0,0,0,0.15), 0 0 12px rgba(255,255,255,0.2) inset;
}

/* Normal button */
.nav-btn:not(.outline):not(.gradient) {
  background-color: white;
  color: #3b82f6;
}
.nav-btn:not(.outline):not(.gradient):hover {
  background-color: #dbeafe;
}

/* Outline button */
.nav-btn.outline {
  background-color: transparent;
  color: white;
  border: 2px solid white;
}
.nav-btn.outline:hover {
  background-color: rgba(255, 255, 255, 0.15);
  color: #fff;
}

/* Gradient button */
.nav-btn.gradient {
  background: linear-gradient(to right, #4f46e5, #9333ea);
  color: white;
  box-shadow: 0 4px 10px rgba(139, 92, 246, 0.4);
}
.nav-btn.gradient:hover {
  background: linear-gradient(to right, #4338ca, #7e22ce);
}

/* ====== Animations ====== */
.navbar-slide-enter-active {
  animation: slideDown 0.6s ease-out forwards;
}
@keyframes slideDown {
  from {
    transform: translateY(-100%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.fade-link {
  opacity: 0;
  animation: fadeInLink 0.6s ease-out forwards;
}
@keyframes fadeInLink {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ✅ สไลด์ Navbar ลงมาจากด้านบน */
.navbar-slide-enter-active,
.navbar-slide-leave-active {
  transition: all 0.6s ease;
}
.navbar-slide-enter-from {
  transform: translateY(-100%);
  opacity: 0;
}
.navbar-slide-enter-to {
  transform: translateY(0);
  opacity: 1;
}
.navbar-slide-leave-from {
  transform: translateY(0);
  opacity: 1;
}
.navbar-slide-leave-to {
  transform: translateY(-100%);
  opacity: 0;
}

/* ✅ Navbar Layout */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: linear-gradient(90deg, #6a11cb, #2575fc); /* ไล่สีสวยๆ */
  padding: 1rem 2rem;
  border-radius: 0 0 20px 20px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
}

/* ✅ โลโก้ */
.logo-link {
  font-size: 1.4rem;
  font-weight: bold;
  color: white;
  text-decoration: none;
}

/* ✅ ปุ่มลิงก์ */
.nav-links {
  display: flex;
  gap: 1rem;
}

.nav-btn {
  padding: 0.5rem 1rem;
  border-radius: 12px;
  text-decoration: none;
  color: white;
  font-weight: 500;
  opacity: 0;
  transform: translateY(-10px);
  animation: fadeInUp 0.5s forwards;
}

.nav-btn.outline {
  border: 2px solid white;
  background: transparent;
}

.nav-btn.gradient {
  background: linear-gradient(45deg, #ff512f, #dd2476);
  box-shadow: 0 3px 8px rgba(0,0,0,0.25);
}

.nav-btn:hover {
  transform: scale(1.05);
}

/* ✅ Animation Fade In */
@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>

