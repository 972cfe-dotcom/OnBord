<template>
  <div class="login-page">
    <div class="login-container">
      <div class="login-card card">
        <div class="login-header">
          <h1>התחברות למערכת</h1>
          <p>הזן את פרטי ההתחברות שלך</p>
        </div>

        <form @submit.prevent="handleLogin" class="login-form">
          <div class="form-group">
            <label class="form-label" for="email">כתובת אימייל</label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              class="form-input"
              required
              :disabled="loading"
              placeholder="example@company.co.il"
            />
          </div>

          <div class="form-group">
            <label class="form-label" for="password">סיסמה</label>
            <input
              id="password"
              v-model="form.password"
              type="password"
              class="form-input"
              required
              :disabled="loading"
              placeholder="הזן סיסמה"
            />
          </div>

          <div v-if="error" class="error">
            {{ error }}
          </div>

          <button 
            type="submit" 
            class="btn btn-primary login-btn"
            :disabled="loading"
          >
            <span v-if="loading">מתחבר...</span>
            <span v-else>התחבר</span>
          </button>
        </form>

        <div class="login-footer">
          <p>עדיין אין לך חשבון?</p>
          <router-link to="/setup" class="signup-link">
            הרשם כמנהל מערכת
          </router-link>
        </div>
      </div>

      <div class="info-card card">
        <h3>למנהלי מערכת</h3>
        <ul>
          <li>גישה מלאה לניהול עובדים</li>
          <li>יצירה ועריכה של פרטי עובדים</li>
          <li>ייצוא נתונים ודוחות</li>
          <li>אבטחת נתונים מתקדמת</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore.js'

export default {
  name: 'LoginPage',
  setup() {
    const router = useRouter()
    const authStore = useAuthStore()
    
    const form = ref({
      email: '',
      password: ''
    })
    
    const loading = computed(() => authStore.loading)
    const error = computed(() => authStore.error)
    
    const handleLogin = async () => {
      const success = await authStore.login(form.value.email, form.value.password)
      if (success) {
        router.push('/')
      }
    }
    
    return {
      form,
      loading,
      error,
      handleLogin
    }
  }
}
</script>

<style scoped>
.login-page {
  min-height: calc(100vh - 200px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  max-width: 800px;
  width: 100%;
}

.login-card {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

.login-header {
  text-align: center;
  margin-bottom: 2rem;
}

.login-header h1 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.login-header p {
  color: #7f8c8d;
}

.login-form {
  margin-bottom: 2rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: #2c3e50;
}

.form-input {
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #ecf0f1;
  border-radius: 6px;
  font-size: 1rem;
  transition: border-color 0.2s;
}

.form-input:focus {
  outline: none;
  border-color: #3498db;
  box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
}

.form-input:disabled {
  background-color: #f8f9fa;
  cursor: not-allowed;
}

.login-btn {
  width: 100%;
  background: linear-gradient(135deg, #3498db, #2980b9);
  border: none;
  padding: 0.875rem;
  font-size: 1.1rem;
  border-radius: 6px;
  transition: transform 0.2s, box-shadow 0.2s;
}

.login-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(52, 152, 219, 0.3);
}

.login-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  transform: none;
}

.login-footer {
  text-align: center;
  border-top: 1px solid #ecf0f1;
  padding-top: 1rem;
}

.signup-link {
  color: #3498db;
  text-decoration: none;
  font-weight: 600;
}

.signup-link:hover {
  text-decoration: underline;
}

.info-card {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

.info-card h3 {
  color: #2c3e50;
  margin-bottom: 1rem;
  text-align: center;
}

.info-card ul {
  list-style: none;
  padding: 0;
}

.info-card li {
  padding: 0.5rem 0;
  border-bottom: 1px solid #ecf0f1;
  position: relative;
  padding-right: 1.5rem;
}

.info-card li:before {
  content: '✓';
  position: absolute;
  right: 0;
  color: #27ae60;
  font-weight: bold;
}

.info-card li:last-child {
  border-bottom: none;
}

.error {
  background: #fee;
  color: #e74c3c;
  padding: 0.75rem;
  border-radius: 4px;
  margin-bottom: 1rem;
  text-align: center;
  border: 1px solid #fdd;
}

@media (max-width: 768px) {
  .login-container {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .login-page {
    padding: 1rem;
  }
}
</style>