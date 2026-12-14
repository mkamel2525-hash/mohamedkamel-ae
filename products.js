/*
  Your product catalog. Edit this file to change what the store sells.

  - stripeLink: paste the Stripe Payment Link (https://buy.stripe.com/...).
    While it is empty, the Buy button tells visitors checkout opens soon.
  - price: AED.
  - category: "planners" or "templates" (headings are set in CATEGORIES).
  - receipt: true to show the item on the receipt at the top of the page.
*/
window.CATEGORIES = [
  { id: "planners",
    en: { name: "Ramadan planners", note: "Printable PDFs in A4 and US Letter, in Arabic and English. Undated, so you can use them every year." },
    ar: { name: "مخططات رمضان", note: "ملفات PDF للطباعة بمقاس A4 وLetter، بالعربية والإنجليزية. غير مؤرخة لتستخدمها كل عام." } },
  { id: "templates",
    en: { name: "Arabic Canva templates", note: "Edit in a free Canva account. Free elements only, so no watermarks. Arabic and English versions included." },
    ar: { name: "قوالب كانفا بالعربية", note: "تُعدّل بحساب كانفا مجاني، وكل العناصر مجانية فلا علامات مائية. تشمل نسخًا بالعربية والإنجليزية." } }
];

window.PRODUCTS = [
  // ---- Ramadan planners ----
  { id: "ramadan-planner", category: "planners", price: 29, receipt: true, stripeLink: "",
    format: { en: "Printable PDF · 3 colour versions", ar: "PDF للطباعة · ٣ ألوان" },
    en: { name: "Ramadan Planner", desc: "30 daily pages for salah, Quran, dhikr, dua and sadaqah, plus goals, a 30-juz tracker, meal plans, the last 10 nights and an Eid checklist." },
    ar: { name: "مخطط رمضان", desc: "٣٠ صفحة يومية للصلاة والقرآن والأذكار والدعاء والصدقة، مع الأهداف ومتابعة الأجزاء وخطة الوجبات والعشر الأواخر وقائمة العيد." } },
  { id: "digital-planner", category: "planners", price: 45, receipt: true, stripeLink: "",
    format: { en: "Hyperlinked PDF for iPad and tablets", ar: "PDF تفاعلي للآيباد والأجهزة اللوحية" },
    en: { name: "Digital Ramadan Planner", desc: "The full planner for GoodNotes, Notability and Noteshelf. Tap a tab to jump to any day and write with your pencil." },
    ar: { name: "مخطط رمضان الرقمي", desc: "المخطط الكامل لتطبيقات GoodNotes وNotability وNoteshelf. اضغط على أي تبويب للانتقال إلى اليوم واكتب بالقلم." } },
  { id: "kids-pack", category: "planners", price: 25, stripeLink: "",
    format: { en: "25 printable pages", ar: "٢٥ صفحة للطباعة" },
    en: { name: "Kids Ramadan Activity Pack", desc: "Colouring pages, puzzles, a 30-day good deeds chart, a first-fast certificate and an Eid card to colour." },
    ar: { name: "أنشطة رمضان للأطفال", desc: "صفحات تلوين وألغاز وجدول الأعمال الصالحة لـ ٣٠ يومًا وشهادة أول صيام وبطاقة عيد للتلوين." } },
  { id: "quran-tracker", category: "planners", price: 12, stripeLink: "",
    format: { en: "Printable PDF", ar: "PDF للطباعة" },
    en: { name: "Quran Khatam Tracker", desc: "Track all 30 juz and 604 pages, and choose a reading plan that fits your day." },
    ar: { name: "متابعة ختم القرآن", desc: "تابع ٣٠ جزءًا و٦٠٤ صفحة، واختر خطة القراءة التي تناسب يومك." } },
  { id: "meal-planner", category: "planners", price: 17, stripeLink: "",
    format: { en: "Printable PDF", ar: "PDF للطباعة" },
    en: { name: "Suhoor and Iftar Meal Planner", desc: "Weekly meal plans, grocery lists, an iftar guest planner, recipe cards and a pantry checklist." },
    ar: { name: "مخطط السحور والإفطار", desc: "خطط وجبات أسبوعية وقوائم تسوق ومخطط ضيوف الإفطار وبطاقات وصفات وقائمة المؤن." } },
  { id: "eid-tags-cards", category: "planners", price: 25, stripeLink: "",
    format: { en: "Printable PDF and JPG", ar: "PDF وJPG للطباعة" },
    en: { name: "Eid Gift Tags and Cards", desc: "24 gift tag designs and 6 Eid Mubarak cards with Arabic calligraphy. Print, cut and tie." },
    ar: { name: "بطاقات وهدايا العيد", desc: "٢٤ تصميمًا لبطاقات الهدايا و٦ بطاقات عيد مبارك بالخط العربي. اطبع وقص واربط." } },

  // ---- Arabic Canva templates ----
  { id: "ramadan-posts", category: "templates", price: 55, receipt: true, stripeLink: "",
    format: { en: "30 posts · 1080 × 1350", ar: "٣٠ منشورًا · 1080 × 1350" },
    en: { name: "Ramadan Instagram Posts", desc: "Post every day of Ramadan: Ramadan Kareem greetings, iftar offers, the last 10 nights and Eid, ready for your logo and colours." },
    ar: { name: "منشورات رمضان لإنستغرام", desc: "انشر كل يوم في رمضان: تهاني رمضان كريم وعروض الإفطار والعشر الأواخر والعيد، جاهزة لشعارك وألوانك." } },
  { id: "ramadan-stories", category: "templates", price: 45, stripeLink: "",
    format: { en: "20 stories · 1080 × 1920", ar: "٢٠ ستوري · 1080 × 1920" },
    en: { name: "Ramadan Instagram Stories", desc: "Iftar and suhoor times, countdowns, offers and Eid greetings for your stories." },
    ar: { name: "ستوري رمضان لإنستغرام", desc: "مواعيد الإفطار والسحور والعد التنازلي والعروض وتهاني العيد." } },
  { id: "eid-business", category: "templates", price: 35, stripeLink: "",
    format: { en: "10 posts + 5 stories", ar: "١٠ منشورات + ٥ ستوري" },
    en: { name: "Eid Greetings for Business", desc: "Professional Eid al-Fitr and Eid al-Adha greetings with space for your logo and company name." },
    ar: { name: "تهاني العيد للشركات", desc: "تهاني احترافية لعيد الفطر وعيد الأضحى مع مكان لشعارك واسم شركتك." } },
  { id: "salon", category: "templates", price: 69, receipt: true, stripeLink: "",
    format: { en: "40 posts + 10 stories", ar: "٤٠ منشورًا + ١٠ ستوري" },
    en: { name: "Beauty Salon Templates", desc: "Services, price lists, offers, booking reminders, before-and-after and review posts for salons and spas." },
    ar: { name: "قوالب صالونات التجميل", desc: "الخدمات وقوائم الأسعار والعروض وتذكير الحجوزات وقبل وبعد وآراء العملاء للصالونات والسبا." } },
  { id: "menu", category: "templates", price: 59, stripeLink: "",
    format: { en: "8 layouts · print and social", ar: "٨ تصاميم · للطباعة والنشر" },
    en: { name: "Restaurant Menu Templates", desc: "Bilingual menus for restaurants and cafes in A4, A3, tall and square sizes, plus an iftar menu." },
    ar: { name: "قوالب منيو المطاعم", desc: "منيو ثنائي اللغة للمطاعم والمقاهي بمقاسات A4 وA3 والطولي والمربع، مع منيو الإفطار." } },
  { id: "real-estate", category: "templates", price: 69, stripeLink: "",
    format: { en: "30 posts + 10 stories", ar: "٣٠ منشورًا + ١٠ ستوري" },
    en: { name: "Real Estate Templates", desc: "Just listed, just sold, open house, off-plan launch and market tip posts for property agents." },
    ar: { name: "قوالب العقارات", desc: "عقار جديد، تم البيع، يوم مفتوح، مشاريع على الخارطة ونصائح السوق للوسطاء العقاريين." } }
];

// Bundles shown under the list. Remove an entry to hide it.
window.BUNDLES = [
  { id: "ramadan-bundle", price: 89, stripeLink: "",
    en: { name: "Complete Ramadan bundle", note: "All 6 planner products. Save AED 64 compared with buying them separately." },
    ar: { name: "باقة رمضان الكاملة", note: "منتجات المخططات الستة. وفّر ٦٤ درهمًا مقارنة بشرائها منفصلة." } },
  { id: "business-kit", price: 109, stripeLink: "",
    en: { name: "Ramadan business kit", note: "Ramadan posts, Ramadan stories and Eid greetings. Save AED 26." },
    ar: { name: "باقة رمضان للأعمال", note: "منشورات رمضان وستوري رمضان وتهاني العيد. وفّر ٢٦ درهمًا." } }
];
