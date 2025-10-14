import { 
  collection, 
  doc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  getDocs, 
  getDoc, 
  query, 
  where, 
  orderBy 
} from 'firebase/firestore'
import { db } from '../firebase.js'

export class EmployeeService {
  
  // יצירת עובד חדש
  static async createEmployee(organizationId, employeeData) {
    try {
      const employeesRef = collection(db, 'organizations', organizationId, 'employees')
      
      // בדיקה שתעודת הזהות לא קיימת כבר
      const existingEmployee = await this.getEmployeeByNationalId(organizationId, employeeData.nationalId)
      if (existingEmployee) {
        throw new Error('עובד עם תעודת זהות זו כבר קיים במערכת')
      }
      
      const newEmployee = {
        ...employeeData,
        createdAt: new Date(),
        updatedAt: new Date(),
        organizationId
      }
      
      const docRef = await addDoc(employeesRef, newEmployee)
      return { id: docRef.id, ...newEmployee }
    } catch (error) {
      console.error('שגיאה ביצירת עובד:', error)
      throw error
    }
  }

  // קבלת כל העובדים של ארגון
  static async getEmployees(organizationId) {
    try {
      const employeesRef = collection(db, 'organizations', organizationId, 'employees')
      const q = query(employeesRef, orderBy('firstName', 'asc'))
      const querySnapshot = await getDocs(q)
      
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
    } catch (error) {
      console.error('שגיאה בטעינת העובדים:', error)
      throw error
    }
  }

  // קבלת עובד לפי תעודת זהות
  static async getEmployeeByNationalId(organizationId, nationalId) {
    try {
      const employeesRef = collection(db, 'organizations', organizationId, 'employees')
      const q = query(employeesRef, where('nationalId', '==', nationalId))
      const querySnapshot = await getDocs(q)
      
      if (querySnapshot.empty) {
        return null
      }
      
      const doc = querySnapshot.docs[0]
      return { id: doc.id, ...doc.data() }
    } catch (error) {
      console.error('שגיאה בחיפוש עובד:', error)
      throw error
    }
  }

  // עדכון עובד
  static async updateEmployee(organizationId, employeeId, employeeData) {
    try {
      const employeeRef = doc(db, 'organizations', organizationId, 'employees', employeeId)
      
      const updatedData = {
        ...employeeData,
        updatedAt: new Date()
      }
      
      await updateDoc(employeeRef, updatedData)
      return { id: employeeId, ...updatedData }
    } catch (error) {
      console.error('שגיאה בעדכון עובד:', error)
      throw error
    }
  }

  // מחיקת עובד
  static async deleteEmployee(organizationId, employeeId) {
    try {
      const employeeRef = doc(db, 'organizations', organizationId, 'employees', employeeId)
      await deleteDoc(employeeRef)
      return true
    } catch (error) {
      console.error('שגיאה במחיקת עובד:', error)
      throw error
    }
  }

  // קבלת עובד לפי ID
  static async getEmployee(organizationId, employeeId) {
    try {
      const employeeRef = doc(db, 'organizations', organizationId, 'employees', employeeId)
      const docSnap = await getDoc(employeeRef)
      
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() }
      } else {
        return null
      }
    } catch (error) {
      console.error('שגיאה בטעינת עובד:', error)
      throw error
    }
  }
}