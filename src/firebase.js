import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyCKRm0fCB5DGqf-8gos_FmEOMKq7oxEguo",
  authDomain: "onbord-employees.firebaseapp.com",
  projectId: "onbord-employees",
  storageBucket: "onbord-employees.firebasestorage.app",
  messagingSenderId: "1014847938439",
  appId: "1:1014847938439:web:9eba83dd6e9fde614b3d22",
  measurementId: "G-V9EK9GJR1B"
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app)

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app)

export default app
