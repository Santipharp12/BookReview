<template>
  <div class="register-container">
    <h2>📝 สมัครสมาชิก</h2>

    <form @submit.prevent="handleRegister">
      <input v-model="username" type="text" placeholder="ชื่อผู้ใช้" required />
      <input v-model="password" type="password" placeholder="รหัสผ่าน" required />
      <button type="submit">สมัครสมาชิก</button>
    </form>

    <p class="error" v-if="error">{{ error }}</p>
    <p class="success" v-if="success">{{ success }}</p>

    <router-link to="/login" class="link">มีบัญชีอยู่แล้ว? เข้าสู่ระบบ</router-link>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/authStore'

const username = ref('')
const password = ref('')
const error = ref('')
const success = ref('')
const router = useRouter()
const auth = useAuthStore()

const handleRegister = () => {
  const res = auth.register(username.value, password.value)
  if (res.success) {
    success.value = res.message
    error.value = ''
    setTimeout(() => router.push('/login'), 1500)
  } else {
    error.value = res.message
    success.value = ''
  }
}
</script>


<style scoped>
.register-container {
  max-width: 420px;
  margin: 4rem auto;
  padding: 2.5rem;
  background: linear-gradient(to bottom right, #ffffff, #f0f4ff);
  border-radius: 1.25rem;
  box-shadow: 0 12px 28px rgba(0,0,0,0.12);
  text-align: center;
  transition: transform 0.3s ease;
}
.register-container:hover {
  transform: translateY(-4px);
}

h2 {
  margin-bottom: 1.5rem;
  font-size: 1.75rem;
  color: #1e293b;
  font-weight: 700;
}
input, button {
  width: 100%;        /* ให้เต็มความกว้างเท่ากัน */
  box-sizing: border-box; /* กัน padding บวกเข้าไป */
}
input {
  display: block;
  width: 100%;
  margin-bottom: 1.2rem;
  padding: 0.85rem 1rem;
  border: 1px solid #cbd5e1;
  border-radius: 0.75rem;
  font-size: 1rem;
  transition: all 0.25s ease;
  background-color: #f9fafb;
}
input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59,130,246,0.25);
  background-color: #ffffff;
}

button {
  background: linear-gradient(90deg, #06b6d4, #3b82f6);
  color: white;
  padding: 0.9rem;
  width: 100%;
  border: none;
  border-radius: 0.75rem;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 6px 12px rgba(59,130,246,0.3);
}
button:hover {
  opacity: 0.95;
  transform: translateY(-2px);
  box-shadow: 0 10px 18px rgba(59,130,246,0.35);
}

.error {
  color: #ef4444;
  margin-top: 0.8rem;
  font-size: 0.95rem;
}
.success {
  color: #22c55e;
  margin-top: 0.8rem;
  font-size: 0.95rem;
}

.link {
  display: block;
  margin-top: 1.2rem;
  color: #2563eb;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.25s ease;
}
.link:hover {
  color: #1d4ed8;
}
</style>
