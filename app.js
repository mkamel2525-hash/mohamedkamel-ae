(function () {
  var T = {
    en: {
      skip: "Skip to products", brand: "Mohamed Kamel",
      navProducts: "Products", navHow: "How it works", navFaq: "Questions",
      heroTitle: "Ramadan planners and Arabic Canva templates.",
      heroLede: "Bilingual planners for a calmer, more organised Ramadan, and ready-made Arabic templates for your business's Instagram. Download right after you pay.",
      heroCta: "See the products", heroNote: "Prices in AED. Secure checkout by Stripe.",
      rTotal: "RAMADAN BUNDLE", rDelivery: "DELIVERY", rInstant: "INSTANT", rThanks: "RAMADAN KAREEM",
      productsTitle: "Products",
      productsLede: "Every product is a digital download. Nothing is shipped: you get the files by email as soon as you pay.",
      buy: "Buy", buyBundle: "Buy the bundle",
      soon: "Checkout for this product opens soon. Email hello@mohamedkamel.ae to order now.",
      howTitle: "How buying works",
      s1t: "Choose a product", s1d: "Select Buy. Stripe opens a secure checkout page. Pay by card, Apple Pay or Google Pay.",
      s2t: "Check your email", s2d: "Your receipt and download link arrive within a minute. Check spam if you don't see it.",
      s3t: "Download and use it", s3d: "Files are yours to keep. When a product is updated, you get the new version free.",
      faqTitle: "Questions",
      q1: "Are the planners dated?", a1: "No. The pages are undated, so they work for Ramadan 2027 and every year after. Print as many copies as you need for your own family.",
      q2: "Do I need Canva Pro for the templates?", a2: "No. Every template uses only free Canva elements and free Arabic fonts, so a free Canva account is enough and you won't see watermarks.",
      q3: "How do I edit a Canva template?", a3: "Your download is a PDF with a template link. Open it, log in to Canva and you get your own copy. Change the text, colours, photos and logo, then download as PNG or JPG.",
      q4: "I didn't get my download email.", a4: "Check your spam folder first. If it's not there, email me with the address you paid with and I'll resend the link.",
      footRights: "All rights reserved.", footContact: "Contact:",
      currency: "AED", langSwitch: "العربية", langSwitchCode: "ar",
      title: "Ramadan planners and Arabic Canva templates · Mohamed Kamel"
    },
    ar: {
      skip: "انتقل إلى المنتجات", brand: "محمد كامل",
      navProducts: "المنتجات", navHow: "طريقة الشراء", navFaq: "أسئلة",
      heroTitle: "مخططات رمضان وقوالب كانفا بالعربية.",
      heroLede: "مخططات ثنائية اللغة لرمضان أكثر هدوءًا وتنظيمًا، وقوالب عربية جاهزة لحساب إنستغرام الخاص بعملك. التحميل فور الدفع.",
      heroCta: "تصفح المنتجات", heroNote: "الأسعار بالدرهم. دفع آمن عبر Stripe.",
      rTotal: "باقة رمضان", rDelivery: "التسليم", rInstant: "فوري", rThanks: "رمضان كريم",
      productsTitle: "المنتجات",
      productsLede: "جميع المنتجات ملفات رقمية ولا يتم شحن أي شيء: تصلك الملفات بالبريد الإلكتروني فور الدفع.",
      buy: "اشترِ الآن", buyBundle: "اشترِ الباقة",
      soon: "الدفع لهذا المنتج سيفتح قريبًا. راسلنا على hello@mohamedkamel.ae للطلب الآن.",
      howTitle: "طريقة الشراء",
      s1t: "اختر المنتج", s1d: "اضغط «اشترِ الآن» لتفتح صفحة دفع آمنة من Stripe. ادفع بالبطاقة أو Apple Pay أو Google Pay.",
      s2t: "افحص بريدك", s2d: "يصلك الإيصال ورابط التحميل خلال دقيقة. تحقق من مجلد الرسائل غير المرغوبة إن لم تجده.",
      s3t: "حمّل واستخدم", s3d: "الملفات ملكك. عند تحديث أي منتج تحصل على النسخة الجديدة مجانًا.",
      faqTitle: "أسئلة",
      q1: "هل المخططات مؤرخة؟", a1: "لا. الصفحات غير مؤرخة، فتصلح لرمضان ٢٠٢٧ وكل عام بعده. اطبع ما تحتاجه من نسخ لعائلتك.",
      q2: "هل أحتاج كانفا برو للقوالب؟", a2: "لا. كل القوالب تستخدم عناصر كانفا المجانية وخطوطًا عربية مجانية، فيكفي حساب مجاني ولن تظهر علامات مائية.",
      q3: "كيف أعدّل قالب كانفا؟", a3: "ملف التحميل PDF فيه رابط القالب. افتحه وسجّل الدخول إلى كانفا لتحصل على نسختك الخاصة. غيّر النصوص والألوان والصور والشعار ثم حمّل التصميم PNG أو JPG.",
      q4: "لم يصلني بريد التحميل.", a4: "تحقق أولًا من مجلد الرسائل غير المرغوبة. إن لم تجده، راسلني بالبريد الذي دفعت به وسأعيد إرسال الرابط.",
      footRights: "جميع الحقوق محفوظة.", footContact: "للتواصل:",
      currency: "درهم", langSwitch: "English", langSwitchCode: "en",
      title: "مخططات رمضان وقوالب كانفا بالعربية · محمد كامل"
    }
  };

  var products = window.PRODUCTS || [];
  var categories = window.CATEGORIES || [];
  var bundles = window.BUNDLES || [];
  var lang = "en";
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  lang = saved || ((navigator.language || "").slice(0, 2) === "ar" ? "ar" : "en");
  if (lang !== "ar") lang = "en";

  function price(n, l) {
    var num = new Intl.NumberFormat(l === "ar" ? "ar-AE" : "en-AE").format(n);
    return l === "ar" ? num + " " + T.ar.currency : "AED " + num;
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function buyButton(link, label, name) {
    var a = el("a", "btn btn-buy", label);
    a.setAttribute("aria-label", label + ": " + name);
    if (link) {
      a.href = link;
      a.rel = "noopener";
    } else {
      a.href = "#";
      a.addEventListener("click", function (ev) { ev.preventDefault(); toast(T[lang].soon); });
    }
    return a;
  }

  function productRow(p) {
    var c = p[lang];
    var li = el("li", "item");
    var body = el("div", "item-body");
    body.appendChild(el("h4", "item-name", c.name));
    body.appendChild(el("p", "item-desc", c.desc));
    body.appendChild(el("p", "item-format", p.format[lang]));
    var side = el("div", "item-side");
    side.appendChild(el("p", "tag", price(p.price, lang)));
    side.appendChild(buyButton(p.stripeLink, T[lang].buy, c.name));
    li.appendChild(body);
    li.appendChild(side);
    return li;
  }

  function renderCatalog() {
    var root = document.getElementById("catalog");
    root.textContent = "";
    categories.forEach(function (cat) {
      var items = products.filter(function (p) { return p.category === cat.id; });
      if (!items.length) return;
      var group = el("section", "group");
      group.id = cat.id;
      var head = el("div", "group-head");
      head.appendChild(el("h3", null, cat[lang].name));
      head.appendChild(el("p", null, cat[lang].note));
      group.appendChild(head);
      var ul = el("ul", "catalog");
      items.forEach(function (p) { ul.appendChild(productRow(p)); });
      group.appendChild(ul);
      root.appendChild(group);
    });

    var b = document.getElementById("bundles");
    b.textContent = "";
    bundles.forEach(function (x) {
      var box = el("div", "bundle");
      var txt = el("div", "bundle-text");
      txt.appendChild(el("h3", null, x[lang].name));
      txt.appendChild(el("p", null, x[lang].note));
      var side = el("div", "item-side");
      side.appendChild(el("p", "tag", price(x.price, lang)));
      side.appendChild(buyButton(x.stripeLink, T[lang].buyBundle, x[lang].name));
      box.appendChild(txt);
      box.appendChild(side);
      b.appendChild(box);
    });
  }

  function renderReceipt() {
    var ul = document.getElementById("receiptLines");
    ul.textContent = "";
    products.filter(function (p) { return p.receipt; }).forEach(function (p) {
      var li = el("li", "r-row");
      li.appendChild(el("span", null, p[lang].name));
      li.appendChild(el("span", null, price(p.price, lang)));
      ul.appendChild(li);
    });
    document.getElementById("receiptTotal").textContent = bundles.length ? price(bundles[0].price, lang) : "";
  }

  function apply(l) {
    lang = l;
    var html = document.documentElement;
    html.lang = l;
    html.dir = l === "ar" ? "rtl" : "ltr";
    document.title = T[l].title;
    document.querySelectorAll("[data-i18n]").forEach(function (n) {
      var k = n.getAttribute("data-i18n");
      if (T[l][k] != null) n.textContent = T[l][k];
    });
    var btn = document.getElementById("langToggle");
    btn.textContent = T[l].langSwitch;
    btn.lang = T[l].langSwitchCode;
    renderCatalog();
    renderReceipt();
    try { localStorage.setItem("lang", l); } catch (e) {}
  }

  var toastTimer;
  function toast(msg) {
    var t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 5000);
  }

  document.getElementById("langToggle").addEventListener("click", function () {
    apply(lang === "en" ? "ar" : "en");
  });
  document.getElementById("year").textContent = new Date().getFullYear();
  apply(lang);
  requestAnimationFrame(function () { document.body.classList.add("ready"); });
})();
