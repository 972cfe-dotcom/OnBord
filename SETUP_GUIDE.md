# 🚀 מדריך הגדרת OnBord עם Firebase

## שלב 1: יצירת פרויקט Firebase

### 1.1 כניסה ל-Firebase Console
1. כנס ל: https://console.firebase.google.com
2. לחץ על "Add project" או "הוסף פרויקט"
3. תן שם לפרויקט (למשל: "onbord-employees")
4. בחר האם לאפשר Google Analytics (אופציונלי)
5. לחץ "Create project"

### 1.2 אקטיבציה של Firebase Authentication
1. בתפריט השמאלי, לחץ על "Authentication"
2. לחץ על "Get started"
3. בלשונית "Sign-in method":
   - אפשר "Email/Password"
   - שמור את השינויים

### 1.3 אקטיבציה של Firestore Database
1. בתפריט השמאלי, לחץ על "Firestore Database"
2. לחץ על "Create database"
3. בחר "Start in test mode" (נתאים אחר כך)
4. בחר מיקום (עדיף `europe-west1` או `us-central1`)
5. לחץ "Enable"

### 1.4 הגדרת Firestore Security Rules
1. ב-Firestore Console, לחץ על "Rules"  
2. העתק והדבק את הקוד הבא:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Rules for organizations (companies)
    match /organizations/{orgId} {
      // Only authenticated admin users can read/write organization data
      allow read, write: if request.auth != null && 
        request.auth.token.admin == true &&
        request.auth.token.organizationId == orgId;
    }
    
    // Rules for employees
    match /organizations/{orgId}/employees/{employeeId} {
      // Admin users can manage employees in their organization
      allow read, write: if request.auth != null && 
        request.auth.token.admin == true &&
        request.auth.token.organizationId == orgId;
      
      // Employees can read their own data
      allow read: if request.auth != null && 
        request.auth.uid == employeeId;
    }
    
    // Rules for admin users
    match /admins/{adminId} {
      // Only the admin themselves can access their data
      allow read, write: if request.auth != null && 
        request.auth.uid == adminId;
    }
  }
}
```

3. לחץ "Publish"

### 1.5 אקטיבציה של Firebase Hosting
1. בתפריט השמאלי, לחץ על "Hosting"
2. לחץ על "Get started"
3. עקוב אחר ההוראות (נבצע אותן מחדש בהמשך)

## שלב 2: קבלת נתוני התחברות

### 2.1 קבלת Firebase Config
1. בחזרה ל-Firebase Console
2. לחץ על ⚙️ (הגדרות) ליד "Project Overview"
3. בחר "Project settings"
4. גלול למטה ל-"Your apps"
5. לחץ על "Add app" ובחר "Web" (</>) 
6. תן שם לאפליקציה (למשל: "OnBord Web")
7. לחץ "Register app"
8. **העתק את נתוני ההתחברות** - נצטרך אותם!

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

### 2.2 עדכון הקוד
1. פתח את הקובץ `src/firebase.js`
2. החלף את הנתונים הקיימים בנתונים שלך:

```javascript
// החלף את הנתונים האלו בנתונים שלך
const firebaseConfig = {
  apiKey: "YOUR_API_KEY_HERE",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com", 
  projectId: "YOUR_PROJECT_ID_HERE",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID_HERE",
  appId: "YOUR_APP_ID_HERE"
}
```

## שלב 3: הגדרת Firebase CLI והתקנה מקומית

### 3.1 התקנת Firebase CLI
```bash
npm install -g firebase-tools
```

### 3.2 התחברות לFirebase
```bash
firebase login
```

### 3.3 התקנת התלויות והרצה מקומית
```bash
# התקנת התלויות
npm install

# הרצה מקומית לבדיקה
npm run dev
```

### 3.4 אתחול Firebase בפרויקט
```bash
# אתחול Firebase
firebase init

# בחר:
# - Firestore (Database rules and indexes)
# - Hosting (Configure files for Firebase Hosting)

