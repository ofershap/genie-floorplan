<div dir="rtl" lang="he">

# Genie FloorWish

[English](README.md) · [הדגמה חיה](https://ofershap.github.io/genie-floorplan/) · [התקנה ב־Home Assistant](docs/ha-local.md) · [התקנה דרך HACS](docs/hacs-install.md) · [הגדרת טאבלט קיר](docs/wall-tablet.md)

**דשבורד אינטראקטיבי עם מפת בית בתלת ממד עבור Home Assistant.** לחצו על מנורה וראו את החדר מתבהר. גררו תריס ל־38% וראו את היעד בזמן שהוא בתנועה. עברו בין הקומות באותו מסך, בטלפון או בטאבלט קיר.

מתחילים מתוכנית קומה ומתמונות של החדרים. אפשר להיעזר בסוכן AI ליצירת ההדמיה. את הכפתורים ממקמים בעורך החזותי. הדשבורד פועל מקומית ותומך בעברית ובאנגלית.

[![Build your home with AI](https://img.shields.io/badge/Build%20your%20home%20with%20AI-Setup%20guide-137C73?style=for-the-badge)](AI-SETUP.md)

[![הקטלוג הרשמי של HACS](https://img.shields.io/badge/HACS-Default-41BDF5.svg)](docs/hacs-install.md) [![תמיכה ב־Home Assistant 2026.12.2 ומעלה](https://img.shields.io/badge/Home%20Assistant-2026.12.2%2B-41BDF5)](https://www.home-assistant.io/) [![רישיון MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![בדיקת HACS](https://github.com/ofershap/genie-floorplan/actions/workflows/hacs.yml/badge.svg?branch=main)](https://github.com/ofershap/genie-floorplan/actions/workflows/hacs.yml) [![בדיקת Hassfest](https://github.com/ofershap/genie-floorplan/actions/workflows/hassfest.yml/badge.svg?branch=main)](https://github.com/ofershap/genie-floorplan/actions/workflows/hassfest.yml)

![מפת בית דמיונית עם חדרים מרוהטים ותאורה לפי אזורי החדרים](docs/screens/release-hero.png)

## מתחילים בשלושה צעדים

1. **מנסים.** פתחו את [הדמו החי](https://ofershap.github.io/genie-floorplan/) כדי להתנסות במפה הדמיונית בלי להתקין דבר.
2. **מתקינים.** חפשו ב־HACS את **Genie FloorWish** והורידו את האינטגרציה, או [התקינו ידנית](docs/ha-local.md). נדרשת גרסת Home Assistant 2026.12.2 ומעלה. הוסיפו את `genie_floorplan:` ל־`configuration.yaml` אם השורה עדיין לא קיימת, בדקו את תקינות ההגדרות והפעילו מחדש את Home Assistant.
3. **מוסיפים את הכרטיסים.** רשמו את `/genie-floorplan/card.js` כ־JavaScript Module במשאבי הדשבורד (Dashboard Resources), ואז [הוסיפו את כרטיסי התצוגה והעריכה](docs/ha-local.md#visual-editor) עם אותו מזהה `home`. התחילו בדוגמה הדמיונית.

## מדריך וידאו: עורכים קומה ראשונה

מדריך קצר בעברית, ממפה ריקה ועד לתצוגה עובדת.

https://github.com/user-attachments/assets/2d4558e5-93b9-4ffe-8424-ebb949a220ff

**בדיקה וניקוי סמנים בעורך:** הדמיה לא שולחת פקודות. בדיקה חיה כבויה כברירת מחדל ויכולה להפעיל מכשירים משויכים דרך Home Assistant. יוצאים בכפתור הכתום או ב־Escape. בעריכה, סימן האזהרה והמסנן עוזרים למצוא סמנים לא משויכים. הפח האדום או מקשי Delete ו־Backspace מסירים את הסמן הנבחר מהטיוטה בלבד, עם ביטול ושחזור. הישות עצמה לא נמחקת. ברשימת המכשירים יש כפתור בדיקה נפרד לפני הצבה במפה. הצל לא מתכהה במקום שבו שני שטחים חופפים.

## נסו את ההדגמה

פתחו את [ההדגמה החיה](https://ofershap.github.io/genie-floorplan/) או הורידו את [קובץ ההדגמה](handoff/wall-tablet-preview.html). הבית דמיוני. אפשר לעבור קומה, להדליק תאורה, לשנות עוצמה וגוון ולהפעיל תרחישים בלי להתקין Home Assistant. אפשר לנסות מסך מלא ומצב טאבלט קיר דרך הגדרות התצוגה. רק העדפות תצוגה נשמרות בדפדפן, ושום מידע לא נשלח החוצה. ההדגמה לא מפעילה מכשירים.

![מעבר בין קומות ושינוי תאורה בהדגמה](docs/screens/release-walkthrough.gif)

## מצב טאבלט קיר

בתפריט עוד בחרו בהגדרות תצוגה. במצב טאבלט קיר הסרגלים יכולים להיעלם אחרי 10 שניות ללא שימוש. יחס התמונה ומיקום הסמנים נשמרים. כשהדפדפן לא מאפשר מסך מלא, הכרטיס מתרחב בתוך החלון. [מדריך ההגדרה, כולל Kiosk Mode למשתמשים רגילים](docs/wall-tablet.md).

## למה זה מרגיש אחרת

- **הבית הוא הממשק.** נוגעים בחדר על המפה במקום לחפש שם של ישות ברשימה.
- **לתאורה יש מקום.** מסכות בצורת החדר מחשיכות רק את האזורים שבהם האור כבוי, כך שרואים מה השתנה בלי לקרוא שורת מצבים.
- **הקומות נשארות ביחד.** סרגל מספרים עובר בין קומת הכניסה, הקומה העליונה והמרתף בלי להסתיר את הבקרים.
- **העורך חזותי.** מעלים הדמיית קומה, מסמנים חדרים ואזורי תאורה, מציבים סמנים, מחברים ישויות, בודקים ושומרים מקומית.
- **השליטה אמיתית ב־Home Assistant.** כרטיס התצוגה מפעיל תאורה, תריסים ותרחישי קומה ישירות. מיזוג, מדיה, שואבים, מצלמות ומנעולים נפתחים בבקרים המקוריים של Home Assistant.
- **עברית ואנגלית מובנות.** הטקסטים, הפריסה, כיוון המקלדת ושמות הנגישות משתנים יחד, כולל RTL.
- **בוחרים מי רואה כל מפה.** בגרסה 0.1.1 מנהלי המערכת יכולים לאפשר צפייה למשתמשי Home Assistant נבחרים, בלי להרחיב את ההרשאות שלהם למכשירים. [הגדרת הרשאות צפייה](docs/ha-local.md#choose-who-can-view-each-map).
- **הכל נשאר מקומי.** תמונות פרטיות של הבית ושיוך המכשירים נשארים מאחורי האימות של Home Assistant, לא באחסון `www` הציבורי ולא בקובץ דשבורד משותף.

## התקנה

### התקנה מהקטלוג של HACS

פתחו את HACS ב־Home Assistant, חפשו את **Genie FloorWish** (סוג **Integration**) ובחרו **Download**. הפרויקט כלול בקטלוג הרשמי של HACS, ואין צורך להוסיף מאגר מותאם.

### מאגר מותאם ב־HACS (אפשרות נוספת)

אם אתם מעדיפים להוסיף את המאגר בעצמכם, הוסיפו את `https://github.com/ofershap/genie-floorplan` ל־HACS כמאגר מותאם מסוג **Integration**, ואז הורידו אותו.

### השלמת ההתקנה דרך HACS

לאחר ההורדה באחת משתי הדרכים, הוסיפו את השורה הבאה ל־`configuration.yaml` אם היא עדיין לא קיימת:

```yaml
genie_floorplan:
```

בדקו את תקינות ההגדרות, הפעילו מחדש את Home Assistant ורשמו את `/genie-floorplan/card.js` כ־JavaScript Module במשאבי הדשבורד (Dashboard Resources). המשיכו לפי [מדריך ההתקנה דרך HACS](docs/hacs-install.md) להשלמת הגדרת הבית.

### התקנה ידנית

התחילו ב[מדריך ההתקנה המקומית](docs/ha-local.md). עבדו קודם עם הבית הדמיוני בסביבת Home Assistant נפרדת לפני שימוש בתמונות פרטיות.

## מה הכלי לא עושה

- הוא לא בונה מודל תלת־ממד ולא מרנדר גאומטריה בזמן אמת. הוא עובד עם הדמיות קומה מוכנות בסגנון תלת־ממד ועם מסכות חדרים אינטראקטיביות.
- הוא לא דשבורד ענן. אין חשבון חיצוני, שירות מדידה או נתיב שליטה חיצוני; Home Assistant נשאר מערכת השליטה.
- הוא לא מבקש ממך לפרסם את הבית. ההדגמה וצילומי המסך הציבוריים מציגים בית דמיוני.

## קוד ותרומה

- [דוגמת הגדרה](examples/synthetic-house.json) ו[דוגמאות שיוך ישויות](docs/ha-local.md#home-package)
- [הכנת הדמיות, עם או בלי כלי בינה מלאכותית](docs/rendering.md)
- [ארכיטקטורה](docs/architecture.md), [גבול פרטיות](docs/privacy.md) ו[בדיקות](docs/verification.md)
- [מפת דרכים](docs/roadmap.md), [תרומה לפרויקט](CONTRIBUTING.md) ו[תנאים לפרסום](docs/release-checklist.md)

עופר שפירא יצר את הפרויקט בהשראת השימוש שלו בבית החכם של [ג׳יני](https://ginnie.co.il/?utm_source=genie-floorplan), עבור קהילת [Home Assistant](https://www.home-assistant.io/). זהו פרויקט עצמאי, ללא שיוך רשמי או חסות של ג׳יני או Home Assistant. [האתר של עופר](https://ofershapira.com/) · [HACS](https://www.hacs.xyz/)

[![Made by ofershap](https://gitshow.dev/api/card/ofershap)](https://gitshow.dev/ofershap)

## רישיון

הקוד והתיעוד זמינים ברישיון [MIT](LICENSE). התנאים של תמונות ההדגמה [מפורטים בנפרד](NOTICE.md).

</div>
