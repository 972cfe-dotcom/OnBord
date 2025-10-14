import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { createPinia } from 'pinia'

import App from './App.vue'
import HomePage from './views/HomePage.vue'
import LoginPage from './views/LoginPage.vue'
import EmployeesPage from './views/EmployeesPage.vue'
import AdminSetupPage from './views/AdminSetupPage.vue'

import { useAuthStore } from './stores/authStore.js'

// Router configuration
const routes = [
  { path: '/', name: 'Home', component: HomePage },
  { path: '/login', name: 'Login', component: LoginPage },
  { path: '/employees', name: 'Employees', component: EmployeesPage, meta: { requiresAuth: true } },
  { path: '/setup', name: 'AdminSetup', component: AdminSetupPage }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Pinia store
const pinia = createPinia()

// Create Vue app
const app = createApp(App)

app.use(router)
app.use(pinia)

// Initialize auth store and set up navigation guards
const authStore = useAuthStore()

// Initialize Firebase auth listener
authStore.initAuthListener()

// Navigation guards
router.beforeEach((to, from, next) => {
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)
  
  if (requiresAuth && !authStore.isAuthenticated) {
    next('/login')
  } else if ((to.name === 'Login' || to.name === 'AdminSetup') && authStore.isAuthenticated) {
    next('/')
  } else {
    next()
  }
})

app.mount('#app')