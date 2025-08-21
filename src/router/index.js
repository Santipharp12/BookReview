// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import BookDetail from '../pages/BookDetail.vue'
import Login from '../pages/Login.vue'
import Register from '../pages/Register.vue'
import MyProfile from '../pages/MyProfile.vue'
import NotFound from '../pages/NotFound.vue'

// ✅ ใช้งาน store เพื่อตรวจสอบการล็อกอิน
import { useAuthStore } from '../store/authStore'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/book/:id', name: 'BookDetail', component: BookDetail, props: true },
  { path: '/login', name: 'Login', component: Login },
  { path: '/register', name: 'Register', component: Register },
  { 
    path: '/profile',
    name: 'MyProfile',
    component: MyProfile,
    meta: { requiresAuth: true } // ✅ ต้อง login ก่อนถึงเข้าได้
  },
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// ✅ Middleware: ตรวจสอบก่อนเข้า route
router.beforeEach((to, from, next) => {
  const auth = useAuthStore()
  
  if (to.meta.requiresAuth && !auth.user) {
    next('/login')
  } else {
    next()
  }
})

export default router
