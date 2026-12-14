"""Builds listings.md and listings.csv from the data below, and checks
Etsy's limits: title <= 140 characters, exactly 13 tags, each tag <= 20 characters.

Run: python3 etsy/build_listings.py
"""
import csv
import pathlib
import sys

HERE = pathlib.Path(__file__).parent

# ---- Shared description blocks -------------------------------------------

DIGITAL = (
    "INSTANT DIGITAL DOWNLOAD\n"
    "This is a digital product. Nothing will be shipped. Your files are ready "
    "to download right after purchase from Purchases and Reviews in your Etsy account."
)
PRINT = (
    "HOW TO PRINT\n"
    "Print at home or at any print shop. Sizes included: A4 and US Letter. "
    "Use matte paper of 120 gsm or heavier for the best result. Colours can look "
    "slightly different on paper than on screen."
)
CANVA = (
    "HOW TO EDIT\n"
    "1. Download the PDF and click the template link inside.\n"
    "2. Log in to Canva. A free account is enough; every element used is free.\n"
    "3. Change the Arabic or English text, colours, photos and logo.\n"
    "4. Download as PNG or JPG and post.\n"
    "Arabic text is right-to-left ready, and fonts are free Arabic Canva fonts."
)
GOODNOTES = (
    "HOW TO USE\n"
    "Open the PDF in GoodNotes, Notability, Noteshelf or any PDF annotation app "
    "on iPad or Android tablet. Tabs and page buttons are hyperlinked."
)
TERMS = (
    "TERMS OF USE\n"
    "For personal use, or for your own business if it is a template. "
    "You may not resell, share or redistribute the files or templates. "
    "Because this is a digital file, refunds are not available, but if anything "
    "is wrong with your file, message me and I will fix it."
)
AR_FOOTER = (
    "منتج رقمي، لا يتم شحن أي شيء. التحميل فوري بعد الشراء. "
    "للاستخدام الشخصي أو لعملك الخاص فقط، ويُمنع إعادة البيع أو المشاركة."
)

# Which blocks each product type uses
BLOCKS = {
    "printable": [DIGITAL, PRINT, TERMS],
    "digital-planner": [DIGITAL, GOODNOTES, TERMS],
    "canva": [DIGITAL, CANVA, TERMS],
    "bundle-print": [DIGITAL, PRINT, TERMS],
    "bundle-canva": [DIGITAL, CANVA, TERMS],
}

PLANNER_TAGS_BASE = [
    "ramadan planner", "ramadan printable", "ramadan 2027", "islamic planner",
    "quran tracker", "ramadan journal", "muslim planner", "fasting tracker",
    "ramadan gift", "salah tracker",
]

# ---- Listings -------------------------------------------------------------

