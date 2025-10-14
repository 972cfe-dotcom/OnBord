<template>
  <div class="setup-page">
    <div class="setup-container">
      <div class="setup-card card">
        <div class="setup-header">
          <h1>הרשמה כמנהל מערכת</h1>
          <p>צור חשבון מנהל חדש עבור החברה שלך</p>
        </div>

        <form @submit.prevent="handleRegister" class="setup-form">
          <div class="form-section">
            <h3>פרטי החברה</h3>
            
            <div class="form-group">
              <label class="form-label" for="companyNumber">מספר חברה / ח.פ *</label>
              <input
                id="companyNumber"
                v-model="form.companyNumber"
                type="text"
                class="form-input"
                required
                :disabled="loading"
                placeholder="123456789"
                pattern="[0-9]{9}"
                maxlength="9"
              />
              <small class="form-help">9 ספרות בלבד</small>
            </div>

            <div class="form-group">
              <label class="form-label" for="ownerName">שם בעל העסק *</label>
              <input
                id="ownerName"
                v-model="form.ownerName"
                type="text"
                class="form-input"
                required
                :disabled="loading"
                placeholder="ישראל ישראלי"
              />
            </div>
          </div>

          <div class="form-section">
            <h3>פרטי המנהל</h3>
            
            <div class="form-group">
              <label class="form-label" for="email">כתובת אימייל מנהל *</label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                class="form-input"
                required
                :disabled="loading"
                placeholder="manager@company.co.il"
              />
            </div>

            <div class="form-group">
              <label class="form-label" for="password">סיסמה *</label>
              <input
                id="password"
                v-model="form.password"
                type="password"
                class="form-input"
                required
                :disabled="loading"
                placeholder="לפחות 6 תווים"
                minlength="6"
              />
            </div>

            <div class="form-group">
              <label class="form-label" for="confirmPassword">אימות סיסמה *</label>
              <input
                id="confirmPassword"
                v-model="form.confirmPassword"
                type="password"
                class="form-input"
                required
                :disabled="loading"
                placeholder="הזן סיסמה שוב"
              />
              <div v-if="passwordMismatch" class="error">
                הסיסמאות אינן תואמות
              </div>
            </div>
          </div>

          <div class="form-section">
            <div class="form-group checkbox-group">
              <label class="checkbox-label">
                <input
                  type="checkbox"
                  v-model="form.agreeToTerms"
                  required
                  :disabled="loading"
                />
                <span class="checkmark"></span>
                אני מסכים ל<a href="#" class="terms-link">תנאי השימוש</a> ו<a href="#" class="terms-link">מדיניות הפרטיות</a>
              </label>
            </div>
          </div>

          <div v-if="error" class="error">
            {{ error }}
          </div>

          <button 
            type="submit" 
            class="btn btn-success register-btn"
            :disabled="loading || !isFormValid"
          >
            <span v-if="loading">יוצר חשבון...</span>
            <span v-else>צור חשבון מנהל</span>
          </button>
        </form>

        <div class="setup-footer">
          <p>כבר יש לך חשבון?</p>
          <router-link to="/login" class="login-link">
            התחבר למערכת
          </router-link>
        </div>
      </div>

      <div class="benefits-card card">
        <h3>מה תקבל במערכת?</h3>
        <div class="benefits-list">
          <div class="benefit-item">
            <div class="benefit-icon">👥</div>
            <div class="benefit-content">
              <h4>ניהול עובדים מתקדם</h4>
              <p>הוספה, עריכה ומחיקה של עובדים עם כל הפרטים הנדרשים</p>
            </div>
          </div>
          
          <div class="benefit-item">
            <div class="benefit-icon">🔒</div>
            <div class="benefit-content">
              <h4>אבטחת מידע מלאה</h4>
              <p>הפרדה מושלמת בין חברות ואבטחת נתונים ברמה הגבוהה ביותר</p>
            </div>
          </div>
          
          <div class="benefit-item">
            <div class="benefit-icon">📊</div>
            <div class="benefit-content">
              <h4>דוחות וייצוא</h4>
              <p>יצירת דוחות מותאמים וייצוא נתונים לקבצי Excel</p>
            </div>
          </div>
          
          <div class="benefit-item">
            <div class="benefit-icon">🌐</div>
            <div class="benefit-content">
              <h4>ממשק בעברית</h4>
              <p>תמיכה מלאה בעברית עם התאמה לשוק הישראלי</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore.js'

