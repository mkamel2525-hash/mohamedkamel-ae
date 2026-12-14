(function () {
  var T = {
    en: {
      skip: "Skip to products", brand: "Mohamed Kamel",
      navProducts: "Products", navHow: "How it works", navFaq: "Questions",
      heroTitle: "Everything you need to open an online store in the UAE.",
      heroLede: "Guides, templates and calculators I use with my own stores. Pay once, download right away, keep the updates.",
      heroCta: "See the products", heroNote: "Prices in AED. Secure checkout by Stripe.",
      rTotal: "BUNDLE", rDelivery: "DELIVERY", rInstant: "INSTANT", rThanks: "THANK YOU FOR YOUR ORDER",
      productsTitle: "Products",
      productsLede: "Each one is a digital download. You get the link by email as soon as payment goes through.",
      buy: "Buy", buyBundle: "Buy the bundle",
      soon: "Checkout for this product opens soon. Email hello@mohamedkamel.ae to order now.",
      howTitle: "How buying works",
      s1t: "Choose a product", s1d: "Select Buy. Stripe opens a secure checkout page. Pay by card, Apple Pay or Google Pay.",
      s2t: "Check your email", s2d: "Your receipt and download link arrive within a minute. Check spam if you don't see it.",
      s3t: "Download and use it", s3d: "Files are yours to keep. When a product is updated, you get the new version free.",
      faqTitle: "Questions",
      q1: "Can I get a refund?", a1: "Because the files download instantly, sales are final. If a file doesn't open or isn't what was described, email me within 14 days and I'll fix it or refund you.",
      q2: "Do I need a trade licence to use these?", a2: "No licence is needed to buy. The Launch Kit explains which licence types let you sell online in the UAE and what each one costs.",
      q3: "Are the products in Arabic?", a3: "The listing templates are in both Arabic and English. The other products are in English, with Arabic versions on the way.",
      q4: "I didn't get my download email.", a4: "Check your spam folder first. If it's not there, email me with the address you paid with and I'll resend the link.",
      footRights: "All rights reserved.", footContact: "Contact:",
      currency: "AED", langSwitch: "العربية", langSwitchCode: "ar",
      title: "Mohamed Kamel · Digital products for e-commerce sellers"
    },
    ar: {
      skip: "انتقل إلى المنتجات", brand: "محمد كامل",
      navProducts: "المنتجات", navHow: "طريقة الشراء", navFaq: "أسئلة",
      heroTitle: "كل ما تحتاجه لفتح متجر إلكتروني في الإمارات.",
      heroLede: "أدلة وقوالب وحاسبات أستخدمها في متاجري الخاصة. ادفع مرة واحدة، حمّل فورًا، واحصل على التحديثات.",
      heroCta: "تصفح المنتجات", heroNote: "الأسعار بالدرهم. دفع آمن عبر Stripe.",
      rTotal: "الباقة", rDelivery: "التسليم", rInstant: "فوري", rThanks: "شكرًا لطلبك",
      productsTitle: "المنتجات",
      productsLede: "جميعها ملفات رقمية. يصلك رابط التحميل بالبريد الإلكتروني فور إتمام الدفع.",
      buy: "اشترِ الآن", buyBundle: "اشترِ الباقة",
      soon: "الدفع لهذا المنتج سيفتح قريبًا. راسلنا على hello@mohamedkamel.ae للطلب الآن.",
      howTitle: "طريقة الشراء",
      s1t: "اختر المنتج", s1d: "اضغط «اشترِ الآن» لتفتح صفحة دفع آمنة من Stripe. ادفع بالبطاقة أو Apple Pay أو Google Pay.",
      s2t: "افحص بريدك", s2d: "يصلك الإيصال ورابط التحميل خلال دقيقة. تحقق من مجلد الرسائل غير المرغوبة إن لم تجده.",
      s3t: "حمّل واستخدم", s3d: "الملفات ملكك. عند تحديث أي منتج تحصل على النسخة الجديدة مجانًا.",
      faqTitle: "أسئلة",
      q1: "هل يمكنني استرداد المبلغ؟", a1: "لأن الملفات تُحمّل فورًا فالبيع نهائي. إذا لم يفتح الملف أو لم يطابق الوصف، راسلني خلال ١٤ يومًا وسأصلحه أو أعيد المبلغ.",
      q2: "هل أحتاج رخصة تجارية لاستخدامها؟", a2: "لا تحتاج رخصة للشراء. تشرح حقيبة الإطلاق أنواع الرخص التي تسمح بالبيع عبر الإنترنت في الإمارات وتكلفة كل منها.",
      q3: "هل المنتجات باللغة العربية؟", a3: "قوالب صفحات المنتجات بالعربية والإنجليزية. باقي المنتجات بالإنجليزية والنسخ العربية قيد الإعداد.",
      q4: "لم يصلني بريد التحميل.", a4: "تحقق أولًا من مجلد الرسائل غير المرغوبة. إن لم تجده، راسلني بالبريد الذي دفعت به وسأعيد إرسال الرابط.",
      footRights: "جميع الحقوق محفوظة.", footContact: "للتواصل:",
      currency: "درهم", langSwitch: "English", langSwitchCode: "en",
      title: "محمد كامل · منتجات رقمية للتجارة الإلكترونية"
    }
  };

  var products = window.PRODUCTS || [];
  var bundle = window.BUNDLE;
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

  function renderCatalog() {
    var list = document.getElementById("catalog");
    list.textContent = "";
    products.forEach(function (p) {
      var c = p[lang];
      var li = el("li", "item");
      var body = el("div", "item-body");
      body.appendChild(el("h3", "item-name", c.name));
      body.appendChild(el("p", "item-desc", c.desc));
      body.appendChild(el("p", "item-format", p.format[lang]));
      var side = el("div", "item-side");
      var tag = el("p", "tag", price(p.price, lang));
      side.appendChild(tag);
      side.appendChild(buyButton(p.stripeLink, T[lang].buy, c.name));
      li.appendChild(body);
      li.appendChild(side);
      list.appendChild(li);
    });

    var b = document.getElementById("bundle");
    if (bundle) {
      b.hidden = false;
      b.textContent = "";
      var txt = el("div", "bundle-text");
      txt.appendChild(el("h3", null, bundle[lang].name));
      txt.appendChild(el("p", null, bundle[lang].note));
      var side = el("div", "item-side");
      side.appendChild(el("p", "tag tag-bundle", price(bundle.price, lang)));
      side.appendChild(buyButton(bundle.stripeLink, T[lang].buyBundle, bundle[lang].name));
      b.appendChild(txt);
      b.appendChild(side);
    }
  }

  function renderReceipt() {
    var ul = document.getElementById("receiptLines");
    ul.textContent = "";
    products.forEach(function (p) {
      var li = el("li", "r-row");
      li.appendChild(el("span", null, p[lang].name));
      li.appendChild(el("span", null, price(p.price, lang)));
      ul.appendChild(li);
    });
    document.getElementById("receiptTotal").textContent = bundle ? price(bundle.price, lang) : "";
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
