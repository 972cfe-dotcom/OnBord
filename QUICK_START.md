# 🚀 מדריך התחלה מהיר - OnBord

## מה יש לך כרגע?
✅ **המערכת מוכנה ב-GitHub** - https://github.com/972cfe-dotcom/OnBord  
✅ **קוד מלא עם תמיכה בעברית**  
✅ **מערכת אבטחה מתקדמת**  
✅ **ממשק ניהול עובדים מלא**  

---

## שלב 1: יצירת פרויקט Firebase (5 דקות)

### 1.1 פתח Firebase Console
👉 **כנס ל:** https://console.firebase.google.com

### 1.2 צור פרויקט חדש
- לחץ **"Add project"**
- שם הפרויקט: `onbord-employees` (או שם אחר לבחירתך)
- Google Analytics: **לא חובה** (אפשר לדלג)
- לחץ **"Create project"**

### 1.3 אפשר Authentication
1. בתפריט השמאלי → **"Authentication"**
2. לחץ **"Get started"**
3. בטאב **"Sign-in method"** → אפשר **"Email/Password"**
4. ✅ **שמור**

### 1.4 אפשר Firestore
1. בתפריט השמאלי → **"Firestore Database"**
2. לחץ **"Create database"**
3. **Start in test mode** (נשנה אחר כך)
4. בחר מיקום: **europe-west1**
5. לחץ **"Enable"**

---

## שלב 2: קבלת נתוני חיבור (2 דקות)

### 2.1 הוסף Web App
1. בעמוד הראשי של הפרויקט
2. לחץ על האייקון **"</>"** (Web)
3. שם האפליקציה: **"OnBord Web"**
4. **אל תסמן** Firebase Hosting כרגע
5. לחץ **"Register app"**

### 2.2 העתק נתוני חיבור
**🚨 חשוב - שמור את הנתונים האלו:**
```javascript
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};
```

---

## שלב 3: עדכון הקוד שלך (1 דקה)

### 3.1 שכפל את הפרויקט
```bash
git clone https://github.com/972cfe-dotcom/OnBord.git
cd OnBord
```

### 3.2 עדכן נתוני Firebase
פתח את הקובץ `src/firebase.js` והחלף את הנתונים:

**לפני:**
```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  // ...
}
```

**אחרי (עם הנתונים שלך):**
```javascript
const firebaseConfig = {
  apiKey: "AIzaSy...", // הנתונים שלך כאן
  authDomain: "your-project.firebaseapp.com",
  // ...
}
```

---

## שלב 4: הרצה מקומית (2 דקות)

```bash
# התקנת תלויות
npm install

# הרצה מקומית
npm run dev
```

**🎉 הצלחנו!** האתר פועל ב: http://localhost:3000

---

## שלב 5: בדיקה ראשונית (3 דקות)

### 5.1 יצירת מנהל ראשון
1. פתח את האתר
2. לחץ **"הרשמה כמנהל מערכת"**
3. מלא פרטים:
   - **מספר חברה:** 123456789
   - **שם בעל העסק:** הניסוי שלי
   - **אימייל:** test@example.com
   - **סיסמה:** 123456

### 5.2 הוסף עובד ראשון
1. אחרי הרשמה → לחץ **"ניהול עובדים"**
2. לחץ **"הוסף עובד חדש"**
3. מלא פרטים לבדיקה

**✅ אם זה עובד - הכל מוכן!**

---

## שלב 6: אבטחת הנתונים (2 דקות)

### 6.1 עדכן Firestore Rules
1. חזור ל-Firebase Console
2. **Firestore Database** → **Rules**
3. החלף את הקוד בזה:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /organizations/{orgId} {
      allow read, write: if request.auth != null && 
        request.auth.token.admin == true &&
        request.auth.token.organizationId == orgId;
    }
    
    match /organizations/{orgId}/employees/{employeeId} {
      allow read, write: if request.auth != null && 
        request.auth.token.admin == true &&
        request.auth.token.organizationId == orgId;
    }
    
    match /admins/{adminId} {
      allow read, write: if request.auth != null && 
        request.auth.uid == adminId;
    }
  }
}
```

4. לחץ **"Publish"**

---

## שלב 7: פריסה לאינטרנט (5 דקות)

### 7.1 התקן Firebase CLI
```bash
npm install -g firebase-tools
```

### 7.2 התחבר לFirebase
```bash
firebase login
```

### 7.3 אתחל והפרס
```bash
firebase init hosting
# בחר:
# - Use existing project → הפרויקט שלך
# - Public directory: dist
# - Single-page app: Yes
# - Overwrite index.html: No

# בנה והפרס
npm run build
firebase deploy
```

**🌐 האתר שלך זמין באינטרנט!**

---

## 🎯 מה עכשיו?

### המערכת כוללת:
- ✅ **הרשמה ובטיחות מלאה** - כל חברה מופרדת
- ✅ **ניהול עובדים מתקדם** - תעודת זהות, פרטים אישיים
- ✅ **חיפוש וסינון** - מצא עובדים במהירות
- ✅ **ממשק בעברית** - נוח למשתמשים ישראליים
- ✅ **בטיחות מלאה** - כל נתון מוגן

### פיתוחים נוספים שאפשר להוסיף:
- 📊 **דוחות** - ייצוא לExcel
- 💰 **נתוני שכר** - ניהול משכורות
- 📅 **נוכחות** - מעקב שעות עבודה
- 📱 **אפליקציה ניידת** - גישה מכל מקום

---

## ❓ נתקלת בבעיה?

### בעיות נפוצות:
1. **שגיאת חיבור** → בדוק שהנתונים ב`firebase.js` נכונים
2. **לא מצליח להרשם** → בדוק שAuthentication מופעל
3. **לא רואה עובדים** → בדוק שFirestore Rules מעודכנים

### איפה לחפש עזרה:
- **קונסול הדפדפן** (F12) → בדוק שגיאות
- **Firebase Console** → Usage & Logs
- **GitHub Issues** → דווח על בעיות

---

## 🚀 המערכת שלך מוכנה!

**מזל טוב!** יש לך עכשיו מערכת ניהול עובדים מלאה, מאובטחת ומותאמת לשוק הישראלי.

**זמן סה"כ:** ~20 דקות  
**עלות:** חינם (עד השימוש הבסיסי של Firebase)  
**אבטחה:** ברמה הגבוהה ביותר  

🎉 **תהנה מהמערכת החדשה שלך!**