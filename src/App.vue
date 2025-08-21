<script setup>
import { useAuthStore } from './store/authStore'
import { computed, ref, onMounted } from 'vue'

const auth = useAuthStore()
const isLoggedIn = computed(() => !!auth.user)
const showNavbar = ref(false)

onMounted(() => {
  setTimeout(() => showNavbar.value = true, 50)
})
</script>

<template>
  <div id="app">
    <!-- Navbar slide-down + gradient animation -->
    <transition name="slide-fade">
      <nav v-if="showNavbar" class="navbar">
        <h1 class="logo">📘 BookReview</h1>
        <div class="nav-links">
          <router-link to="/" class="btn fade-link" style="animation-delay: 0ms">
            หน้าหลัก
          </router-link>

          <router-link v-if="!isLoggedIn" to="/login" class="btn outline fade-link" style="animation-delay: 200ms">
            เข้าสู่ระบบ
          </router-link>

          <router-link v-if="!isLoggedIn" to="/register" class="btn outline fade-link" style="animation-delay: 300ms">
            สมัครสมาชิก
          </router-link>

          <router-link v-if="isLoggedIn" to="/profile" class="nav-button fade-link" style="animation-delay: 400ms">
            👤 โปรไฟล์
          </router-link>

          <button v-if="isLoggedIn" @click="auth.logout()" class="btn danger fade-link" style="animation-delay: 500ms">
            ออกจากระบบ
          </button>
        </div>
      </nav>
    </transition>

    <!-- หน้าอื่น -->
    <transition name="page-fade" mode="out-in">
      <router-view />
    </transition>
  </div>
</template>

<style scoped>
/* ====== App Container ====== */
#app {
  font-family: 'Segoe UI', sans-serif;
  min-height: 100vh;
  background: linear-gradient(to bottom right, #e0f7ff, #dbeafe);
}

/* ====== Navbar ====== */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  color: white;
  border-radius: 0 0 12px 12px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.1);
  background: linear-gradient(270deg, #3b82f6, #60a5fa, #93c5fd, #3b82f6);
  background-size: 800% 800%;
  animation: waveGradient 15s ease infinite;
  transition: background 1s ease;
}

@keyframes waveGradient {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

/* Logo */
.logo {
  font-size: 1.7rem;
  font-weight: bold;
}

/* Navbar Links */
.nav-links {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

/* ====== Buttons ====== */
.btn, .nav-button, .btn.danger {
  padding: 0.55rem 1.3rem; /* ขนาดเท่ากัน */
  font-size: 1rem;
  font-weight: 500;
  border-radius: 999px;
  text-decoration: none;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
}

/* ===== Modern Hover Animation ===== */
.btn, .nav-button, .btn.danger {
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}
.btn:hover, .nav-button:hover, .btn.danger:hover {
  transform: translateY(-3px) scale(1.03);
  box-shadow: 0 8px 20px rgba(0,0,0,0.15), 0 0 12px rgba(255,255,255,0.2) inset;
}

/* Blue button */
.btn {
  background-color: #3b82f6;
  color: white;
}
.btn:hover {
  background-color: #2563eb;
}

/* Outline button */
.btn.outline {
  background: transparent;
  color: #e0f7ff;
  border: 2px solid #e0f7ff;
}
.btn.outline:hover {
  background: rgba(224,247,255,0.15);
  color: #fff;
  box-shadow: 0 0 10px rgba(224,247,255,0.6);
}

/* Profile button */
.nav-button {
  background: linear-gradient(to right, #3b82f6, #60a5fa);
  color: white;
}
.nav-button:hover {
  background: linear-gradient(to right, #2563eb, #38bdf8);
}

/* Danger button */
.btn.danger {
  background: #ef4444;
  color: white;
  border: none;
}
.btn.danger:hover {
  background: #dc2626;
}

/* ====== Animations ====== */
/* Navbar slide-down */
.slide-fade-enter-active {
  animation: slideFadeDown 0.6s ease forwards;
}
@keyframes slideFadeDown {
  from { transform: translateY(-40px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

/* Buttons fade-in */
.fade-link {
  opacity: 0;
  animation: fadeInNav 0.5s ease-out forwards;
}
@keyframes fadeInNav {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Page fade */
.page-fade-enter-active, .page-fade-leave-active {
  transition: opacity 0.4s ease;
}
.page-fade-enter-from, .page-fade-leave-to {
  opacity: 0;
}

</style>
