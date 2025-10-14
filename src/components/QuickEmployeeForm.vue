<template>
  <div class="quick-employee-form">
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label class="form-label" for="quickNationalId">תעודת זהות *</label>
        <input
          id="quickNationalId"
          v-model="form.nationalId"
          type="text"
          class="form-input"
          required
          :disabled="loading"
          placeholder="123456789"
          pattern="[0-9]{9}"
          maxlength="9"
        />
      </div>

      <div class="form-row">
        <div class="form-group">
          <label class="form-label" for="quickFirstName">שם פרטי *</label>
          <input
            id="quickFirstName"
            v-model="form.firstName"
            type="text"
            class="form-input"
            required
            :disabled="loading"
            placeholder="ישראל"
          />
        </div>

        <div class="form-group">
          <label class="form-label" for="quickLastName">שם משפחה *</label>
          <input
            id="quickLastName"
            v-model="form.lastName"
            type="text"
            class="form-input"
            required
            :disabled="loading"
            placeholder="ישראלי"
          />
        </div>
      </div>

      <div class="form-group">
        <label class="form-label" for="quickEmail">אימייל *</label>
        <input
          id="quickEmail"
          v-model="form.email"
          type="email"
          class="form-input"
          required
          :disabled="loading"
          placeholder="israel@company.co.il"
        />
      </div>

      <div class="form-group">
        <label class="form-label" for="quickPhone">טלפון *</label>
        <input
          id="quickPhone"
          v-model="form.phone"
          type="tel"
          class="form-input"
          required
          :disabled="loading"
          placeholder="050-1234567"
        />
      </div>

      <div v-if="error" class="error">
        {{ error }}
      </div>

      <div class="form-actions">
        <button 
          type="submit" 
          class="btn btn-success"
          :disabled="loading || !isFormValid"
        >
          <span v-if="loading">שומר...</span>
          <span v-else">הוסף עובד</span>
        </button>
        
        <button 
          type="button" 
          @click="$emit('close')" 
          class="btn"
          :disabled="loading"
        >
          ביטול
        </button>
      </div>
    </form>
  </div>
</template>

<script>
import { ref, computed } from 'vue'
import { useAuthStore } from '../stores/authStore.js'
import { EmployeeService } from '../services/employeeService.js'

export default {
  name: 'QuickEmployeeForm',
  emits: ['close', 'success'],
  setup(props, { emit }) {
    const authStore = useAuthStore()
    
    const form = ref({
      nationalId: '',
      firstName: '',
      lastName: '',
      email: '',
      phone: ''
    })
    
    const loading = ref(false)
    const error = ref(null)
    
    const organization = computed(() => authStore.organization)
    
    const isFormValid = computed(() => {
      return form.value.nationalId.length === 9 &&
             form.value.firstName.trim() &&
             form.value.lastName.trim() &&
             form.value.email &&
             form.value.phone.trim()
    })
    
    const handleSubmit = async () => {
      if (!isFormValid.value || !organization.value) return
      
      loading.value = true
      error.value = null
      
      try {
        const employeeData = {
          nationalId: form.value.nationalId,
          firstName: form.value.firstName.trim(),
          lastName: form.value.lastName.trim(),
          email: form.value.email.trim(),
          phone: form.value.phone.trim()
        }
        
        await EmployeeService.createEmployee(organization.value.id, employeeData)
        emit('success')
      } catch (err) {
        error.value = err.message
        console.error('Error creating employee:', err)
      } finally {
        loading.value = false
      }
    }
    
    return {
      form,
      loading,
      error,
      isFormValid,
      handleSubmit
    }
  }
}
</script>

<style scoped>
.quick-employee-form {
  padding: 1rem 0;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.form-group {
  margin-bottom: 1rem;
}

.form-label {
  display: block;
  margin-bottom: 0.25rem;
  font-weight: 500;
  color: #2c3e50;
}

.form-input {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 0.9rem;
}

.form-input:focus {
  outline: none;
  border-color: #3498db;
  box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
}

.error {
  color: #e74c3c;
  font-size: 0.875rem;
  margin-bottom: 1rem;
  padding: 0.5rem;
  background-color: #fee;
  border: 1px solid #fdd;
  border-radius: 4px;
}

.form-actions {
  display: flex;
  gap: 0.5rem;
  justify-content: flex-end;
  margin-top: 1rem;
}

.btn {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-success {
  background-color: #27ae60;
  color: white;
}

.btn-success:hover:not(:disabled) {
  background-color: #229954;
}

@media (max-width: 480px) {
  .form-row {
    grid-template-columns: 1fr;
    gap: 0;
  }
}
</style>