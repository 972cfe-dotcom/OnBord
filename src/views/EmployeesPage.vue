<template>
  <div class="employees-page">
    <div class="page-header">
      <h1>ניהול עובדים</h1>
      <button @click="showAddModal = true" class="btn btn-success">
        ➕ הוסף עובד חדש
      </button>
    </div>

    <div class="search-section card">
      <div class="search-controls">
        <div class="search-input-group">
          <input
            v-model="searchTerm"
            type="text"
            class="form-input search-input"
            placeholder="חיפוש לפי שם, תעודת זהות או אימייל..."
          />
        </div>
        <div class="filter-group">
          <select v-model="sortBy" class="form-input">
            <option value="firstName">מיון לפי שם פרטי</option>
            <option value="lastName">מיון לפי שם משפחה</option>
            <option value="nationalId">מיון לפי תעודת זהות</option>
            <option value="email">מיון לפי אימייל</option>
          </select>
        </div>
      </div>
    </div>

    <div v-if="loading" class="loading">
      טוען עובדים...
    </div>

    <div v-else-if="error" class="error card">
      {{ error }}
    </div>

    <div v-else-if="filteredEmployees.length === 0" class="empty-state card">
      <div class="empty-icon">👥</div>
      <h3>אין עובדים במערכת</h3>
      <p>התחל בהוספת העובד הראשון שלך</p>
      <button @click="showAddModal = true" class="btn btn-success">
        הוסף עובד ראשון
      </button>
    </div>

    <div v-else class="employees-table-container">
      <table class="table employees-table">
        <thead>
          <tr>
            <th>תעודת זהות</th>
            <th>שם פרטי</th>
            <th>שם משפחה</th>
            <th>אימייל</th>
            <th>טלפון</th>
            <th>פעולות</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="employee in filteredEmployees" :key="employee.id">
            <td>{{ employee.nationalId }}</td>
            <td>{{ employee.firstName }}</td>
            <td>{{ employee.lastName }}</td>
            <td>{{ employee.email }}</td>
            <td>{{ employee.phone }}</td>
            <td>
              <div class="actions">
                <button 
                  @click="editEmployee(employee)" 
                  class="btn-icon btn-edit"
                  title="עריכה"
                >
                  ✏️
                </button>
                <button 
                  @click="deleteEmployee(employee)" 
                  class="btn-icon btn-delete"
                  title="מחיקה"
                >
                  🗑️
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal for add/edit employee -->
    <div v-if="showAddModal || showEditModal" class="modal-overlay" @click="closeModals">
      <div class="modal" @click.stop>
        <div class="modal-header">
          <h2>{{ showEditModal ? 'עריכת עובד' : 'הוספת עובד חדש' }}</h2>
          <button @click="closeModals" class="close-btn">&times;</button>
        </div>
        <EmployeeForm 
          :employee="selectedEmployee" 
          @close="closeModals" 
          @success="onEmployeeChange"
        />
      </div>
    </div>

    <!-- Delete confirmation modal -->
    <div v-if="showDeleteModal" class="modal-overlay" @click="closeModals">
      <div class="modal delete-modal" @click.stop>
        <h3>אישור מחיקה</h3>
        <p>האם אתה בטוח שברצונך למחוק את העובד <strong>{{ employeeToDelete?.firstName }} {{ employeeToDelete?.lastName }}</strong>?</p>
        <p class="warning-text">פעולה זו אינה ניתנת לביטול!</p>
        <div class="modal-actions">
          <button @click="confirmDelete" class="btn btn-danger" :disabled="deleteLoading">
            {{ deleteLoading ? 'מוחק...' : 'כן, מחק' }}
          </button>
          <button @click="closeModals" class="btn" :disabled="deleteLoading">
            ביטול
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '../stores/authStore.js'
import { EmployeeService } from '../services/employeeService.js'
import EmployeeForm from '../components/EmployeeForm.vue'

