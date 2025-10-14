<template>
  <div class="home-page">
    <div class="welcome-card card">
      <h1>ברוכים הבאים למערכת OnBord</h1>
      <p v-if="isAuthenticated && organization">
        שלום {{ admin?.ownerName }}, מנהל {{ organization?.ownerName }}
      </p>
      <p v-else>
        מערכת ניהול עובדים מתקדמת עם תמיכה מלאה בעברית
      </p>
    </div>

    <!-- עבור משתמשים מחוברים -->
    <div v-if="isAuthenticated" class="dashboard">
      <div class="stats-grid">
        <div class="stat-card card">
          <h3>{{ employeeCount }}</h3>
          <p>עובדים במערכת</p>
        </div>
        
        <div class="stat-card card">
          <h3>{{ organization?.companyNumber }}</h3>
          <p>מספר חברה</p>
        </div>
        
        <div class="stat-card card">
          <h3>פעיל</h3>
          <p>סטטוס מערכת</p>
        </div>
      </div>

      <div class="quick-actions card">
        <h2>פעולות מהירות</h2>
        <div class="actions-grid">
          <router-link to="/employees" class="action-btn">
            📋 ניהול עובדים
          </router-link>
          
          <button @click="showAddEmployee = true" class="action-btn">
            ➕ הוספת עובד חדש
          </button>
          
          <button @click="exportData" class="action-btn">
            📤 ייצוא נתונים
          </button>
        </div>
      </div>

      <!-- טופס הוספת עובד מהיר -->
      <div v-if="showAddEmployee" class="modal-overlay" @click="closeModal">
        <div class="modal" @click.stop>
          <h2>הוספת עובד חדש</h2>
          <QuickEmployeeForm @close="closeModal" @success="onEmployeeAdded" />
        </div>
      </div>
    </div>

    <!-- עבור משתמשים לא מחוברים -->
    <div v-else class="welcome-content">
      <div class="features-grid">
        <div class="feature-card card">
          <h3>🏢 ניהול ארגוני</h3>
          <p>מערכת ניהול מותאמת לעסקים ישראליים עם תמיכה במספר חברה וח.פ</p>
        </div>
        
        <div class="feature-card card">
          <h3>👥 ניהול עובדים</h3>
          <p>הוספה, עריכה ומחיקה של עובדים עם כל הנתונים הדרושים</p>
        </div>
        
        <div class="feature-card card">
          <h3>🔒 אבטחת נתונים</h3>
          <p>אבטחה מתקדמת מבוססת Firebase עם הפרדה מלאה בין ארגונים</p>
        </div>
        
        <div class="feature-card card">
          <h3>🌐 תמיכה בעברית</h3>
          <p>ממשק משתמש מלא בעברית עם תמיכה ב-RTL</p>
        </div>
      </div>

      <div class="cta-section card">
        <h2>התחל עכשיו</h2>
        <p>הירשם כמנהל מערכת וקבל גישה מלאה למערכת ניהול העובדים</p>
        <div class="cta-buttons">
          <router-link to="/setup" class="btn btn-success">הרשמה כמנהל</router-link>
          <router-link to="/login" class="btn">התחברות</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '../stores/authStore.js'
import { EmployeeService } from '../services/employeeService.js'
import QuickEmployeeForm from '../components/QuickEmployeeForm.vue'

export default {
  name: 'HomePage',
  components: {
    QuickEmployeeForm
  },
  setup() {
    const authStore = useAuthStore()
    const showAddEmployee = ref(false)
    const employeeCount = ref(0)
    
    const isAuthenticated = computed(() => authStore.isAuthenticated)
    const admin = computed(() => authStore.admin)
    const organization = computed(() => authStore.organization)
    
    const closeModal = () => {
      showAddEmployee.value = false
    }
    
    const onEmployeeAdded = () => {
      closeModal()
      loadEmployeeCount()
    }
    
    const loadEmployeeCount = async () => {
      if (organization.value) {
        try {
          const employees = await EmployeeService.getEmployees(organization.value.id)
          employeeCount.value = employees.length
        } catch (error) {
          console.error('Error loading employee count:', error)
        }
      }
    }
    
    const exportData = () => {
      // TODO: implement export functionality
      alert('פונקציית ייצוא תתווסף בקרוב')
    }
    
    onMounted(() => {
      if (isAuthenticated.value) {
        loadEmployeeCount()
      }
    })
    
    return {
      isAuthenticated,
      admin,
      organization,
      showAddEmployee,
      employeeCount,
      closeModal,
      onEmployeeAdded,
      exportData
    }
  }
}
</script>

<style scoped>
.home-page {
  max-width: 1200px;
  margin: 0 auto;
}

.welcome-card {
  text-align: center;
  margin-bottom: 2rem;
}

.welcome-card h1 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.stat-card {
  text-align: center;
  padding: 1.5rem;
}

.stat-card h3 {
  font-size: 2rem;
  color: #3498db;
  margin-bottom: 0.5rem;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.feature-card {
  text-align: center;
}

.feature-card h3 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

.quick-actions h2 {
  margin-bottom: 1rem;
  color: #2c3e50;
}

.actions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.action-btn {
  background: linear-gradient(135deg, #3498db, #2980b9);
  color: white;
  border: none;
  padding: 1rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  text-decoration: none;
  text-align: center;
  transition: transform 0.2s, box-shadow 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.action-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(52, 152, 219, 0.3);
}

.cta-section {
  text-align: center;
  padding: 2rem;
}

.cta-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 1rem;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal {
  background: white;
  border-radius: 8px;
  padding: 2rem;
  max-width: 500px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
}

.modal h2 {
  margin-bottom: 1rem;
  color: #2c3e50;
}
</style>