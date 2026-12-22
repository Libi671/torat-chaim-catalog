// ═══ PROGRAM DATA ═══
//   details   – "תקציר": text taken from the program's summary doc in the Drive folder,
//               plus explanatory images that stay in Drive.
//   materials – "תכנים", one block per item, by type:
//     pdf / doc – a Drive file embedded with Drive's preview. Files too big for the preview
//                 get a compressed "(גרסה לאתר)" copy next to the original.
//     pages     – page images of a booklet in content/<dir>/001.webp…, with the PDF for download
//                 (`pdf`, in content/) or the original in Drive (`driveId`; `excerpt` when only the first pages are shown).
//                 Drive PDFs are shown this way rather than in Drive's preview, which is slow for large files.
//     videos    – YouTube videos (`items: [{ id, title }]`), each with a copy-link button.
//     audio     – podcast episodes played in place (`items: [{ src, driveId, title }]`, the Drive file as fallback).
//     units     – unit buttons; each opens its page images in a popup (`items: [{ dir, count, driveId, title }]`).
//                 With `pdf` (in content/) the popup offers the download instead of the Drive link; `links` are clickable
//                 areas over the pages: [page, left%, top%, width%, height%, url, label (default: a video)]. `label` replaces the type label.
//     canva     – a Canva design embedded with its public view link.
//     decks     – interactive HTML presentations from content/tefila-decks, one card each, opened in a new tab
//                 (`groups: [{ title, items: [{ slug, title, sub }] }]`). <slug>.html loads its media from assets/;
//                 offline/<slug>.html is Elad's original single file, for classrooms without internet.
//     image     – a single image (`src`), with the source file in Drive (`driveId`).
//     link      – a button to an external page (`url`, `label`).
//     order     – an order form that sends the details to Elad by email.
// Source folder: https://drive.google.com/drive/folders/1j9-xWXyYmwrABB5XXKBGHcTsBw35-D9n
const programs = [
  { id: 1, title: 'אירועי תורת חיים תשפ"ז', desc: 'אירועים קהילתיים ורוחניים לכלל תלמידי הרשת – חוויות שמחברות ומחזקות זהות יהודית.', badge: 'אירועים', file: 'P/WhatsApp Image 2026-05-19 at 05.48.01.jpeg',
    cats: ['ימי שיא'] },
  { id: 2, title: 'השתלמויות תשפ"ו', desc: 'רישום ועדכון ההכשרות לתשפז - יפורסם בקרוב...', badge: 'לוח שנה', file: 'P/אירועים שנתיים תשפו פלייר.jpg',
    cats: ['מובילי תורת חיים'] },
  { id: 12, slug: 'movil-torat-chaim', title: 'כלים להובלת תהליך הוליסטי בתחום הקודש בקח"ל', desc: 'מבט-על על תורת חיים בבית הספר וכלי עבודה למוביל/ת תורת חיים לתכנון התהליך השנתי – תלמידים, צוות, פדגוגיה ואירועי שיא.', badge: 'מוביל תורת חיים', file: 'P/holistic-view-flyer.jpg',
    cats: ['מובילי תורת חיים'],
    materials: [
      { title: 'מבט-על: תורת חיים בקח"ל', note: 'שלושת עמודי התווך של מוביל תורת חיים: צמיחה אמונית ופיתוח השקפה, תפילה, ומקצועות הקודש',
        type: 'pages', dir: 'holistic-view', count: 1, ratio: 0.707, pdf: 'holistic-view.pdf' },
      { title: 'כלי לניהול תחום תורת חיים – תשפ"ז', note: 'טבלת תכנון שנתית למוביל/ה: תלמידים, פיתוח צוות, פדגוגיה בקודש ואירועי שיא',
        type: 'pages', dir: 'torat-chaim-tools', count: 1, ratio: 0.707, pdf: 'torat-chaim-tools.pdf' },
    ] },
  { id: 3, slug: 'emun-veemuna', title: 'אמון ואמונה', desc: 'תוכנית חווייתית לפיתוח חוסן אמוני לתלמידים – דרך העמקה ב-9 עקרונות רוחניים.', badge: 'חוסן אמוני', file: 'P/אמון ואמונה פלייר תשפו.jpg',
    cats: ['מסעות זהות לתלמידים'],
    details: [
      { p: 'תוכנית אמון ואמונה מציעה מודל של תהליך התפתחות רוחנית לבני נוער.' },
      { p: 'התלמידים עוברים מסע העובר בין תשעה עקרונות רוחניים שיוצרים יחד תפיסה אמונית רחבה.' },
      { p: 'המסע מתרחש במהלך שיעור שבועי המוקדש ללימוד אמונה שבו המורה בעזרת מערכי שיעור בנויים מנחה את התלמידים בין תחנות המסע האישי והקבוצתי.' },
      { p: 'התהליך מלווה בספרון אישי לכל תלמיד שמתאר התמודדויות יום-יומיות של בני נוער דתיים, ומגלה כיצד עולם האמונה מחזק ונותן כלים מעשיים לבני הנוער להתחבר לכוחותיהם, מתוך החיבור לאמונה ולזהותם היהודית.' },
      { p: 'הכלים המוצעים למורה בהנחיית התוכנית כוללים: מצגת עם מערכי שיעור, חוברת מערכים למורה, סרטונים יחודיים שפותחו, פודקאסטים ועוד…' },
      { listTitle: 'באתר תוכלו למצוא:', list: ['ספרון הלימוד לתלמיד', 'ספרון למורה הכולל מערכי שיעור', 'סרטונים ופודקאסטים', 'מצגת מלווה'] },
    ],
    // From the doc "אמון ואמונה כלים מלווים להוראה בכיתה" (1lyrEk-dAOhiiv4jmZCqfMr-XY0DzWm5PP2sFQD5qxwU)
    materials: [
      // The updated presentation Elad sent on 1.12.2026 (replaces DAG9ZDzME0I)
      { title: 'מצגת אמון ואמונה', note: 'המצגת מתעדכנת', type: 'canva',
        url: 'https://www.canva.com/design/DAHbl_F-Knk/ZW0oH-tbtB2d8MP8QYS42w/view' },
      { title: 'ספר הדרכה למורה', note: 'עם הצעות למערכים, שיושב על הספרון לתלמיד. אפשר לקבל גם בעותק קשיח. כאן מוצגים העמודים הראשונים',
        type: 'pages', dir: 'emun-guide', count: 24, ratio: 1.387, driveId: '1MknNAouw48Qc75HGP9iGLUzaiyY5Cv5h', excerpt: true, fullLabel: 'לספר המלא' },
      { title: 'סרטונים מקוריים שנבנו לתוכנית', type: 'videos', items: [
        { id: 'm7D0aynRyXw', title: 'הכרה במציאות הרוחנית (עיקרון 1)' },
        { id: '8K4m5WmYvPU', title: 'נפש ארצית – נשמה אלוקית (עיקרון 2)' },
        { id: 'Ss398FYucZE', title: 'השגחה פרטית (עיקרון 3)' },
        { id: 'wP7iAB1-mgk', title: 'קבלה עצמית (עיקרון 4)' },
      ] },
      { title: 'תיקיית סרטונים מלווים ממקורות שונים', type: 'link', label: 'לתיקיית הסרטונים',
        url: 'https://drive.google.com/drive/folders/1vARkpvZoNl3ItmOHoEZtZ6X6ZLK9hTuG' },
      // One audio file from each principle's Drive folder, re-encoded small (48k mono) and served from content/podcasts,
      // since Drive does not stream reliably to <audio>. The podcasts folder itself also holds an event's
      // registration form and its responses, so it is not linked.
      { title: 'פודקאסטים לכל עיקרון', note: 'לוחצים על כפתור הניגון ליד הפרק', type: 'audio', items: [
        { src: 'content/podcasts/principle-1.m4a', driveId: '1C6IsLlNDon6DGif2_vIV5QL5UJoWr60Y', title: 'עיקרון ראשון – הכרה במציאות הרוחנית' },
        { src: 'content/podcasts/principle-2.m4a', driveId: '1195MluGwHbaBIgZZgKsKvTWyMibP46FS', title: 'עיקרון שני – נשמה ונפש ארצית' },
        { src: 'content/podcasts/principle-3.m4a', driveId: '1pc0CW-LMW-jm8h9f_2F9pPqUEey5U13f', title: 'עיקרון שלישי – השגחה פרטית' },
        { src: 'content/podcasts/principle-4.m4a', driveId: '1aMNZwZVgWzPI_0ouZUetedMQxCr7freJ', title: 'עיקרון רביעי – קבלה עצמית' },
        { src: 'content/podcasts/principle-5.m4a', driveId: '1LqQiw8kjI6svjcrhEu-kYa_vR1HFRB9-', title: 'עיקרון חמישי – הכרת הטוב' },
        { src: 'content/podcasts/principle-6.m4a', driveId: '1A8Fvdim9nLUaRM6m1VF_6z4c4ZV9KFkV', title: 'עיקרון שישי – מקורבן למנהיג' },
        { src: 'content/podcasts/principle-7.m4a', driveId: '1iM6D3PTAITNR6Ez5tLASCt6xspg5CgLb', title: 'עיקרון שביעי – מרכז החיים' },
        { src: 'content/podcasts/principle-8.m4a', driveId: '11LjeyroK86rEnm8hE-_tGad-C4wxGfVi', title: 'עיקרון שמיני' },
        { src: 'content/podcasts/principle-9.m4a', driveId: '1qN79F2QkO5ceRXHs-DJJODy8Scv3RT2D', title: 'עיקרון תשיעי' },
      ] },
      // Sent by Elad on 27.11.2026, to go last
      { title: 'חוברת מערכים למורה (גרסה קודמת של התוכנית)', note: 'אמון ואמונה – מסע להתקרבות: צמיחה וחוסן מתוך אמונה ומשמעות',
        type: 'pages', dir: 'emun-old-guide', count: 126, ratio: 1.403, pdf: 'emun-old-guide.pdf' },
    ] },
  { id: 4, slug: 'bar-mitzva', title: 'תוכנית בר/בת מצווה', desc: 'מסלול מקיף ומרתק לקראת בר ובת מצווה – חוויות, ספר לימוד, ליווי אישי ואירועי שיא.', badge: 'בר/בת מצווה', file: 'P/בר מצווה פלייר.jpg',
    cats: ['מסעות זהות לתלמידים'],
    materials: [
      { title: 'עמודי דוגמה מתוך ספר בר המצווה', note: 'לצפייה והתרשמות בלבד. רכישת הספר מתבצעת בטופס ההזמנה בסוף העמוד', jump: { to: 'order', label: 'לטופס ההזמנה' },
        type: 'pages', dir: 'bar-mitzva-sample', count: 24, ratio: 0.686, driveId: '1-M9899AxBOWR8oemwR19dzYeLEpT9A58' },
      { title: 'הזמנת ספרים לבית הספר', note: 'ממלאים את הפרטים, וההזמנה נשלחת במייל לאלעד בר שלום שיחזור אליכם', type: 'order',
        item: 'ספר בר המצווה', email: 'eladbrs@gmail.com' },
    ] },
  { id: 5, slug: 'yeshiva-kehilatit', title: 'הישיבה הקהילתית – בנים', desc: 'חוויית לימוד ישיבתית אותנטית בתוך בית הספר – לימוד עמוק, מפגש בין-גילאי וקהילה.', badge: 'לימוד מעמיק', file: 'P/הישיבה הקהילתית בנים פלייר.jpg',
    cats: ['בית מדרש'],
    // "סיירת הקודש – גרסה 1": the yeshiva version (Community Yeshiva logo, includes highlight days)
    materials: [
      { title: 'סיירת הקודש – מסע זהות רוחני-ערכי', note: 'תחנות המסע, תוכנית הצמיחה, מערכי שיעור ושפת החבורה למנחה',
        type: 'pages', dir: 'sayeret-yeshiva', count: 98, ratio: 1.414, pdf: 'sayeret-yeshiva.pdf' },
    ] },
  { id: 6, slug: 'rabbi-sacks', title: 'מסע זהות יהודית – הרב זקס', desc: 'מסלול דיגיטלי עשיר על פי משנתו של הרב יונתן זקס – מסע לזהות היהודית הייחודית ביותר.', badge: 'זהות יהודית', file: 'P/הרב זקס פלייר תשפו.jpg',
    cats: ['מסעות זהות לתלמידים'],
    materials: [
      { title: 'סרטון הפתיחה – שנת 2044', type: 'videos', items: [
        { id: '-tHqydEB1tY', title: 'סרטון פתיחה: זהות יהודית לאור משנת הרב זקס' },
      ] },
      { title: 'יומן מורים – הרב זקס', note: 'גרסה מעודכנת 2026, להדפסה', type: 'pages', dir: 'sacks-teacher', count: 40, ratio: 0.723, pdf: 'sacks-teacher-journal.pdf' },
      { title: 'יומן מסע לתלמיד – הרב זקס', note: 'גרסה מעודכנת 2026, להדפסה', type: 'pages', dir: 'sacks-student', count: 24, ratio: 0.723, pdf: 'sacks-student-journal.pdf' },
    ] },
  { id: 7, slug: 'musagei-yesod', title: 'מושגי יסוד ביהדות', desc: 'יחידות ללימוד חווייתי ומעמיק של מושגי יסוד – שמע ישראל, מצוות, קידוש ועוד.', badge: 'יחידות לימוד', file: 'P/מושגי יסוד יהדות פלייר.jpg',
    cats: ['מסעות זהות לתלמידים'],
    details: [
      { p: 'יחידות הלימוד להכרות עם מושגי יסוד ביהדות נועדה ליצור הכרות בסיסית עם מושגי היסוד היהודיים, כל זאת כדי לפתח את הזהות היהודית.' },
      { p: 'היחידות פותחו בשילוב מורים ממקיף אמית ב.ש. והמרכז הטכנולוגי של אמית בירושלים.' },
    ],
    // The unit PDFs from Yehuda Rotenberg's folder (1Kav0mQiY2WZth-rxCQQAIBZty7wqdrzm). The folder itself is
    // not linked: it also holds exams and drafts.
    materials: [
      { title: 'יחידות הלימוד', note: 'לוחצים על יחידה והיא נפתחת', type: 'units', items: [
        { dir: 'unit-teacher', count: 4, driveId: '1aVbK3Po7Pb8i54saXdmAg5t13kJfR0rD', title: 'קובץ למורה' },
        { dir: 'unit-shema', count: 16, driveId: '1mrB9toEqjj39NSwWqFX-n46EHrDhoWcl', title: 'שמע ישראל' },
        { dir: 'unit-mezuza', count: 8, driveId: '1a3nOgI0fDU0I8C-jwuTmSgkxnSPah-rm', title: 'מצוות מזוזה' },
        { dir: 'unit-nerot', count: 15, driveId: '1Mozom-apw78ZA4xYbAU1rTswonk4evj-', title: 'מצוות הדלקת נרות' },
        { dir: 'unit-kidush', count: 23, driveId: '1J06ifbFVk_105cSqdKzAAtwFOR9AoEQA', title: 'קידוש' },
        { dir: 'unit-lechem-mishne', count: 11, driveId: '1bxG-TO6LUImTWyl4563R38zv44xz3-I3', title: 'לחם משנה' },
        { dir: 'unit-havdala', count: 11, driveId: '1ftRqARs6aNlPicdD-6Tn7J6bP89HSMuX', title: 'מצוות הבדלה' },
        { dir: 'unit-basar-chalav', count: 14, driveId: '1zYY4pUx3lRZHElOy-a-AZ3FbhlKT2e2d', title: 'הפרדה בין בשר לחלב' },
        { dir: 'unit-asher-yatzar', count: 10, driveId: '1iMb7q3efoD019XwKG4kAjFgEEtKyfrd6', title: 'ברכת אשר יצר' },
        { dir: 'unit-bikur-cholim', count: 9, driveId: '1Yss8wvrWyZx_EE1oWGqRmGmy4kvHpZ7b', title: 'מצוות ביקור חולים' },
        { dir: 'unit-hachnasat-orchim', count: 7, driveId: '17ONjsL8lUbtk2sTNG9AZO4UZc0uNc-X1', title: 'מצוות הכנסת אורחים' },
        { dir: 'unit-luach', count: 8, driveId: '1eiZuaRfJnJlDeKvBSjOmd462MVbTUyys', title: 'לוח השנה העברי' },
        { dir: 'unit-chagim', count: 68, driveId: '1FfnP5Q-CEaltRMcd6WkgJvpR0JoUX13I', title: 'חוברת חגים' },
        { dir: 'unit-kotel', count: 12, driveId: '1z1UpG74J4BMKWYnfdrc67INlM98spJeS', title: 'הכותל המערבי' },
        { dir: 'unit-rabbi-akiva', count: 10, driveId: '1zZ5drUSF4hrd3TBA6h3SfNsRUceMUgOr', title: 'רבי עקיבא' },
      ] },
    ] },
  { id: 8, slug: 'baba-sali', title: 'מסורת בית אבא', desc: 'תוכנית ייחודית שמחברת בין מסורת לחיים המודרניים – דרך עולם הגסטרונומיה היהודית.', badge: 'תרבות יהודית', file: 'P/פלייר בבאסאלי.jpg',
    cats: ['מסעות זהות לתלמידים'],
    // The teachers' lessons Elad sent: 1-4 on 20.12.2026, 5-7 on 21.12.2026 (the booklet's pages 46-60 with clickable QR codes).
    // In 1-4 camera icons replace the booklet's QR codes. `links` keeps the icons and codes clickable over the page images.
    materials: [
      { title: 'שיעורים למורים להקרנה בכיתה', note: 'לוחצים על שיעור והוא נפתח. לחיצה על סמל המצלמה, הרמקול או הקוד בתוך העמוד פותחת את הסרטון או הפיוט',
        type: 'units', label: 'שיעורים', wide: true, items: [
        { dir: 'baba-sali-lesson-1', count: 19, pdf: 'baba-sali-lessons/lesson-1.pdf', title: 'שיעור 1 · מסע שורשים: משפחת אביחצירא',
          links: [
            [10, 48.0, 69.6, 9.2, 6.9, 'https://drive.google.com/file/d/1T-M9PE4ZuOeC7nOF8X0DeSoixucE0Y1C/view'],
            [18, 45.1, 65.6, 9.9, 7.0, 'https://drive.google.com/file/d/10g9YpUFK6zQ8ydRXiwIUQqq9rwhv0fXt/view'],
            [19, 28.1, 40.6, 9.4, 6.6, 'https://drive.google.com/file/d/1K82Xy2jUKJBsCmbwlobYpQ9I-wwid4hn/view'],
          ] },
        { dir: 'baba-sali-lesson-2', count: 7, pdf: 'baba-sali-lessons/lesson-2.pdf', title: 'שיעור 2 · צדיק גוזר והקב״ה מקיים',
          links: [
            [4, 54.1, 35.0, 25.3, 11.4, 'https://www.youtube.com/watch?v=mxP0yCJXRvo'],
            [4, 10.0, 59.8, 24.5, 11.6, 'https://www.youtube.com/watch?v=Z5P6UPLsOKA'],
            [4, 25.7, 38.4, 14.1, 8.4, 'https://drive.google.com/file/d/1Api4tLqVZlEBbAYJwHyaCTO73b3Mj6lC/view'],
            [4, 52.8, 59.2, 13.9, 8.8, 'https://drive.google.com/file/d/11QwxZmYbTEmFLvNj6Cyi4bwxbEpwBGVM/view'],
            [6, 54.0, 68.4, 12.9, 8.4, 'https://drive.google.com/file/d/1vuGeWRkaw3oOIn2sRAjkcCXRuZGtqqBl/view'],
            [7, 66.4, 30.2, 17.3, 11.3, 'https://drive.google.com/file/d/1kKGtyijN9IVUYiYt8anC42dHot3xzOLy/view'],
          ] },
        { dir: 'baba-sali-lesson-3', count: 11, pdf: 'baba-sali-lessons/lesson-3.pdf', title: 'שיעור 3 · חשיבות הפיוט במשפחת אביחצירא',
          links: [
            [7, 10.6, 67.7, 16.1, 10.5, 'https://drive.google.com/file/d/1C7Fq2MimpX8vRgtjxhT9P8vyuCC1_0Jf/view'],
            [9, 10.6, 69.5, 12.1, 8.5, 'https://drive.google.com/file/d/1lQpUltxqf89C7hJuO0XwbI1V-eCAfa8-/view?usp=sharing'],
          ] },
        { dir: 'baba-sali-lesson-4', count: 8, pdf: 'baba-sali-lessons/lesson-4.pdf', title: 'שיעור 4 · הבבא סאלי, אוהבם של ישראל',
          links: [
            [3, 64.2, 67.9, 15.0, 10.2, 'https://drive.google.com/file/d/1gnA6xu4Nro_cv1NeY_kqXhzSEmMxWx6_/view'],
            [8, 43.8, 22.8, 15.0, 9.0, 'https://drive.google.com/file/d/1hjMu6KPXkKXhuAiUo4FDXmXlirpjA9ik/view'],
          ] },
        { dir: 'baba-sali-lesson-5', count: 5, pdf: 'baba-sali-lessons/lesson-5.pdf', title: 'שיעור 5 · הרב מרדכי אליהו, אביהם של ישראל',
          links: [
            [4, 41.8, 17.3, 16.6, 11.7, 'https://www.youtube.com/watch?v=SmWvC5GjOVE'],
            [4, 28.9, 68.7, 11.8, 8.2, 'https://www.youtube.com/watch?v=1r1zc57_Uvw&t=255s'],
            [5, 6.3, 25.1, 16.6, 11.7, 'https://www.youtube.com/watch?v=WF6ZfZ4DbNU'],
          ] },
        { dir: 'baba-sali-lesson-6', count: 5, pdf: 'baba-sali-lessons/lesson-6.pdf', title: 'שיעור 6 · רבי יוסף משאש, החכם השלם',
          links: [
            [3, 41.5, 28.1, 16.8, 11.9, 'https://www.youtube.com/watch?v=4qpUU_JBMrM'],
            [3, 6.3, 40.6, 12.2, 8.6, 'https://meyda.education.gov.il/files/hemed/Rabanim/mashash/art-harav-mashash.pdf', 'יצירות נוספות של הרב משאש'],
          ] },
        { dir: 'baba-sali-lesson-7', count: 5, pdf: 'baba-sali-lessons/lesson-7.pdf', title: 'שיעור 7 · הרב יורם אברג׳ל, מקים עולה של תורה בנתיבות',
          links: [
            [4, 41.4, 11.8, 23.2, 16.0, 'https://www.youtube.com/watch?v=mksE6JUyxic'],
            [4, 44.6, 61.5, 12.2, 8.6, 'https://www.youtube.com/shorts/w123jv1CHiA'],
            [5, 17.2, 72.2, 11.5, 3.1, 'https://chabadpedia.co.il/index.php/%D7%A0%D7%A4%D7%A9_%D7%94%D7%91%D7%94%D7%9E%D7%99%D7%AA', 'הסבר על הנפש הבהמית'],
          ] },
      ] },
      { title: 'חוברת מלווה לתלמידים – מסע זהות לאור חכמי ספרד', type: 'pages', dir: 'baba-sali', count: 65, ratio: 1.414, driveId: '10uG-h04LFrBhCjDGJlnin7ucVxSHUXSr' },
    ] },
  { id: 9, slug: 'tefila', title: 'תפילה – תשפ"ו', desc: 'תוכנית לפיתוח קשר אותנטי לתפילה – כלים מעשיים למורים ולתלמידים לתפילה חיה ומשמעותית.', badge: 'תפילה', file: 'P/tefila-flyer-5787-v2.jpg',
    cats: ['מסעות זהות לתלמידים'],
    details: [
      { p: 'תוכנית התפילה באמית מציעה מהלך הוליסטי לקדם את חיבור התלמידים לתפילה' },
      { p: 'המהלך כולל פעילויות שונות ומגוונות.' },
      { listTitle: 'אנו מציעים להתחבר לתפילה דרך מיקוד ב-3 תחנות במהלך התפילה:', list: ['נוכחות', 'הודיה', 'רצון'] },
      { p: 'כדי להכיר ולהעמיק את התחנות אנו מציעים למורים מערכי שיעור בנושא תפילה המחולקים לפי מודל זה, בנוסף לסידור הכולל הדרכה והכוונה לבני הנוער המתפללים.' },
      { p: 'בנוסף אנו מציעים יום שיא עם פעילות VR יחודיות הממחישה את עולם התפילה באופן חוויתי.' },
      { p: 'באתר אנו מציעים לכם גם את מניפת ההדרכות היומיות שמבוססות על התכנים בסידור, ומאפשרות למחנכים לתת הדרכה קצרה וממוקדת לתלמידים לפני התפילה.' },
      { image: '1gu05lcJ-isHERw2dpelukPc2oIRV6WZD', alt: 'תוכנית הוליסטית לקידום התפילה' },
      { image: '1u8bx0MQujAmCkb3BUg_XzfoRm7yx8PVr', alt: 'יום שיא בנושא התפילה בשילוב משקפי VR' },
    ],
    // Elad asked for the lesson presentations at the top; then the siddur, fan, booklet, sticky notes and videos
    materials: [
      { title: 'מצגות למפגשי תפילה – נה"ר הלב', note: 'הדרכה על מהלך התפילה ושישה מפגשים לכיתה. כל מצגת כוללת הערות למורה', type: 'decks', groups: [
        { title: 'הדרכה לתפילה', items: [
          { slug: 'hadracha', title: 'להתחבר מחדש לתפילה', sub: 'מהלך תפילת שחרית בשש תחנות' },
        ] },
        { title: 'נוכחות', items: [
          { slug: 'nochechut-1', title: 'נוכחות 1 · שני פתחים', sub: 'המעבר מטרדות היום לחיבור בתפילה' },
          { slug: 'nochechut-2', title: 'נוכחות 2 · מקום לתפילה', sub: 'מקום קבוע: נוכחות, ענווה ואינטימיות עם ה׳' },
        ] },
        { title: 'הודיה', items: [
          { slug: 'hodaya-1', title: 'הודיה 1 · ברוך שאמר', sub: 'עוררות שריר ההתפעלות בתפילה' },
          { slug: 'hodaya-2', title: 'הודיה 2 · הודו לה׳', sub: 'להתחבר לתפילה בשלוש נקודות' },
        ] },
        { title: 'רצון', items: [
          { slug: 'ratzon-1', title: 'רצון 1 · הרצון שלי בתפילה', sub: 'יציקת הרצונות האישיים לתוך תפילת שמונה עשרה' },
          { slug: 'ratzon-2', title: 'רצון 2 · מציאת חן', sub: 'להוסיף חן לתפילה שלי, ולמצוא חן בתפילות של אחרים' },
        ] },
      ] },
      { title: 'סידור נה"ר הלב – עמודי דוגמה', note: 'הסידור שכל תלמיד מקבל בתוכנית, נוסח עדות המזרח. כריכה ועמודים לדוגמה',
        type: 'pages', dir: 'tefila-siddur', count: 5, ratio: 0.77 },
      { title: 'מניפת ההדרכות היומיות – כרטיסיות', type: 'pages', dir: 'tefila-fan', count: 50, ratio: 2.371, driveId: '1iouHSU2hXzRempNZewsmDcUNAij5eJ4N' },
      { title: 'חוברת מערכי שיעור – מסע בסידור התפילה דרך תחנות', note: 'חוברת מעודכנת', type: 'pages', dir: 'tefila-booklet', count: 96, ratio: 1.381, pdf: 'tefila-booklet.pdf' },
      { title: 'פתקיות סטיקינוט להדפסה לכתיבת הערות בסידור', note: 'גודל 45×60', type: 'image', src: 'content/tefila-sticky.webp', ratio: 1.381, driveId: '1gbXcTe6c-bTBXmu1TwKle4RY12sAdlft' },
      { title: 'תכנים ליום שיא בנושא תפילה', note: 'כרטיסי משימה לתחנות: כתב חידה, וואטסאפ עם ה׳, ציר זמן של תפילות בהיסטוריה, כוסות ותפילות ועוד. להדפסה',
        type: 'pages', dir: 'tefila-peak-day', count: 12, ratio: 1.414, pdf: 'tefila-peak-day.pdf' },
      { title: 'סרטונים לתלמידים', type: 'videos', items: [
        { id: 'elpQoEiXrFY', title: 'התפילה כטיסה' },
        { id: 'rC9IeoWmgUs', title: 'יסודות התפילה – כוח הנשמה' },
        { id: 'nv2ltgY8G0k', title: 'הצמח צדק (AI) על התפילה' },
        { id: 'kJmYalonImI', title: 'תפילת קבע או רחמים (מחלוקת רמב"ם-רמב"ן)' },
        { id: '8K4m5WmYvPU', title: 'נפש ארצית מול נשמה אלוקית' },
      ] },
    ] },
  { id: 10, title: 'בית מדרש מורים', desc: 'תוכנית בית מדרש לצוותים חינוכיים ומורים – לימוד משותף וצמיחה רוחנית.', badge: 'בית מדרש', file: 'P/BMD_M.jpeg',
    cats: ['בית מדרש'] },
  { id: 11, slug: 'kehilat-habanot', title: 'בית מדרש- קהילת הבנות', desc: 'מדרשת נוטעות שמים לתלמידות קהילת הבנות', badge: 'שואפות גבוהה', file: 'P/WhatsApp Image 2026-05-25 at 23.56.44.jpeg',
    cats: ['בית מדרש'],
    // "סיירת הקודש – גרסה 2": the women's version, for the girls' community and the comprehensive schools
    materials: [
      { title: 'סיירת הקודש – מסע נשי ללמידה בית מדרשית תשפ"ז', note: 'תחנות המסע, תוכנית הצמיחה, מערכי שיעור ושפת החבורה למנחה',
        type: 'pages', dir: 'sayeret-banot', count: 98, ratio: 1.414, pdf: 'sayeret-banot.pdf' },
    ] },
];