export default {
  name: 'EmployeesPage',
  components: {
    EmployeeForm
  },
  setup() {
    const authStore = useAuthStore()
    
    const employees = ref([])
    const loading = ref(false)
    const error = ref(null)
    const searchTerm = ref('')
    const sortBy = ref('firstName')
    
    const showAddModal = ref(false)
    const showEditModal = ref(false)
    const showDeleteModal = ref(false)
    const selectedEmployee = ref(null)
    const employeeToDelete = ref(null)
    const deleteLoading = ref(false)
    
    const organization = computed(() => authStore.organization)
    
    const filteredEmployees = computed(() => {
      let filtered = employees.value
      
      // Filter by search term
      if (searchTerm.value) {
        const term = searchTerm.value.toLowerCase()
        filtered = filtered.filter(emp => 
          emp.firstName.toLowerCase().includes(term) ||
          emp.lastName.toLowerCase().includes(term) ||
          emp.nationalId.includes(term) ||
          emp.email.toLowerCase().includes(term) ||
          emp.phone.includes(term)
        )
      }
      
      // Sort
      filtered.sort((a, b) => {
        const aVal = a[sortBy.value] || ''
        const bVal = b[sortBy.value] || ''
        return aVal.localeCompare(bVal, 'he')
      })
      
      return filtered
    })
    
    const loadEmployees = async () => {
      if (!organization.value) return
      
      loading.value = true
      error.value = null
      
      try {
        employees.value = await EmployeeService.getEmployees(organization.value.id)
      } catch (err) {
        error.value = 'שגיאה בטעינת העובדים: ' + err.message
        console.error('Error loading employees:', err)
      } finally {
        loading.value = false
      }
    }
    
    const editEmployee = (employee) => {
      selectedEmployee.value = { ...employee }
      showEditModal.value = true
    }
    
    const deleteEmployee = (employee) => {
      employeeToDelete.value = employee
      showDeleteModal.value = true
    }
    
    const confirmDelete = async () => {
      if (!employeeToDelete.value || !organization.value) return
      
      deleteLoading.value = true
      
      try {
        await EmployeeService.deleteEmployee(
          organization.value.id, 
          employeeToDelete.value.id
        )
        
        // Remove from local array
        const index = employees.value.findIndex(emp => emp.id === employeeToDelete.value.id)
        if (index > -1) {
          employees.value.splice(index, 1)
        }
        
        closeModals()
      } catch (err) {
        error.value = 'שגיאה במחיקת העובד: ' + err.message
        console.error('Error deleting employee:', err)
      } finally {
        deleteLoading.value = false
      }
    }
    
    const closeModals = () => {
      showAddModal.value = false
      showEditModal.value = false
      showDeleteModal.value = false
      selectedEmployee.value = null
      employeeToDelete.value = null
    }
    
    const onEmployeeChange = () => {
      closeModals()
      loadEmployees() // Reload the list
    }
    
    onMounted(() => {
      loadEmployees()
    })
    
    return {
      employees,
      loading,
      error,
      searchTerm,
      sortBy,
      filteredEmployees,
      showAddModal,
      showEditModal,
      showDeleteModal,
      selectedEmployee,
      employeeToDelete,
      deleteLoading,
      editEmployee,
      deleteEmployee,
      confirmDelete,
      closeModals,
      onEmployeeChange
    }
  }
}
</script>

<style scoped>
.employees-page {
  max-width: 1400px;
  margin: 0 auto;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.page-header h1 {
  color: #2c3e50;
  margin: 0;
}

.search-section {
  margin-bottom: 2rem;
}

.search-controls {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 1rem;
  align-items: center;
}

.search-input {
  font-size: 1rem;
}

.employees-table-container {
  overflow-x: auto;
}

.employees-table {
  min-width: 800px;
}

.employees-table th {
  background-color: #f8f9fa;
  font-weight: 600;
  white-space: nowrap;
}

.employees-table td {
  white-space: nowrap;
}

.actions {
  display: flex;
  gap: 0.5rem;
  justify-content: center;
}

.btn-icon {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 4px;
  font-size: 1.2rem;
  transition: background-color 0.2s;
}

.btn-edit:hover {
  background-color: #e3f2fd;
}

.btn-delete:hover {
  background-color: #ffebee;
}

.empty-state {
  text-align: center;
  padding: 3rem;
  color: #7f8c8d;
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.empty-state h3 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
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
  max-width: 600px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 2rem 2rem 0;
  margin-bottom: 1rem;
}

.modal-header h2 {
  margin: 0;
  color: #2c3e50;
}

.close-btn {
  background: none;
  border: none;
  font-size: 2rem;
  cursor: pointer;
  color: #7f8c8d;
  line-height: 1;
  padding: 0;
}

.close-btn:hover {
  color: #2c3e50;
}

.delete-modal {
  text-align: center;
  padding: 2rem;
}

.delete-modal h3 {
  color: #e74c3c;
  margin-bottom: 1rem;
}

.warning-text {
  color: #e74c3c;
  font-weight: 600;
  margin: 1rem 0;
}

.modal-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 2rem;
}

@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
    align-items: stretch;
    gap: 1rem;
  }
  
  .search-controls {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .employees-table {
    font-size: 0.9rem;
  }
  
  .modal {
    margin: 1rem;
    width: auto;
  }
}
</style>