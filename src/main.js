import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { createPinia } from 'pinia'

import App from './App.vue'
import HomePage from './views/HomePage.vue'
import LoginPage from './views/LoginPage.vue'
import EmployeesPage from './views/EmployeesPage.vue'
import AdminSetupPage from './views/AdminSetupPage.vue'

// Router configuration
const routes = [
  { path: '/', name: 'Home', component: HomePage },
  { path: '/login', name: 'Login', component: LoginPage },
  { path: '/employees', name: 'Employees', component: EmployeesPage },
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

app.mount('#app')