import { defineStore } from 'pinia'
import { ref } from 'vue'

function safeParse(item, fallback) {
  try {
    return JSON.parse(item)
  } catch {
    return fallback
  }
}

export const useAuthStore = defineStore('auth', () => {
  // user จะเป็น object หรือ null
  const user = ref(safeParse(localStorage.getItem('currentUser'), null))

  const register = (username, password) => {
    let users = safeParse(localStorage.getItem('users'), [])

    if (users.some(u => u.username === username)) {
      return { success: false, message: 'Username ซ้ำ!' }
    }

    users.push({ username, password })
    localStorage.setItem('users', JSON.stringify(users))
    return { success: true, message: 'สมัครสมาชิกเรียบร้อย!' }
  }

  const login = (username, password) => {
    let users = safeParse(localStorage.getItem('users'), [])
    const u = users.find(u => u.username === username && u.password === password)

    if (u) {
      user.value = u
      localStorage.setItem('currentUser', JSON.stringify(u))
      return { success: true }
    } else {
      return { success: false, message: 'Username หรือ Password ไม่ถูกต้อง' }
    }
  }

  const logout = () => {
    user.value = null
    localStorage.removeItem('currentUser')
  }

  return { user, register, login, logout }
})