# עבור Firestore:
# - Rules file: firestore.rules (כבר קיים)
# - Indexes file: firestore.indexes.json (כבר קיים)

# עבור Hosting:
# - Public directory: dist
# - Single-page app: Yes
# - Automatic builds: No
```

## שלב 4: פריסה ראשונית

### 4.1 בניה ופריסה
```bash
# בניית הפרויקט
npm run build

# פריסה לFirebase
firebase deploy
```

### 4.2 בדיקת הפריסה
אחרי הפריסה תקבל URL כמו:
```
https://your-project-id.web.app
```

## שלב 5: יצירת Service Account לפריסה אוטומטית

### 5.1 יצירת Service Account
1. כנס ל: https://console.cloud.google.com
2. בחר את הפרויקט שלך
3. עבור ל: IAM & Admin > Service Accounts
4. לחץ "Create Service Account"
5. תן שם: "github-actions"
6. תן תיאור: "For GitHub Actions deployment"
7. לחץ "Create and Continue"
8. הוסף Role: "Firebase Admin SDK Administrator Service Agent"
9. לחץ "Continue" ו-"Done"

### 5.2 יצירת מפתח
1. לחץ על ה-Service Account שיצרת
2. עבור ל-"Keys"
3. לחץ "Add Key" > "Create new key"
4. בחר "JSON" ולחץ "Create"
5. **שמור את קובץ ה-JSON במקום בטוח!**

## שלב 6: הגדרת GitHub Actions (אוטומציה)

### 6.1 הגדרת Secrets ב-GitHub
1. כנס לrepository ב-GitHub
2. עבור ל: Settings > Secrets and variables > Actions
3. לחץ "New repository secret" והוסף:

```
Secret Name: FIREBASE_SERVICE_ACCOUNT
Value: [כל תוכן קובץ ה-JSON]

Secret Name: FIREBASE_PROJECT_ID  
Value: [מזהה הפרויקט שלך]
```

### 6.2 הוספת GitHub Actions Workflow
צור קובץ `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Firebase

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v4
    
    - name: Setup Node.js
      uses: actions/setup-node@v4
      with:
        node-version: '18'
        cache: 'npm'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Build project
      run: npm run build
      
    - name: Deploy to Firebase
      uses: FirebaseExtended/action-hosting-deploy@v0
      with:
        repoToken: ${{ secrets.GITHUB_TOKEN }}
        firebaseServiceAccount: ${{ secrets.FIREBASE_SERVICE_ACCOUNT }}
        projectId: ${{ secrets.FIREBASE_PROJECT_ID }}
        channelId: live
```

## 🎉 סיום ההתקנה

### בדיקה שהכל עובד:
1. כנס לאתר שלך
2. לחץ "הרשמה כמנהל"
3. הזן:
   - מספר חברה/ח.פ
   - שם בעל העסק
   - מייל מנהל
   - סיסמה
4. צור עובד ראשון ובדוק שהוא נשמר

### מה עכשיו?
- ✅ המערכת מוכנה לשימוש
- ✅ פריסה אוטומטית פועלת  
- ✅ בטיחות נתונים מובטחת
- ✅ תמיכה מלאה בעברית

### צריך עזרה?
- בדוק את הקונסול של הדפדפן לשגיאות
- בדוק את Firebase Console ב-"Usage" ו-"Logs"
- וודא שהנתונים ב-`firebase.js` נכונים

---

## 📋 רשימת בדיקות

- [ ] Firebase Console - פרויקט נוצר
- [ ] Authentication - מופעל
- [ ] Firestore - מופעל עם Rules
- [ ] Hosting - מופעל
- [ ] `src/firebase.js` - נתונים מעודכנים
- [ ] `npm install` - הושלם בהצלחה
- [ ] `npm run dev` - עובד מקומית
- [ ] `firebase deploy` - פריסה הצליחה
- [ ] GitHub Secrets - הוגדרו
- [ ] הרשמת מנהל - עובדת
- [ ] יצירת עובד - עובדת

**🚀 בהצלחה עם המערכת החדשה שלך!**