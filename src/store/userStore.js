import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user')) || null, // user ที่ล็อกอินอยู่
    users: JSON.parse(localStorage.getItem('users')) || []  // mock DB
  }),

  getters: {
    isLoggedIn: (state) => !!state.user,   // true ถ้ามี user
    currentUser: (state) => state.user     // เอา user ปัจจุบัน
  },
  
  actions: {
    login(username, password) {
      const found = this.users.find(
        (u) => u.username === username && u.password === password
      )
      if (found) {
        this.user = { username: found.username }
        localStorage.setItem('user', JSON.stringify(this.user))
        return true
      }
      return false
    },

    register(username, password) {
      const exists = this.users.some((u) => u.username === username)
      if (exists) return false

      const newUser = { username, password }
      this.users.push(newUser)
      localStorage.setItem('users', JSON.stringify(this.users))

      // auto login หลังสมัครเสร็จ
      this.user = { username }
      localStorage.setItem('user', JSON.stringify(this.user))

      return true
    },

    logout() {
      this.user = null
      localStorage.removeItem('user')
    }
  }
})