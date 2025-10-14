# OnBord - מערכת ניהול עובדים

מערכת ניהול עובדים מבוססת Firebase עם תמיכה מלאה בעברית.

## 🚀 התחלה מהירה

**רוצה להקים את המערכת תוך 15 דקות בלי להוריד כלום למחשב?**

👉 **[עקוב אחר המדריך האונליין ← לחץ כאן!](ONLINE_SETUP.md)**

📱 **הכל באוויר:** עריכת קוד ישירות ב-GitHub + פריסה אוטומטית לאינטרנט

## תכונות
- 🏢 ניהול ארגונים לפי מספר חברה/ח.פ
- 👤 מערכת משתמשים ארגונית (מנהל מערכת)
- 📋 ניהול עובדים מלא (CRUD)
- 🔐 אבטחת נתונים עם Firebase Security Rules
- 🌐 תמיכה מלאה בעברית (RTL)

## מבנה נתונים

### ארגון (Organization)
- מספר חברה/ח.פ (מפתח ראשי)
- שם בעל העסק
- מייל מנהל
- סטטוס

### עובד (Employee)
- תעודת זהות (מפתח ראשי)
- שם פרטי
- שם משפחה
- מייל
- טלפון

### מנהל מערכת (Admin)
- מקושר לארגון
- הרשאות מלאות למערכת

## הגדרת הפרויקט

### שלב 1: יצירת פרויקט Firebase
1. כנס ל- [Firebase Console](https://console.firebase.google.com)
2. צור פרויקט חדש
3. הפעל Authentication ו-Firestore
4. העתק את נתוני ההתחברות ל-`src/firebase.js`

### שלב 2: הגדרת GitHub Secrets
בעמוד ההגדרות של הrepository ב-GitHub:

```bash
# מפתח Firebase Service Account (JSON)
FIREBASE_SERVICE_ACCOUNT

# מזהה הפרויקט
FIREBASE_PROJECT_ID
```

### שלב 3: התקנה והרצה
```bash
npm install
npm run dev
```

### שלב 4: פריסה
```bash
# פריסה ידנית
npm run deploy

# פריסה אוטומטית
git push origin main
```

## מדריך חיבור Firebase

### יצירת Service Account Key:
1. כנס ל-[Google Cloud Console](https://console.cloud.google.com)
2. בחר את הפרויקט שלך
3. עבור ל- IAM & Admin > Service Accounts
4. צור Service Account חדש או בחר קיים
5. הוסף מפתח חדש (JSON)
6. שמור את הקובץ והעתק את התוכן ל-GitHub Secrets

### קונפיגורציית Firebase:
```javascript
// src/firebase.js
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
}
```

## ביטחון
המערכת כוללת Firebase Security Rules מתקדמות:
- הפרדה מלאה בין ארגונים
- גישה למנהלי מערכת בלבד
- עובדים יכולים לראות רק את הנתונים שלהם

## פיתוח
המערכת בנויה עם:
- Vue.js 3 + Vite
- Firebase (Auth + Firestore)
- CSS רספונסיבי עם תמיכה ב-RTL