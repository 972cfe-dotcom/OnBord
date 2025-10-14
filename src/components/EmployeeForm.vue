<template>
  <div class="employee-form">
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label class="form-label" for="nationalId">תעודת זהות *</label>
        <input
          id="nationalId"
          v-model="form.nationalId"
          type="text"
          class="form-input"
          required
          :disabled="loading || isEdit"
          placeholder="123456789"
          pattern="[0-9]{9}"
          maxlength="9"
          @input="validateNationalId"
        />
        <div v-if="nationalIdError" class="error">
          {{ nationalIdError }}
        </div>
        <small class="form-help">9 ספרות בלבד</small>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label class="form-label" for="firstName">שם פרטי *</label>
          <input
            id="firstName"
            v-model="form.firstName"
            type="text"
            class="form-input"
            required
            :disabled="loading"
            placeholder="ישראל"
          />
        </div>

        <div class="form-group">
          <label class="form-label" for="lastName">שם משפחה *</label>
          <input
            id="lastName"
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
        <label class="form-label" for="email">כתובת אימייל *</label>
        <input
          id="email"
          v-model="form.email"
          type="email"
          class="form-input"
          required
          :disabled="loading"
          placeholder="israel@company.co.il"
        />
      </div>

      <div class="form-group">
        <label class="form-label" for="phone">טלפון *</label>
        <input
          id="phone"
          v-model="form.phone"
          type="tel"
          class="form-input"
          required
          :disabled="loading"
          placeholder="050-1234567"
          pattern="[0-9\-]+"
        />
        <small class="form-help">פורמט: 050-1234567</small>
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
          <span v-if="loading">{{ isEdit ? 'מעדכן...' : 'שומר...' }}</span>
          <span v-else>{{ isEdit ? 'עדכן עובד' : 'הוסף עובד' }}</span>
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
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '../stores/authStore.js'
import { EmployeeService } from '../services/employeeService.js'

export default {
  name: 'EmployeeForm',
  props: {
    employee: {
      type: Object,
      default: null
    }
  },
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
    const nationalIdError = ref(null)
    
    const organization = computed(() => authStore.organization)
    const isEdit = computed(() => !!props.employee)
    
    const isFormValid = computed(() => {
      return form.value.nationalId.length === 9 &&
             form.value.firstName.trim() &&
             form.value.lastName.trim() &&
             form.value.email &&
             form.value.phone.trim() &&
             !nationalIdError.value
    })
    
    const validateNationalId = () => {
      const id = form.value.nationalId
      
      if (id.length === 0) {
        nationalIdError.value = null
        return
      }
      
      if (id.length !== 9 || !/^\d{9}$/.test(id)) {
        nationalIdError.value = 'תעודת זהות חייבת להכיל 9 ספרות'
        return
      }
      
      // Israeli ID validation algorithm
      let sum = 0
      for (let i = 0; i < 9; i++) {
        let digit = parseInt(id[i])
        if (i % 2 === 1) {
          digit *= 2
          if (digit > 9) {
            digit = Math.floor(digit / 10) + (digit % 10)
          }
        }
        sum += digit
      }
      
      if (sum % 10 !== 0) {
        nationalIdError.value = 'תעודת זהות לא תקינה'
      } else {
        nationalIdError.value = null
      }
    }
    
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
        
        if (isEdit.value) {
          await EmployeeService.updateEmployee(
            organization.value.id,
            props.employee.id,
            employeeData
          )
        } else {
          await EmployeeService.createEmployee(
            organization.value.id,
            employeeData
          )
        }
        
        emit('success')
      } catch (err) {
        error.value = err.message
        console.error('Error saving employee:', err)
      } finally {
        loading.value = false
      }
    }
    
    // Initialize form with employee data if editing
    onMounted(() => {
      if (props.employee) {
        form.value = {
          nationalId: props.employee.nationalId || '',
          firstName: props.employee.firstName || '',
          lastName: props.employee.lastName || '',
          email: props.employee.email || '',
          phone: props.employee.phone || ''
        }
      }
    })
    
    return {
      form,
      loading,
      error,
      nationalIdError,
      isEdit,
      isFormValid,
      validateNationalId,
      handleSubmit
    }
  }
}
</script>

<style scoped>
.employee-form {
  padding: 2rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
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

.form-help {
  display: block;
  color: #7f8c8d;
  font-size: 0.875rem;
  margin-top: 0.25rem;
}

.error {
  color: #e74c3c;
  font-size: 0.875rem;
  margin-top: 0.25rem;
  padding: 0.5rem;
  background-color: #fee;
  border: 1px solid #fdd;
  border-radius: 4px;
}

.form-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid #ecf0f1;
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1rem;
  transition: all 0.2s;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-success {
  background: linear-gradient(135deg, #27ae60, #229954);
  color: white;
}

.btn-success:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(39, 174, 96, 0.3);
}

@media (max-width: 768px) {
  .employee-form {
    padding: 1rem;
  }
  
  .form-row {
    grid-template-columns: 1fr;
    gap: 0;
  }
  
  .form-actions {
    flex-direction: column-reverse;
  }
}
</style>