/*
  Your product catalog. Edit this file to change what the store sells.

  For each product:
  - stripeLink: paste the Stripe Payment Link (https://buy.stripe.com/...).
    While it is empty, the Buy button tells visitors checkout opens soon.
  - price: number in AED.
  - en / ar: the English and Arabic text.
*/
window.PRODUCTS = [
  {
    id: "store-launch-kit",
    price: 149,
    format: { en: "PDF guide + checklists", ar: "دليل PDF + قوائم تحقق" },
    stripeLink: "",
    en: {
      name: "Online Store Launch Kit",
      desc: "Step-by-step guide to opening a Shopify store in the UAE: trade licence options, payment gateways, shipping partners and your first 30 days of tasks."
    },
    ar: {
      name: "حقيبة إطلاق المتجر الإلكتروني",
      desc: "دليل خطوة بخطوة لفتح متجر شوبيفاي في الإمارات: خيارات الرخصة التجارية، بوابات الدفع، شركاء الشحن ومهام أول ٣٠ يومًا."
    }
  },
  {
    id: "profit-calculator",
    price: 59,
    format: { en: "Google Sheets / Excel", ar: "جوجل شيتس / إكسل" },
    stripeLink: "",
    en: {
      name: "Product Profit Calculator",
      desc: "Enter cost, shipping, platform fees and VAT. See your real margin per order before you list a product."
    },
    ar: {
      name: "حاسبة ربح المنتج",
      desc: "أدخل التكلفة والشحن ورسوم المنصة وضريبة القيمة المضافة، واعرف هامش ربحك الحقيقي لكل طلب قبل عرض المنتج."
    }
  },
  {
    id: "listing-templates",
    price: 79,
    format: { en: "Editable templates", ar: "قوالب قابلة للتعديل" },
    stripeLink: "",
    en: {
      name: "Product Listing Templates",
      desc: "Bilingual title, bullet and description templates for Amazon.ae, Noon and Shopify that pass each platform's rules."
    },
    ar: {
      name: "قوالب صفحات المنتجات",
      desc: "قوالب عناوين ونقاط ووصف بالعربية والإنجليزية لأمازون الإمارات ونون وشوبيفاي، متوافقة مع شروط كل منصة."
    }
  },
  {
    id: "content-calendar",
    price: 69,
    format: { en: "Notion + Canva", ar: "نوشن + كانفا" },
    stripeLink: "",
    en: {
      name: "90-Day Social Content Calendar",
      desc: "Post ideas, captions and Canva designs for Instagram and TikTok, planned around UAE shopping seasons like Ramadan, White Friday and DSF."
    },
    ar: {
      name: "تقويم محتوى ٩٠ يومًا",
      desc: "أفكار منشورات ونصوص وتصاميم كانفا لإنستغرام وتيك توك، مخططة حول مواسم التسوق في الإمارات مثل رمضان والجمعة البيضاء ومهرجان دبي للتسوق."
    }
  }
];

// Optional bundle shown under the list. Set stripeLink when ready, or set to null to hide.
window.BUNDLE = {
  price: 299,
  stripeLink: "",
  en: { name: "All four products", note: "Save AED 57 compared with buying them separately." },
  ar: { name: "المنتجات الأربعة معًا", note: "وفّر ٥٧ درهمًا مقارنة بشرائها منفصلة." }
};
