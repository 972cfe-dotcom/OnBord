import { 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc,
  collection,
  query,
  where,
  getDocs
} from 'firebase/firestore'
import { db } from '../firebase.js'

export class OrganizationService {
  
  // יצירת ארגון חדש
  static async createOrganization(organizationData) {
    try {
      // בדיקה שמספר החברה/ח.פ לא קיים כבר
      const existingOrg = await this.getOrganizationByCompanyNumber(organizationData.companyNumber)
      if (existingOrg) {
        throw new Error('ארגון עם מספר חברה זה כבר קיים במערכת')
      }
      
      const orgId = organizationData.companyNumber // משתמשים במספר החברה כ-ID
      const orgRef = doc(db, 'organizations', orgId)
      
      const newOrganization = {
        ...organizationData,
        createdAt: new Date(),
        updatedAt: new Date(),
        status: 'active'
      }
      
      await setDoc(orgRef, newOrganization)
      return { id: orgId, ...newOrganization }
    } catch (error) {
      console.error('שגיאה ביצירת ארגון:', error)
      throw error
    }
  }

  // קבלת ארגון לפי מספר חברה
  static async getOrganizationByCompanyNumber(companyNumber) {
    try {
      const orgRef = doc(db, 'organizations', companyNumber)
      const docSnap = await getDoc(orgRef)
      
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() }
      } else {
        return null
      }
    } catch (error) {
      console.error('שגיאה בחיפוש ארגון:', error)
      throw error
    }
  }

  // קבלת ארגון לפי ID
  static async getOrganization(organizationId) {
    try {
      const orgRef = doc(db, 'organizations', organizationId)
      const docSnap = await getDoc(orgRef)
      
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() }
      } else {
        return null
      }
    } catch (error) {
      console.error('שגיאה בטעינת ארגון:', error)
      throw error
    }
  }

  // עדכון ארגון
  static async updateOrganization(organizationId, organizationData) {
    try {
      const orgRef = doc(db, 'organizations', organizationId)
      
      const updatedData = {
        ...organizationData,
        updatedAt: new Date()
      }
      
      await updateDoc(orgRef, updatedData)
      return { id: organizationId, ...updatedData }
    } catch (error) {
      console.error('שגיאה בעדכון ארגון:', error)
      throw error
    }
  }

  // יצירת מנהל ארגון
  static async createAdmin(adminData) {
    try {
      const adminRef = doc(db, 'admins', adminData.uid)
      
      const newAdmin = {
        ...adminData,
        createdAt: new Date(),
        updatedAt: new Date(),
        role: 'admin'
      }
      
      await setDoc(adminRef, newAdmin)
      return { id: adminData.uid, ...newAdmin }
    } catch (error) {
      console.error('שגיאה ביצירת מנהל:', error)
      throw error
    }
  }

  // קבלת מנהל לפי UID
  static async getAdmin(adminId) {
    try {
      const adminRef = doc(db, 'admins', adminId)
      const docSnap = await getDoc(adminRef)
      
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() }
      } else {
        return null
      }
    } catch (error) {
      console.error('שגיאה בטעינת מנהל:', error)
      throw error
    }
  }
}