export default {
  name: 'AdminSetupPage',
  setup() {
    const router = useRouter()
    const authStore = useAuthStore()
    
    const form = ref({
      companyNumber: '',
      ownerName: '',
      email: '',
      password: '',
      confirmPassword: '',
      agreeToTerms: false
    })
    
    const loading = computed(() => authStore.loading)
    const error = computed(() => authStore.error)
    
    const passwordMismatch = computed(() => {
      return form.value.password && form.value.confirmPassword && 
             form.value.password !== form.value.confirmPassword
    })
    
    const isFormValid = computed(() => {
      return form.value.companyNumber.length === 9 &&
             form.value.ownerName.trim() &&
             form.value.email &&
             form.value.password.length >= 6 &&
             form.value.password === form.value.confirmPassword &&
             form.value.agreeToTerms
    })
    
    const handleRegister = async () => {
      if (!isFormValid.value) return
      
      const success = await authStore.registerAdmin({
        companyNumber: form.value.companyNumber,
        ownerName: form.value.ownerName,
        email: form.value.email,
        password: form.value.password
      })
      
      if (success) {
        router.push('/')
      }
    }
    
    return {
      form,
      loading,
      error,
      passwordMismatch,
      isFormValid,
      handleRegister
    }
  }
}
</script>

<style scoped>
.setup-page {
  min-height: calc(100vh - 200px);
  padding: 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.setup-container {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.setup-card {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

.setup-header {
  text-align: center;
  margin-bottom: 2rem;
}

.setup-header h1 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.setup-header p {
  color: #7f8c8d;
}

.form-section {
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid #ecf0f1;
}

.form-section:last-of-type {
  border-bottom: none;
}

.form-section h3 {
  color: #2c3e50;
  margin-bottom: 1rem;
  font-size: 1.2rem;
}

.form-help {
  display: block;
  color: #7f8c8d;
  font-size: 0.875rem;
  margin-top: 0.25rem;
}

.checkbox-group {
  margin-bottom: 0;
}

.checkbox-label {
  display: flex;
  align-items: flex-start;
  cursor: pointer;
  font-size: 0.9rem;
  line-height: 1.4;
}

.checkbox-label input[type="checkbox"] {
  margin-left: 0.75rem;
  margin-top: 0.1rem;
}

.terms-link {
  color: #3498db;
  text-decoration: none;
}

.terms-link:hover {
  text-decoration: underline;
}

.register-btn {
  width: 100%;
  background: linear-gradient(135deg, #27ae60, #229954);
  border: none;
  padding: 1rem;
  font-size: 1.1rem;
  border-radius: 6px;
  transition: transform 0.2s, box-shadow 0.2s;
}

.register-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(39, 174, 96, 0.3);
}

.register-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.setup-footer {
  text-align: center;
  border-top: 1px solid #ecf0f1;
  padding-top: 1.5rem;
  margin-top: 2rem;
}

.login-link {
  color: #3498db;
  text-decoration: none;
  font-weight: 600;
}

.login-link:hover {
  text-decoration: underline;
}

.benefits-card {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  height: fit-content;
}

.benefits-card h3 {
  color: #2c3e50;
  margin-bottom: 1.5rem;
  text-align: center;
}

.benefit-item {
  display: flex;
  align-items: flex-start;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #ecf0f1;
}

.benefit-item:last-child {
  border-bottom: none;
  margin-bottom: 0;
}

.benefit-icon {
  font-size: 2rem;
  margin-left: 1rem;
  flex-shrink: 0;
}

.benefit-content h4 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
  font-size: 1rem;
}

.benefit-content p {
  color: #7f8c8d;
  font-size: 0.9rem;
  line-height: 1.4;
  margin: 0;
}

@media (max-width: 968px) {
  .setup-container {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .setup-page {
    padding: 1rem;
  }
}
</style>