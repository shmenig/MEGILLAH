# שינון מסכת מגילה בע"פ

אפליקציית ווב ואנדרואיד אופליין (PWA + APK) לשינון משניות מסכת מגילה בעל פה (4 פרקים, 33 משניות מנוקדות, מחולקות לחלקים ועם רמזי נושא לכל משנה ולכל חלק).

## מבנה הפרויקט

```
index.html                  שלד הדף
manifest.json               הגדרות PWA (כולל תמיכה ב־iOS Safari)
sw.js                       Service Worker לעבודה אופליין
assets/
  css/style.css             עיצוב ומצבי יום/לילה
  js/config.js              מפתחות localStorage, מרווחי חזרה וברירות מחדל
  js/i18n/he.js             כל טקסטי הממשק בעברית
  js/data/mishnayot.js      תוכן 33 המשניות (מנוקדות, חלקים ורמזי נושא)
  js/app.js                 לוגיקת הלימוד, החזרות המרווחות והמבחן
  icons/                    אייקוני האפליקציה
android/                    פרויקט אנדרואיד אופליין (ללא הרשאת אינטרנט)
.github/workflows/          בניית APK חתום ב־GitHub Actions
```

## הרצה מקומית

פתיחת `index.html` בדפדפן, או הרצת שרת סטטי לבדיקת ה־Service Worker:

```
python -m http.server 8000
```

## Android APK & Google Play (AAB)

כל דחיפה לענף `main` בונה אוטומטית ב־GitHub Actions:
- `masechet-megillah-offline.apk` — גרסת אנדרואיד 100% אופליין חתומה (ללא הרשאת `INTERNET`, עם שדרוג ישיר וגשר גיבוי/שחזור קבצים).
- `masechet-megillah-playstore.aab` — חבילת Android App Bundle (`targetSdk 35`) מוכנה להעלאה ל־Google Play Console.

שני הקבצים מתפרסמים תחת Release בשם `latest-apk`.