L = [
    # ---------------- Ramadan planners ----------------
    dict(
        sku="RP-SAGE", section="Ramadan Planners", type="printable", price=8.99,
        title="Ramadan Planner 2027 Printable, Arabic English Bilingual, Sage Green, Quran Tracker, Salah Tracker, Meal Plan, Undated Islamic Journal",
        tags=PLANNER_TAGS_BASE + ["bilingual planner", "arabic planner", "sage green planner"],
        intro="A calm, bilingual Ramadan planner to help you plan your worship, meals and good deeds for all 30 days. The pages are undated, so you can use it again every year.",
        includes=["30 daily pages: salah, Quran, dhikr, dua, sadaqah and gratitude", "Ramadan goals and intentions page", "30-juz Quran reading tracker", "Weekly suhoor and iftar meal planner", "Grocery list", "Last 10 nights planner", "Eid preparation checklist", "Arabic and English on every page", "A4 and US Letter PDFs"],
        ar="مخطط رمضان ثنائي اللغة بالعربية والإنجليزية، لتنظيم العبادة والوجبات والأعمال الصالحة طوال ٣٠ يومًا. صفحات غير مؤرخة يمكن استخدامها كل عام.",
    ),
    dict(
        sku="RP-NAVY", section="Ramadan Planners", type="printable", price=8.99,
        title="Ramadan Planner 2027 Printable, Navy and Gold, Arabic English, Daily Quran and Salah Tracker, Ramadan Journal, Islamic Printable PDF",
        tags=PLANNER_TAGS_BASE + ["bilingual planner", "navy gold planner", "arabic planner"],
        intro="The same complete bilingual Ramadan planner in an elegant navy and gold design. Plan your worship, meals and good deeds for all 30 days.",
        includes=["30 daily pages: salah, Quran, dhikr, dua, sadaqah and gratitude", "Ramadan goals and intentions page", "30-juz Quran reading tracker", "Weekly suhoor and iftar meal planner", "Grocery list", "Last 10 nights planner", "Eid preparation checklist", "A4 and US Letter PDFs"],
        ar="مخطط رمضان كامل بتصميم كحلي وذهبي أنيق، بالعربية والإنجليزية.",
    ),
    dict(
        sku="RP-BLUSH", section="Ramadan Planners", type="printable", price=8.99,
        title="Ramadan Planner for Women 2027, Blush Pink Printable, Arabic English Muslimah Journal, Quran Tracker, Self Care and Meal Planner",
        tags=["ramadan planner", "muslimah planner", "ramadan for women", "ramadan printable", "ramadan 2027", "islamic planner", "quran tracker", "ramadan journal", "self care planner", "pink planner", "ramadan gift", "bilingual planner", "muslim women gift"],
        intro="A bilingual Ramadan planner made for women, with space for worship, self-care, family meals and the days you are not fasting.",
        includes=["30 daily pages with salah, Quran, dhikr and gratitude", "Self-care and rest days tracker", "Days to make up (qada) fasting tracker", "Family iftar meal planner and grocery list", "Last 10 nights planner", "Eid checklist", "A4 and US Letter PDFs"],
        ar="مخطط رمضان للمرأة المسلمة بالعربية والإنجليزية، مع متابعة العبادة والعناية بالنفس وقضاء الصيام.",
    ),
    dict(
        sku="RP-DIGITAL", section="Ramadan Planners", type="digital-planner", price=12.99,
        title="Digital Ramadan Planner 2027 for GoodNotes and iPad, Hyperlinked Arabic English Islamic Planner, Quran Tracker, Daily Ramadan Journal",
        tags=["digital planner", "goodnotes planner", "ipad planner", "ramadan planner", "digital ramadan", "ramadan 2027", "islamic planner", "quran tracker", "hyperlinked planner", "ramadan journal", "muslim planner", "notability planner", "bilingual planner"],
        intro="Plan Ramadan on your iPad or tablet. Tap the tabs to jump to any day, write with your pencil, and keep everything in one place.",
        includes=["Hyperlinked PDF with tabs for all 30 days", "Daily worship, Quran and gratitude pages", "Quran 30-juz tracker", "Meal planner and grocery list", "Last 10 nights and Eid pages", "Arabic and English", "Works in GoodNotes, Notability and Noteshelf"],
        ar="مخطط رمضان رقمي للآيباد مع روابط تفاعلية، يعمل على GoodNotes وNotability.",
    ),
    dict(
        sku="RK-ACTIVITY", section="Ramadan Planners", type="printable", price=6.99,
        title="Kids Ramadan Activity Pack Printable, Ramadan Worksheets for Kids, Coloring Pages, Good Deeds Tracker, Arabic English Islamic Activities",
        tags=["kids ramadan", "ramadan activities", "ramadan for kids", "islamic kids", "ramadan coloring", "muslim kids", "ramadan worksheets", "good deeds chart", "ramadan printable", "kids activity pack", "arabic for kids", "eid activities", "ramadan homeschool"],
        intro="Keep children busy and learning during Ramadan with 25 printable pages of colouring, puzzles and a daily good deeds tracker.",
        includes=["25 printable pages", "Ramadan colouring pages", "Word search and maze puzzles", "30-day good deeds tracker", "My first fast certificate", "Eid card to colour", "Arabic and English", "A4 and US Letter PDFs"],
        ar="حقيبة أنشطة رمضان للأطفال: تلوين وألغاز وجدول الأعمال الصالحة وشهادة أول صيام.",
    ),
    dict(
        sku="RK-DEEDS", section="Ramadan Planners", type="printable", price=2.99,
        title="Ramadan Good Deeds Chart for Kids, Printable 30 Day Ramadan Calendar, Kids Reward Chart, Islamic Printable, Arabic English",
        tags=["good deeds chart", "ramadan calendar", "kids ramadan", "reward chart", "ramadan for kids", "ramadan printable", "islamic kids", "muslim kids", "ramadan countdown", "kids chore chart", "ramadan 2027", "ramadan activities", "eid countdown"],
        intro="A simple 30-day chart that turns Ramadan into a daily good-deeds challenge for children. Print it, stick it on the fridge, and add a sticker every day.",
        includes=["30-day good deeds chart in 3 colours", "Page of 60 good-deed ideas", "Arabic and English", "A4 and US Letter PDFs"],
        ar="جدول الأعمال الصالحة للأطفال لمدة ٣٠ يومًا في رمضان.",
    ),
    dict(
        sku="RT-QURAN", section="Ramadan Planners", type="printable", price=3.99,
        title="Quran Tracker Printable, 30 Juz Khatam Tracker, Ramadan Quran Reading Plan, Islamic Printable, Quran Journal Page, Arabic English",
        tags=["quran tracker", "khatam tracker", "quran journal", "juz tracker", "ramadan printable", "quran reading", "islamic printable", "ramadan planner", "muslim gift", "quran planner", "ramadan 2027", "hifz tracker", "islamic journal"],
        intro="Finish the Quran this Ramadan. Track every juz and page, and choose a reading plan that fits your day.",
        includes=["30-juz tracker", "604-page tracker", "4 reading plans: 1, 2, 3 or 4 pages a sitting", "Reflections page", "Arabic and English", "A4 and US Letter PDFs"],
        ar="متابعة ختم القرآن: ٣٠ جزءًا و٦٠٤ صفحة مع خطط قراءة مختلفة.",
    ),
    dict(
        sku="RT-MEAL", section="Ramadan Planners", type="printable", price=4.99,
        title="Ramadan Meal Planner Printable, Suhoor and Iftar Menu Planner, Grocery List, Ramadan Recipe Cards, Arabic English Kitchen Printable",
        tags=["meal planner", "ramadan meal plan", "iftar planner", "suhoor planner", "grocery list", "ramadan printable", "recipe cards", "ramadan kitchen", "ramadan 2027", "family meal planner", "islamic printable", "ramadan planner", "menu planner"],
        intro="Plan a month of suhoor and iftar in one afternoon, and shop once a week with the matching grocery lists.",
        includes=["4 weekly suhoor and iftar planners", "Weekly grocery lists", "Iftar guest planner", "Recipe cards", "Pantry checklist", "Arabic and English", "A4 and US Letter PDFs"],
        ar="مخطط وجبات السحور والإفطار مع قوائم التسوق وبطاقات الوصفات.",
    ),
    dict(
        sku="RT-DAILY", section="Ramadan Planners", type="printable", price=2.99,
        title="Ramadan Daily Tracker Printable, One Page Salah Fasting Quran Tracker, Ramadan 2027 Habit Tracker, Islamic Printable, Arabic English",
        tags=["ramadan tracker", "salah tracker", "fasting tracker", "habit tracker", "ramadan printable", "ramadan 2027", "prayer tracker", "quran tracker", "islamic printable", "ramadan planner", "one page planner", "muslim tracker", "ramadan checklist"],
        intro="Everything on one page: tick off salah, fasting, Quran and dhikr for all 30 days and see your whole month at a glance.",
        includes=["One-page 30-day tracker in 3 colours", "Arabic and English", "A4 and US Letter PDFs"],
        ar="صفحة واحدة لمتابعة الصلاة والصيام والقرآن والأذكار طوال الشهر.",
    ),
    dict(
        sku="EID-TAGS", section="Ramadan Planners", type="printable", price=4.99,
        title="Eid Mubarak Gift Tags Printable, Eid Favor Tags, Arabic English Eid Labels, Eid Gift Bag Tags, Eidi Tags, Ramadan Kareem Tags",
        tags=["eid gift tags", "eid mubarak", "eid printable", "eid favor tags", "eidi tags", "ramadan kareem", "eid labels", "eid party", "eid decorations", "gift tags", "eid gifts", "islamic printable", "arabic gift tags"],
        intro="Finish your Eid gifts and treat bags with printable tags in Arabic and English. Print, cut, and tie.",
        includes=["24 tag designs, Arabic and English", "Round and rectangle shapes", "Blank tags to write names on", "A4 and US Letter PDFs"],
        ar="بطاقات هدايا العيد بالعربية والإنجليزية للطباعة.",
    ),
    dict(
        sku="EID-CARD", section="Ramadan Planners", type="printable", price=3.99,
        title="Eid Mubarak Card Printable, Arabic Calligraphy Eid Greeting Card, Folded Eid Card, Instant Download, Eid al Fitr Card, Islamic Card",
        tags=["eid card", "eid mubarak card", "eid printable", "arabic calligraphy", "eid al fitr", "islamic card", "eid greeting card", "printable card", "eid mubarak", "muslim card", "eid gifts", "ramadan kareem", "folded card"],
        intro="Elegant Eid Mubarak cards with Arabic calligraphy. Print as a folded card or a flat card for family, teachers and friends.",
        includes=["6 card designs", "Folded 5x7 inch and flat A6 versions", "Matching envelope liners", "PDF and JPG files"],
        ar="بطاقات تهنئة العيد بخط عربي، جاهزة للطباعة.",
    ),
    dict(
        sku="R-BUNDLE", section="Bundles", type="bundle-print", price=24.99,
        title="Ramadan Planner Bundle 2027, Complete Ramadan Printable Set, Quran Tracker, Kids Activities, Meal Planner, Eid Tags, Arabic English",
        tags=["ramadan bundle", "ramadan planner", "ramadan printable", "ramadan 2027", "kids ramadan", "quran tracker", "meal planner", "eid gift tags", "islamic planner", "ramadan journal", "ramadan gift", "muslim planner", "bilingual planner"],
        intro="Everything for Ramadan and Eid in one download, for less than buying each set separately.",
        includes=["Ramadan Planner in all 3 colours", "Kids Ramadan Activity Pack", "Good Deeds Chart", "Quran Tracker", "Meal Planner", "Eid Gift Tags and Eid Cards", "A4 and US Letter PDFs"],
        ar="باقة رمضان الكاملة: المخطط والأنشطة ومتابعة القرآن والوجبات وبطاقات العيد.",
    ),
    # ---------------- Arabic Canva templates ----------------
    dict(
        sku="CT-RAMADAN-IG", section="Arabic Canva Templates", type="canva", price=14.99,
        title="Arabic Ramadan Instagram Templates for Canva, 30 Ramadan Kareem Posts for Business, Editable Arabic Social Media Templates",
        tags=["arabic templates", "ramadan instagram", "canva templates", "ramadan kareem", "arabic instagram", "ramadan social media", "instagram templates", "arabic canva", "business templates", "ramadan posts", "social media kit", "editable templates", "ramadan marketing"],
        intro="Post every day of Ramadan without designing from scratch. 30 Arabic Instagram posts ready for your brand colours, logo and offers.",
        includes=["30 Instagram post templates, 1080x1350", "Ramadan Kareem, iftar offers, last 10 nights and Eid posts", "Arabic text, with English versions included", "Uses only free Canva elements and free Arabic fonts", "PDF with template link and how-to guide"],
        ar="٣٠ تصميم إنستغرام لرمضان بالعربية، قابلة للتعديل على كانفا لعلامتك التجارية.",
    ),
    dict(
        sku="CT-RAMADAN-STORY", section="Arabic Canva Templates", type="canva", price=11.99,
        title="Arabic Ramadan Instagram Story Templates Canva, 20 Editable Ramadan Stories for Business, Ramadan Kareem Story Pack, Arabic Social Media",
        tags=["instagram stories", "ramadan stories", "arabic templates", "canva templates", "ramadan kareem", "story templates", "arabic instagram", "ramadan marketing", "arabic canva", "business stories", "social media kit", "editable templates", "ramadan social media"],
        intro="20 Ramadan story templates in Arabic for countdowns, iftar timings, offers and Eid greetings. Edit in Canva in minutes.",
        includes=["20 story templates, 1080x1920", "Iftar and suhoor time stories", "Offer, countdown and Eid stories", "Arabic text, with English versions included", "Free Canva elements only", "PDF with template link"],
        ar="٢٠ قالب ستوري لرمضان بالعربية، قابلة للتعديل على كانفا.",
    ),
    dict(
        sku="CT-EID-BIZ", section="Arabic Canva Templates", type="canva", price=9.99,
        title="Eid Mubarak Templates for Business, Arabic Eid Greeting Post Canva, Eid al Fitr and Eid al Adha Instagram Posts, Editable Arabic Templates",
        tags=["eid mubarak post", "eid templates", "arabic templates", "canva templates", "eid al fitr", "eid al adha", "eid instagram", "business greeting", "arabic canva", "eid social media", "eid card template", "editable templates", "arabic instagram"],
        intro="Send your customers a professional Eid greeting. 15 Arabic posts and stories for Eid al-Fitr and Eid al-Adha.",
        includes=["10 posts and 5 stories", "Eid al-Fitr and Eid al-Adha designs", "Space for your logo and company name", "Arabic and English", "Free Canva elements only", "PDF with template link"],
        ar="تهاني العيد للشركات: منشورات وستوري لعيد الفطر وعيد الأضحى بالعربية.",
    ),
    dict(
        sku="CT-SALON", section="Arabic Canva Templates", type="canva", price=19.99,
        title="Arabic Instagram Templates for Beauty Salon, 50 Canva Posts for Salon and Spa, Editable Arabic English Beauty Social Media Templates",
        tags=["salon instagram", "beauty templates", "arabic templates", "canva templates", "salon marketing", "spa templates", "nail salon posts", "arabic instagram", "beauty social media", "hair salon", "arabic canva", "instagram templates", "editable templates"],
        intro="50 Arabic and English Instagram posts for salons, spas and beauty studios: services, prices, offers, before and after, and reviews.",
        includes=["40 posts and 10 stories", "Price list, offer, booking and review designs", "Arabic and English versions", "Free Canva elements only", "PDF with template link"],
        ar="٥٠ تصميم إنستغرام لصالونات التجميل والسبا بالعربية والإنجليزية.",
    ),
    dict(
        sku="CT-MENU", section="Arabic Canva Templates", type="canva", price=16.99,
        title="Arabic Restaurant Menu Template Canva, Bilingual Arabic English Menu, Cafe Menu Board, Printable Food Menu, Editable Menu Design",
        tags=["menu template", "arabic menu", "restaurant menu", "cafe menu", "canva menu", "bilingual menu", "food menu", "menu design", "arabic templates", "editable menu", "printable menu", "menu board", "ramadan menu"],
        intro="Bilingual Arabic and English menus for restaurants and cafes, ready to print or share on WhatsApp and Instagram.",
        includes=["8 menu layouts: A4, A3, tall and square", "Ramadan iftar menu version", "Arabic and English side by side", "Free Canva elements only", "PDF with template link"],
        ar="قوالب منيو للمطاعم والمقاهي بالعربية والإنجليزية، للطباعة أو للنشر.",
    ),
    dict(
        sku="CT-REALESTATE", section="Arabic Canva Templates", type="canva", price=19.99,
        title="Real Estate Instagram Templates Arabic English, 40 Canva Posts for Property Agents, Just Listed, Open House, Dubai Real Estate Social Media",
        tags=["real estate posts", "realtor templates", "arabic templates", "canva templates", "just listed", "open house", "property marketing", "real estate agent", "arabic instagram", "dubai real estate", "instagram templates", "real estate canva", "editable templates"],
        intro="40 bilingual posts for property agents: just listed, just sold, open house, off-plan launches, and market tips.",
        includes=["30 posts and 10 stories", "Listing, sold, open house and off-plan designs", "Arabic and English", "Free Canva elements only", "PDF with template link"],
        ar="٤٠ تصميم إنستغرام للوسطاء العقاريين بالعربية والإنجليزية.",
    ),
    dict(
        sku="CT-STORIES", section="Arabic Canva Templates", type="canva", price=12.99,
        title="Arabic Instagram Story Templates Canva, 40 Editable Stories for Small Business, Arabic Quote, Offer, Poll and Q&A Stories",
        tags=["arabic stories", "instagram stories", "arabic templates", "canva templates", "story templates", "small business", "arabic instagram", "arabic quotes", "arabic canva", "social media kit", "editable templates", "business stories", "instagram templates"],
        intro="40 everyday Arabic story templates for any small business: offers, new arrivals, polls, Q&A, quotes and announcements.",
        includes=["40 story templates, 1080x1920", "Offer, poll, Q&A, quote and announcement designs", "Arabic text, with English versions included", "Free Canva elements only", "PDF with template link"],
        ar="٤٠ قالب ستوري يومي بالعربية لأي مشروع صغير.",
    ),
    dict(
        sku="C-BUNDLE", section="Bundles", type="bundle-canva", price=29.99,
        title="Ramadan Business Kit, Arabic Canva Templates Bundle, Ramadan Instagram Posts and Stories, Eid Mubarak Templates, Arabic Social Media",
        tags=["ramadan marketing", "arabic templates", "canva templates", "ramadan instagram", "ramadan kareem", "eid templates", "arabic instagram", "social media kit", "business templates", "arabic canva", "ramadan bundle", "instagram stories", "editable templates"],
        intro="Your whole Ramadan and Eid social media in one kit: 30 posts, 20 stories and 15 Eid greetings, all in Arabic.",
        includes=["Arabic Ramadan Instagram Templates (30 posts)", "Arabic Ramadan Story Templates (20 stories)", "Eid Mubarak Templates for Business (15 designs)", "Free Canva elements only", "PDF with all template links"],
        ar="باقة رمضان للأعمال: ٣٠ منشورًا و٢٠ ستوري و١٥ تهنئة عيد بالعربية.",
    ),
]

