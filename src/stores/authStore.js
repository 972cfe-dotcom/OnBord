import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged 
} from 'firebase/auth'
import { auth } from '../firebase.js'
import { OrganizationService } from '../services/organizationService.js'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const admin = ref(null)
  const organization = ref(null)
  const loading = ref(true)
  const error = ref(null)

  const isAuthenticated = computed(() => !!user.value)
  const isAdmin = computed(() => !!admin.value)

  // התחברות
  const login = async (email, password) => {
    try {
      error.value = null
      loading.value = true
      
      const userCredential = await signInWithEmailAndPassword(auth, email, password)
      user.value = userCredential.user
      
      // טעינת נתוני מנהל וארגון
      await loadAdminData(user.value.uid)
      
      return true
    } catch (err) {
      error.value = getErrorMessage(err.code)
      console.error('Login error:', err)
      return false
    } finally {
      loading.value = false
    }
  }

  // יצירת חשבון מנהל חדש
  const registerAdmin = async (adminData) => {
    try {
      error.value = null
      loading.value = true
      
      // יצירת משתמש ב-Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth, 
        adminData.email, 
        adminData.password
      )
      
      user.value = userCredential.user
      
      // יצירת ארגון
      const orgData = {
        companyNumber: adminData.companyNumber,
        ownerName: adminData.ownerName,
        adminEmail: adminData.email,
        createdBy: user.value.uid
      }
      
      organization.value = await OrganizationService.createOrganization(orgData)
      
      // יצירת מנהל
      const newAdminData = {
        uid: user.value.uid,
        email: adminData.email,
        organizationId: organization.value.id,
        ownerName: adminData.ownerName,
        companyNumber: adminData.companyNumber
      }
      
      admin.value = await OrganizationService.createAdmin(newAdminData)
      
      return true
    } catch (err) {
      error.value = getErrorMessage(err.code)
      console.error('Registration error:', err)
      return false
    } finally {
      loading.value = false
    }
  }

  // התנתקות
  const logout = async () => {
    try {
      await signOut(auth)
      user.value = null
      admin.value = null
      organization.value = null
    } catch (err) {
      console.error('Logout error:', err)
    }
  }

  // טעינת נתוני מנהל
  const loadAdminData = async (uid) => {
    try {
      admin.value = await OrganizationService.getAdmin(uid)
      if (admin.value) {
        organization.value = await OrganizationService.getOrganization(admin.value.organizationId)
      }
    } catch (err) {
      console.error('Error loading admin data:', err)
    }
  }

  // מעקב אחר מצב התחברות
  const initAuthListener = () => {
    onAuthStateChanged(auth, async (firebaseUser) => {
      loading.value = true
      
      if (firebaseUser) {
        user.value = firebaseUser
        await loadAdminData(firebaseUser.uid)
      } else {
        user.value = null
        admin.value = null
        organization.value = null
      }
      
      loading.value = false
    })
  }

  // תרגום הודעות שגיאה
  const getErrorMessage = (errorCode) => {
    const errorMessages = {
      'auth/user-not-found': 'משתמש לא נמצא',
      'auth/wrong-password': 'סיסמה שגויה',
      'auth/invalid-email': 'כתובת אימייל לא תקינה',
      'auth/user-disabled': 'החשבון חסום',
      'auth/email-already-in-use': 'כתובת האימייל כבר בשימוש',
      'auth/weak-password': 'הסיסמה חלשה מדי',
      'auth/network-request-failed': 'בעיה בחיבור לאינטרנט'
    }
    
    return errorMessages[errorCode] || 'אירעה שגיאה לא צפויה'
  }

  return {
    user,
    admin,
    organization,
    loading,
    error,
    isAuthenticated,
    isAdmin,
    login,
    registerAdmin,
    logout,
    initAuthListener
  }
})