# ---- Validation -----------------------------------------------------------

errors = []
skus = set()
for x in L:
    if x["sku"] in skus:
        errors.append(f"{x['sku']}: duplicate sku")
    skus.add(x["sku"])
    if len(x["title"]) > 140:
        errors.append(f"{x['sku']}: title {len(x['title'])} chars")
    if len(x["tags"]) != 13:
        errors.append(f"{x['sku']}: {len(x['tags'])} tags")
    if len(set(x["tags"])) != len(x["tags"]):
        errors.append(f"{x['sku']}: duplicate tags")
    for t in x["tags"]:
        if len(t) > 20:
            errors.append(f"{x['sku']}: tag '{t}' is {len(t)} chars")
if errors:
    print("\n".join(errors))
    sys.exit(1)


def description(x):
    parts = [x["intro"], "WHAT YOU GET\n" + "\n".join("• " + i for i in x["includes"])]
    parts += BLOCKS[x["type"]]
    parts += ["بالعربية\n" + x["ar"] + "\n" + AR_FOOTER]
    return "\n\n".join(parts)


# ---- Output ---------------------------------------------------------------

with open(HERE / "listings.csv", "w", newline="", encoding="utf-8-sig") as f:
    w = csv.writer(f)
    w.writerow(["sku", "section", "price_usd", "title", "tags", "description"])
    for x in L:
        w.writerow([x["sku"], x["section"], f"{x['price']:.2f}", x["title"], ", ".join(x["tags"]), description(x)])

md = ["# Etsy listings: first 20", "",
      "Generated by `build_listings.py`. Edit the data there, then run `python3 etsy/build_listings.py`.",
      "All titles are 140 characters or fewer, and each listing has 13 tags of 20 characters or fewer.", ""]
for n, x in enumerate(L, 1):
    md += [f"## {n}. {x['sku']} · {x['section']} · ${x['price']:.2f}", "",
           "**Title**", "", "```", x["title"], "```", "",
           "**Tags** (paste one at a time)", "", "```", ", ".join(x["tags"]), "```", "",
           "**Description**", "", "```", description(x), "```", ""]
(HERE / "listings.md").write_text("\n".join(md), encoding="utf-8")
print(f"OK: {len(L)} listings written")
