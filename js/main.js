/* ============================================================
   MOHAMED KAMEL — luxury motion & interaction layer
   ============================================================ */
(function () {
  'use strict';
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Preloader ---------- */
  window.addEventListener('load', () => {
    setTimeout(() => document.getElementById('preloader')?.classList.add('is-done'), 600);
  });

  /* ---------- Year ---------- */
  const yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- Nav: scroll state + progress ---------- */
  const nav = document.getElementById('nav');
  const progress = document.getElementById('scrollProgress');
  const hero = document.getElementById('hero');

  function onScroll() {
    const y = window.scrollY;
    const heroH = hero ? hero.offsetHeight - 90 : 600;
    nav.classList.toggle('is-scrolled', y > heroH);
    const max = document.body.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  function closeMenu() {
    links.classList.remove('is-open');
    nav.classList.remove('is-menu-open');
    toggle.setAttribute('aria-expanded', 'false');
  }
  toggle?.addEventListener('click', () => {
    const open = links.classList.toggle('is-open');
    nav.classList.toggle('is-menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  });
  links?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && links?.classList.contains("is-open")) {
      closeMenu();
      toggle?.focus();
    }
  });

  /* ---------- Scroll reveal ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReduced) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          // gentle stagger for grouped items
          const delay = e.target.dataset.delay || (i % 6) * 70;
          setTimeout(() => e.target.classList.add('is-in'), delay);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-in'));
  }

  /* ---------- Animated counters ---------- */
  function animateCount(el) {
    const target = parseFloat(el.dataset.count);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const dur = 1800;
    const start = performance.now();
    function tick(now) {
      const p = Math.max(0, Math.min((now - start) / dur, 1));
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  const counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window) {
    const co = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          if (prefersReduced) {
            const el = e.target;
            el.textContent = (el.dataset.prefix || '') + el.dataset.count + (el.dataset.suffix || '');
          } else animateCount(e.target);
          co.unobserve(e.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(el => co.observe(el));
  }

  /* ---------- Parallax ---------- */
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  if (!prefersReduced && parallaxEls.length) {
    let ticking = false;
    function parallax() {
      const vh = window.innerHeight;
      parallaxEls.forEach(el => {
        const speed = parseFloat(el.dataset.parallax);
        const rect = el.getBoundingClientRect();
        const offset = (rect.top + rect.height / 2 - vh / 2);
        el.style.transform = `translate3d(0, ${(-offset * speed).toFixed(1)}px, 0)`;
      });
      ticking = false;
    }
    window.addEventListener('scroll', () => {
      if (!ticking) { requestAnimationFrame(parallax); ticking = true; }
    }, { passive: true });
    parallax();
  }

  /* ---------- Magnetic buttons ---------- */
  if (!prefersReduced && window.matchMedia('(pointer:fine)').matches) {
    document.querySelectorAll('.magnetic').forEach(btn => {
      const strength = 0.35;
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        btn.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }

  /* ---------- Developer cards ---------- */
  // Project data checked 28 December 2026. "until" lines disappear by themselves on that date.
  const developers = [
    { name: 'Emaar', pos: 'Master Developer', positioning: 'The benchmark for iconic, large-scale destinations.', community: 'Downtown Dubai, Dubai Hills, Dubai Creek Harbour.', thesis: 'Blue-chip stability with consistent capital appreciation and liquidity.',
      launches: [
        {n:'Valia', a:'Dubai Creek Harbour', t:'Apartments', price:'On request'},
        {n:'Avarra by Palace', a:'Business Bay', t:'1–4 BR apartments & 6 BR penthouses', price:'From AED 2.7M', plan:'90/10', ho:'Q2 2031', details:['Plan: 10% on booking · 80% during construction · 10% on handover', 'Palace-branded residences by Emaar in Business Bay', 'Sizes ~828–4,226 sq ft']},
        {n:'The Heights Country Club & Wellness', a:'Dubai South / Expo corridor', t:'3–5 BR villas', price:'From AED 6.76M', plan:'10/70/20', ho:'2030', details:['Plan: 10% on booking · 70% during construction · 20% on handover', 'Price shown is for the Salva villas', 'Wellness-led community with a country club']},
        {n:'Address Residences at Dubai Creek Harbour', a:'Dubai Creek Harbour', t:'1–3 BR branded apartments & townhouses', price:'From AED 2.0M', plan:'80/20', ho:'Q1 2029', details:['Plan: 10% on booking · 70% during construction · 20% on handover', 'Address-branded, hotel-serviced residences', 'Ask Mohamed for the units still available']},
        {n:'Grand Polo Club & Resort', a:'Dubai Investment Park 2', t:'3–4 BR townhouses & 3–5 BR villas', price:'On request', plan:'10/70/20', ho:'Q3 2029', details:['Plan: 10% on booking · 70% during construction · 20% on handover', 'Prices differ widely between phases, from townhouses to large villas', 'Community built around polo fields, stables and a clubhouse']} ] },
    { name: 'Nakheel', pos: 'Iconic Waterfront', positioning: 'Creator of Dubai’s most iconic man-made destinations.', community: 'Palm Jumeirah, Palm Jebel Ali, Dubai Islands.', thesis: 'Landmark waterfront communities with enduring global prestige.',
      launches: [
        {n:'Palm Springs — Phase 2', a:'Next to Palm Jebel Ali', t:'3–4 BR townhouses', price:'From AED 3.89M', plan:'60/40', ho:'Q4 2030', details:['AED 50,000 expression of interest · 10% on booking', 'The first release of 977 homes sold out in November 2026', 'Built around Canyon Park with 35+ km of trails']},
        {n:'Palm Central Private Residences', a:'Palm Jebel Ali', t:'1–5 BR apartments, townhouses & penthouses', price:'From AED 2.5M', plan:'70/30 · 60/40', ho:'Q4 2030', details:['20% on booking · 70/30 for 1–2 BR, 60/40 for larger homes', 'New release of 216 homes, November 2026', 'Overlooking the Cove waterway']},
        {n:'Palm Jebel Ali — Frond J', a:'Palm Jebel Ali', t:'5–6 BR beachfront villas', price:'From AED 26.03M', plan:'70/30', ho:'Q1 2030', details:['Plan: 20% on booking · 50% during construction · 30% on handover', 'Beach Collection villas with direct beach access', 'Ask Mohamed for the units still available']},
        {n:'Bay Estate', a:'Dubai Islands', t:'3–4 BR townhouses & villas', price:'From AED 5.9M', plan:'60/40', ho:'Q1 2031', details:['20% on booking · 60/40 plan', 'Gated waterfront community unveiled in October 2026']} ] },
    { name: 'Meraas', pos: 'Lifestyle Master Developer', positioning: 'Creator of Dubai’s most vibrant lifestyle destinations.', community: 'City Walk, Bluewaters, Design District (d3), Port de La Mer, La Mer.', thesis: 'Destination-led communities with strong rental demand and a lasting lifestyle premium.',
      launches: [
        {n:'Nad Al Sheba Gardens — Phase 12', a:'Nad Al Sheba', t:'4–5 BR villas', price:'From AED 13.7M', plan:'60/40', ho:'Q2 2030', details:['20% on booking · 60/40 plan', '97 villas in this phase']},
        {n:'Solaya', a:'La Mer, Jumeirah', t:'2–5 BR waterfront residences', price:'From AED 16.56M', plan:'60/40', ho:'Q2 2030', details:['20% on booking · 60/40 plan', '4-bed average AED 35.8M · 5-bed average AED 54.7M', 'Private seafront address on La Mer, Jumeirah']} ] },
    { name: 'DAMAC', pos: 'Luxury Lifestyle', positioning: 'Branded, design-led communities and master-planned waterfront living.', community: 'DAMAC Islands, DAMAC Lagoons, DAMAC Riverside, DAMAC Hills.', thesis: 'High-recognition brand with strong volume, lifestyle amenities and investor liquidity.',
      launches: [
        {n:'DAMAC Lilac', a:'DAMAC Hills', t:'Studios, 1 BR & 2–3 BR townhouses', price:'From AED 724K', plan:'50/50', ho:'Q2 2030', details:[{s:'DLD fee waiver (4%) on qualifying homes, bookings to 31 Dec 2026', until:'2027-01-01'}, '288 homes in the DAMAC Hills golf community', 'Some homes have golf-course views']},
        {n:'DAMAC Islands 2', a:'Dubailand', t:'4–6 BR townhouses & villas', price:'From AED 3.33M', plan:'75/25', ho:'Q2 2030', details:['Resort-themed island community', 'Handover varies by cluster, to late 2030']},
        {n:'DAMAC Safa Gate', a:'Al Safa, Sheikh Zayed Road', t:'1–3 BR apartments', price:'From AED 2.19M', plan:'70/30', ho:'Q4 2029', details:['Tower on Sheikh Zayed Road near Safa Park']},
        {n:'DAMAC Riverside Views', a:'Dubai Investment Park', t:'1–2 BR waterfront apartments', price:'From AED 1.37M', plan:'', ho:'Q1 2029', details:['Apartments along a man-made river', 'Ask Mohamed for the current payment plan']} ] },
    { name: 'Binghatti', pos: 'Branded Residences', positioning: 'Bold design and globally recognised brand partnerships.', community: 'Business Bay, JVC, Dubai Silicon Oasis.', thesis: 'High-velocity launches with attractive entry points and yields.',
      launches: [
        {n:'The Arts District', a:'Al Rowaiyah First', t:'Studios, 1–2 BR apartments', price:'From AED 510K', plan:'60/40', ho:'Q2 2029', details:['Studio from AED 510K · 1-bed from AED 827K · 2-bed from AED 1.37M', 'New phase opened in December 2026', 'Near Academic City and Dubai Silicon Oasis']},
        {n:'Tilal Binghatti', a:'Al Rowaiyah First', t:'4–7 BR villas', price:'From AED 4.2M', plan:'60/40', ho:'Q2 2028', details:['4-bed from AED 4.2M · 5-bed from AED 5.1M · 6-bed from AED 6.9M', 'Binghatti’s villa community']},
        {n:'Binghatti City (Mercedes-Benz Places)', a:'Nad Al Sheba / Meydan', t:'Studios–5 BR apartments', price:'From AED 1.6M', plan:'70/30', ho:'', details:['Mercedes-Benz branded district']},
        {n:'Binghatti Wraith', a:'Al Jaddaf', t:'Studios, 1–2 BR apartments', price:'From AED 799,999', plan:'50/50', ho:'Q4 2027', details:['1-bed from AED 1.3M · 2-bed from AED 2.1M']},
        {n:'Binghatti Aquarise', a:'Business Bay', t:'1–2 BR apartments', price:'From AED 2.0M', plan:'70/30', ho:'Q2 2027', details:['Waterfront tower on the Dubai Water Canal, Business Bay']} ] },
    { name: 'Modon', pos: 'Destination Developer', positioning: 'Visionary lifestyle and waterfront destinations.', community: 'Hudayriyat Island and emerging Abu Dhabi fronts.', thesis: 'Early-cycle entry into landmark Abu Dhabi developments.',
      launches: [
        {n:'Seed Residences', a:'AlMarkaz ADGM, Abu Dhabi', t:'1–3 BR apartments & 4 BR penthouses', price:'From AED 2.1M', plan:'40/60', ho:'Q1 2031', details:['40-storey freehold tower in the ADGM financial district', 'Resale allowed after 20% is paid']},
        {n:'Hudayriyat Golf Estates', a:'Hudayriyat Island, Abu Dhabi', t:'6 BR golf mansions (final homes)', price:'From AED 26.6M', plan:'40/60', ho:'Q3 2030', details:['Smaller homes in the first release are largely sold', 'UAE’s first island golf community — 18-hole championship course']} ] },
    { name: 'Sobha Realty', pos: 'Luxury Craftsmanship', positioning: 'Premium, meticulously crafted communities with in-house construction.', community: 'Sobha Hartland, Hartland II, Sobha One, Siniya Island.', thesis: 'Quality-led developer with a strong handover record and lasting value retention.',
      launches: [
        {n:'Sobha Central', a:'Sheikh Zayed Road', t:'1–3 BR apartments', price:'From AED 1.7M', plan:'60/40', ho:'Q4 2029', details:['Metro-adjacent, sea/skyline views, Golden Visa eligible', 'The Pinnacle tower is due in December 2030']},
        {n:'Sobha Solis', a:'Dubai Motor City', t:'1–3 BR furnished apartments', price:'From AED 2.0M', plan:'60/40', ho:'Q4 2027', details:['Fully furnished homes']},
        {n:'Sobha Aquamont', a:'Downtown Umm Al Quwain', t:'1–2 BR apartments & 3 BR duplexes', price:'From AED 1.11M', plan:'20/40/40', ho:'Q2 2028', details:['Plan: 20% on booking · 40% during construction · 40% on handover', 'Freehold beachfront at an accessible entry point']} ] },
    { name: 'Aldar', pos: 'Abu Dhabi Leader', positioning: 'Abu Dhabi’s premier master developer.', community: 'Yas Island, Saadiyat, Al Reem Island.', thesis: 'Capital-city exposure with strong fundamentals and end-user depth.',
      launches: [
        {n:'The Grounds', a:'Near Dubai Silicon Oasis & Nad Al Sheba', t:'3–4 BR townhouses, twin villas & villas', price:'From AED 2.9M', plan:'60/40', ho:'Q1 2031', details:['Plan: 5% on booking · 55% during construction · 40% on handover', 'Aldar’s largest Dubai community — almost 12,000 homes planned', '1,575 homes sold by 22 December 2026', 'Planned link to the Metro Blue Line']},
        {n:'The Canopies Sanctuary', a:'Yas Island, Abu Dhabi', t:'Studio–3 BR apartments', price:'From AED 1.66M', plan:'55/45', ho:'Q1 2031', details:['Plan: 5% on booking · 50% during construction · 45% on handover', '388 homes across three buildings']},
        {n:'Fahid Beach Residences', a:'Fahid Island, Abu Dhabi', t:'1–4 BR apartments, duplexes & penthouses', price:'On request', plan:'', ho:'2029', details:['Beachfront homes between Saadiyat and Yas Islands', 'Ask Mohamed for the units still available']} ] },
    { name: 'Imtiaz', pos: 'Boutique Luxury', positioning: 'Fully-furnished, design-led boutique developments.', community: 'Sheikh Zayed Road, Dubai Islands, Meydan, JVC.', thesis: 'Turnkey product engineered for short-stay yield.',
      launches: [
        {n:'Chavelle', a:'Meydan Horizon (MBR City)', t:'Furnished 1–3 BR apartments, duplexes & penthouses', price:'From AED 2.1M', plan:'40/60', ho:'Q1 2029', details:['Launched in December 2026', '139 fully furnished homes over 25 storeys']},
        {n:'Sea Cliff', a:'Dubai Islands', t:'Furnished 1–3 BR apartments', price:'From AED 2.22M', plan:'50/50', ho:'2028', details:['Dubai Islands beachfront']} ] },
    { name: 'Omniyat', pos: 'Ultra-Luxury', positioning: 'Architecturally daring, collectible waterfront residences.', community: 'Business Bay, Palm Jumeirah, Marasi Bay.', thesis: 'Scarcity-driven trophy assets with strong international demand.',
      launches: [
        {n:'The Alba Residences', a:'Palm Jumeirah', t:'Ultra-luxury 2–4 BR apartments', price:'From AED 18.2M', plan:'5/55/40', ho:'Q3 2028', details:['Plan: 5% on booking · 55% during construction · 40% on handover', 'Dorchester Collection branding & service', 'Beachfront Palm Jumeirah frontage']},
        {n:'Vela Viento', a:'Marasi Bay, Business Bay', t:'Apartments, duplexes & penthouses', price:'On request', plan:'5/55/40', ho:'2027', details:['Plan: 5% on booking · 55% during construction · 40% on handover', 'Limited edition of 92 residences']} ] },
    { name: 'Beyond by Omniyat', pos: 'Premium Lifestyle', positioning: 'Design-forward living from a celebrated luxury house.', community: 'Dubai Maritime City & City of Arabia waterfronts.', thesis: 'Branded waterfront product positioned for premium resale.',
      launches: [
        {n:'Shione', a:'Dubai Islands', t:'1–3 BR apartments & 3–4 BR duplexes', price:'From AED 2.59M', plan:'50/50', ho:'Q4 2030', details:['Launched in November 2026', '603 homes in two buildings']},
        {n:'Arancia Yards — Phase 2', a:'City of Arabia, Dubailand', t:'1–3 BR apartments & townhouses', price:'From AED 1.52M', plan:'10/40/50', ho:'Q2 2029', details:['Plan: 10% on booking · 40% during construction · 50% on handover', 'Car-free Mediterranean community, lagoons & 2km+ trails']},
        {n:'Kanyon', a:'Dubai Maritime City', t:'2 BR waterfront apartments', price:'From AED 3.89M', plan:'50/50', ho:'', details:['Plan: 50% during construction · 50% on handover']},
        {n:'Talea by Beyond', a:'Dubai Maritime City (Forest District)', t:'2 BR waterfront apartments', price:'From AED 3.83M', plan:'50/50', ho:'', details:['Plan: 50% during construction · 50% on handover']} ] },
    { name: 'Object 1', pos: 'Modern Living', positioning: 'Contemporary residences with strong value engineering.', community: 'JVC, JVT, Al Furjan, Dubailand.', thesis: 'Accessible price points with compelling rental returns.',
      launches: [
        {n:'1CTRL', a:'Dubailand (DLRC)', t:'1–3 BR semi-furnished apartments', price:'From AED 934K', plan:'40/60', ho:'Q2 2029', details:['Post-handover payment option available']},
        {n:'1WOOD Residence (Phase 2)', a:'Jumeirah Village Circle (JVC)', t:'Studios–2.5 BR apartments', price:'From AED 837K', plan:'20/30/50', ho:'Q4 2027', details:['Plan: 20% on booking · 30% during construction · 50% on handover', 'Post-handover payment option available']} ] },
    { name: 'Ellington', pos: 'Design-Led Boutique', positioning: 'Dubai’s leading design-led boutique developer, known for craftsmanship and detail.', community: 'Dubai Islands, Jumeirah Islands, Meydan, Business Bay, JVC.', thesis: 'Design-driven product with strong end-user appeal, premium resale and investor-friendly plans.',
      launches: [
        {n:'The Meriva Collection', a:'Dubai Islands', t:'1–3 BR beachfront apartments', price:'From AED 2.96M', plan:'70/30', ho:'2030–2031', details:['Ellington’s first hospitality-led beachfront destination with on-site hotel']},
        {n:'Everly Place', a:'Meydan Horizon (MBR City)', t:'1–3 BR apartments', price:'From AED 2.05M', plan:'20/50/30', ho:'2029–2030', details:['Plan: 20% on booking · 50% during construction · 30% on handover', '209 residences overlooking a crystal lagoon']},
        {n:'Eltiera Views', a:'Jumeirah Islands', t:'1–3 BR apartments & penthouses', price:'From AED 2.12M', plan:'70/30', ho:'Q4 2029', details:['Plan: 20% on booking · 50% during construction · 30% on handover', 'Waterfront island-view residences']} ] },
    { name: 'Select Group', pos: 'Premium Waterfront', positioning: 'Award-winning premium developer of landmark Dubai waterfront residences.', community: 'Dubai Marina, Business Bay, Dubai Maritime City.', thesis: 'Design-led high-rises in prime waterfront districts with strong rental demand and resale liquidity.',
      launches: [
        {n:'Six Senses Residences Dubai Marina', a:'Dubai Marina', t:'2–5 BR branded residences', price:'On request', plan:'15/25/60', ho:'2029', details:['Plan: 15% on booking · 25% during construction · 60% on handover', 'Wellness-led branded living in the heart of Dubai Marina']} ] },
    { name: 'Zaya', pos: 'Nature-Infused Luxury', positioning: 'The visionary team behind the iconic, nature-infused Al Barari — creators of green, low-density luxury communities.', community: 'Sheikh Zayed Road South, Jebel Ali Village / Saih Shuaib.', thesis: 'Ultra-luxury, greenery-led master communities with scarcity value and strong end-user appeal.',
      launches: [
        {n:'Lunaya by Zaya', a:'Jebel Ali Village / Saih Shuaib', t:'4–5 BR townhouses & villas', price:'On request', plan:'40/60', ho:'2029', details:['Low-density green community around a swimmable lagoon', 'Villas complete in phases during 2029']} ] },
    { name: 'H&H', pos: 'Ultra-Luxury & Hospitality', positioning: 'Dubai luxury real-estate and hospitality developer (est. 2007), partnering with world-class hotel brands on branded residences.', community: 'DIFC, Jumeirah, Sheikh Zayed Road, Mohammed Bin Rashid City.', thesis: 'Internationally branded, architect-led trophy residences with strong prestige and resale demand.',
      launches: [
        {n:'Four Seasons Private Residences', a:'DIFC', t:'Branded luxury residences', price:'On request', plan:'', ho:'2028–2029', details:['Hotel-serviced branded living in Dubai’s financial district', 'About 85% sold']},
        {n:'Rosewood Residences Dubai', a:'Jumeirah', t:'2–5 BR branded apartments', price:'On request', plan:'', ho:'2028–2029', details:['Ultra-luxury living on the Jumeirah coast']},
        {n:'Eden Hills', a:'Mohammed Bin Rashid City', t:'Ultra-luxury villas', price:'On request', plan:'', ho:'', details:['Limited collection of ultra-luxury villas']} ] },
    { name: 'wasl', pos: 'Government-Backed Master Developer', positioning: 'One of Dubai’s largest landlords and master developers — a wasl Asset Management Group company.', community: 'Al Kifaf (Bur Dubai), Wasl Gate, Jumeirah Golf Estates, Al Wasl.', thesis: 'Government-backed, centrally-located communities with reliable demand and strong end-user appeal.',
      launches: [
        {n:'Avenue Park Towers II', a:'Al Kifaf, Bur Dubai', t:'1–4 BR apartments', price:'From AED 1.9M', plan:'', ho:'Q2 2030', details:['Beside Zabeel Park in central Dubai']},
        {n:'South Garden', a:'Wasl Gate', t:'Studio–3 BR apartments', price:'On request', plan:'', ho:'2028', details:['Green community at Wasl Gate near Ibn Battuta Mall & metro']},
        {n:'Ashwood Estates', a:'Jumeirah Golf Estates', t:'4–6 BR ultra-luxury villas', price:'On request', plan:'', ho:'Q4 2028', details:['Few villas remain in this collection']} ] }
  ];
  const grid = document.getElementById('devsGrid');
  if (grid) {
    const LOGO = {
      'Emaar':'emaar.com','Omniyat':'omniyat.com',
      'Binghatti':'binghatti.com','DAMAC':'damacproperties.com','Aldar':'aldar.com','Modon':'modon.ae',
      'Nakheel':'nakheel.com',
      'Ellington':'ellingtonproperties.ae',
      'Sobha Realty':'sobharealty.com','Meraas':'meraas.com',
      'Imtiaz':'imtiazdevelopments.com'
    };
    const FILE = {
      'Emaar':'assets/logos/emaar.png',
      'Aldar':'assets/logos/aldar-uppercase.png',
      'H&H':'assets/logos/handh.jpg',
      'Select Group':'assets/logos/selectgroup.png',
      'Zaya':'assets/logos/zaya.jpg',
      'Omniyat':'assets/logos/omniyat.jpg',
      'Modon':'assets/logos/modon.jpg','Nakheel':'assets/logos/nakheel.jpg',
      'Sobha Realty':'assets/logos/sobha.png',
      'Meraas':'assets/logos/meraas.png',
      'Imtiaz':'assets/logos/imtiaz.png',
      'wasl':'assets/logos/wasl.png'
    };
    const dt = (s) => {
      const l = (window.MKi18n && window.MKi18n.current) ? window.MKi18n.current() : 'en';
      if (l === 'en' || !window.DEV_T || !window.DEV_T[l]) return s;
      if (window.DEV_T[l][s]) return window.DEV_T[l][s];
      const T = l === 'ar'
        ? { plan:'الخطة: ', booking:'عند الحجز', build:'أثناء البناء', hand:'عند التسليم', studio:'استوديو من', bed:n => n + ' غرف نوم من' }
        : { plan:'План: ', booking:'при бронировании', build:'в период строительства', hand:'при передаче', studio:'Студия от', bed:n => n + '-спальные от' };
      if (/^Plan: [\d% a-z·]+$/.test(s)) return s.replace('Plan: ', T.plan).replace('on booking', T.booking).replace('during construction', T.build).replace('on handover', T.hand);
      if (/^(Studio|\d-bed) from AED/.test(s)) return s.replace('Studio from', T.studio).replace(/(\d)-bed from/g, (_, n) => T.bed(n));
      return s;
    };
    const locPrice = (p, l) => {
      if (!p) return '';
      if (l === 'en') return p;
      if (p === 'On request') return dt('On request');
      return p.replace(/^From\s+/, dt('From') + ' ');
    };

    function renderDevs() {
      const l = (window.MKi18n && window.MKi18n.current) ? window.MKi18n.current() : 'en';
      grid.innerHTML = '';
      developers.forEach((d, i) => {
        const card = document.createElement('article');
        card.className = 'dev-card reveal';
        card.dataset.delay = (i % 3) * 80;
        card.dataset.dev = d.name;
        const dom = LOGO[d.name];
        const file = FILE[d.name];
        const src = file || (dom ? `https://www.google.com/s2/favicons?domain=${dom}&sz=256` : '');
        const fb = (!file && dom) ? `https://logo.clearbit.com/${dom}?size=160` : '';
        const logo = src
          ? `<div class="dev-card__brand"><img class="dev-card__logo" alt="${d.name}" loading="lazy" src="${src}"`
            + (fb ? ` data-fb="${fb}" onerror="if(this.dataset.fb){this.src=this.dataset.fb;this.dataset.fb='';}else{this.closest('.dev-card__brand').style.display='none';}"`
                  : ` onerror="this.closest('.dev-card__brand').style.display='none'"`)
            + `></div>`
          : '';
        const planWord = dt('plan'), hoWord = dt('Handover');
        const launches = (d.launches || []).slice(0, 5).map(ln => {
          const detail = [
            locPrice(ln.price, l),
            (ln.plan ? (l === 'en' ? ln.plan + ' ' + planWord : planWord + ' ' + ln.plan) : ''),
            (ln.ho ? hoWord + ' ' + ln.ho : '')
          ].filter(Boolean).join('  ·  ');
          const breakdown = (ln.details && ln.details.length)
            ? '<ul class="lx">' + ln.details.filter(x => !x.until || new Date() < new Date(x.until + 'T00:00:00+04:00')).map(x => `<li>${dt(x.s || x)}</li>`).join('') + '</ul>' : '';
          return `<li><span class="ln">${ln.n}</span><span class="la">${dt(ln.a)} &middot; ${dt(ln.t)}</span><span class="lp">${detail}</span>${breakdown}</li>`;
        }).join('');
        const wa = 'https://wa.me/971588801766?text=' +
          encodeURIComponent('Hi Mohamed, please share the latest ' + d.name + ' launches with current prices and payment plans.');
        card.innerHTML = `
          ${logo}
          <div class="dev-card__top">
            <span class="dev-card__name">${d.name.replace(/ (\d+)$/, ' $1')}</span>
            <span class="dev-card__pos">${dt(d.pos)}</span>
          </div>
          <div class="dev-card__body">
            <div class="dev-card__row"><b data-i18n="dev.lbl.positioning">Brand Positioning</b><span>${dt(d.positioning)}</span></div>
            <div class="dev-card__row"><b data-i18n="dev.lbl.community">Community Expertise</b><span>${dt(d.community)}</span></div>
            <div class="dev-card__row"><b data-i18n="dev.lbl.thesis">Investment Thesis</b><span>${dt(d.thesis)}</span></div>
            <div class="dev-card__launches">
              <b data-i18n="dev.lbl.launches">Latest Launches</b>
              <ul>${launches}</ul>
              <p class="dev-card__pricing" data-i18n="dev.pricing">Indicative starting prices &amp; payment plans — confirm the latest with Mohamed. Last checked 28 December 2026.</p>
              <a class="dev-card__wa" href="${wa}" target="_blank" rel="noopener" onclick="event.stopPropagation()" data-i18n="dev.wa">Get latest prices &amp; payment plans &rarr;</a>
            </div>
          </div>
          <span class="dev-card__toggle" data-i18n="dev.toggle">View Launches</span>`;
        card.addEventListener('click', () => card.classList.toggle('is-open'));
        grid.appendChild(card);
      });
      // re-observe newly added reveals
      if ('IntersectionObserver' in window && !prefersReduced) {
        const io2 = new IntersectionObserver((entries) => {
          entries.forEach(e => { if (e.isIntersecting) { setTimeout(() => e.target.classList.add('is-in'), e.target.dataset.delay || 0); io2.unobserve(e.target); } });
        }, { threshold: 0.12 });
        grid.querySelectorAll('.reveal').forEach(el => io2.observe(el));
      } else {
        grid.querySelectorAll('.reveal').forEach(el => el.classList.add('is-in'));
      }
      // apply the active language to the freshly-built developer-card labels
      if (window.MKi18n) window.MKi18n.refresh(grid);
    }

    renderDevs();
    document.addEventListener('mk:langchange', renderDevs);
  }

  /* ---------- Process timeline interactivity ---------- */
  const steps = document.querySelectorAll('.process-step');
  const pProg = document.getElementById('processProgress');
  function setStep(idx) {
    steps.forEach((s, i) => s.classList.toggle('is-active', i === idx));
    if (pProg) pProg.style.width = ((idx + 1) / steps.length * 100) + '%';
  }
  steps.forEach((s, i) => {
    s.addEventListener('click', () => setStep(i));
    s.addEventListener('mouseenter', () => setStep(i));
  });
  // auto-advance on first view
  if (steps.length && !prefersReduced) {
    let auto = 0, timer = null;
    const po = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting && !timer) {
          timer = setInterval(() => { auto = (auto + 1) % steps.length; setStep(auto); }, 2600);
        }
      });
    }, { threshold: 0.4 });
    po.observe(document.querySelector('.process__timeline'));
    document.querySelector('.process__timeline')?.addEventListener('mouseenter', () => { clearInterval(timer); timer = 'stopped'; });
  }

  /* ---------- Consultation form ---------- */
  const form = document.getElementById('consultForm');
  // FormSubmit.co delivers each lead to this inbox (no backend needed).
  const LEAD_EMAIL_ENDPOINT = 'https://formsubmit.co/Mohamed@Deluxehomes.ae';
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    // honeypot: a human never fills this hidden field — silently drop bot submissions
    if ((data.get('company_website') || '').toString().trim() !== '') return;
    const name = (data.get('name') || '').toString().trim();
    const required = ['name', 'whatsapp', 'email', 'budget', 'location', 'objective'];
    for (const f of required) {
      if (!data.get(f)) { form.querySelector(`[name="${f}"]`)?.focus(); return; }
    }

    // 1) Email the lead automatically — fires even as we navigate to WhatsApp.
    try {
      const fd = new FormData();
      fd.append('Name', data.get('name'));
      fd.append('WhatsApp', data.get('whatsapp'));
      fd.append('Email', data.get('email'));
      fd.append('Budget', data.get('budget'));
      fd.append('Location', data.get('location'));
      fd.append('Objective', data.get('objective'));
      fd.append('Message', data.get('message') || '-');
      fd.append('_replyto', data.get('email'));   // tapping "Reply" goes straight to the client
      fd.append('_subject', 'New Private Consultation Request — ' + (data.get('name') || ''));
      fd.append('_template', 'table');
      fd.append('_captcha', 'false');
      fetch(LEAD_EMAIL_ENDPOINT, { method: 'POST', body: fd, mode: 'no-cors', keepalive: true }).catch(() => {});
    } catch (err) {}

    // 2) WhatsApp message — client taps send and Mohamed receives it instantly.
    const msg = `Private Consultation Request%0A%0A` +
      `Name: ${data.get('name')}%0A` +
      `WhatsApp: ${data.get('whatsapp')}%0A` +
      `Email: ${data.get('email')}%0A` +
      `Budget: ${data.get('budget')}%0A` +
      `Location: ${data.get('location')}%0A` +
      `Objective: ${data.get('objective')}%0A` +
      `Message: ${data.get('message') || '-'}`;
    const waUrl = `https://wa.me/971588801766?text=${msg}`;
    try { window.open(waUrl, '_blank', 'noopener'); } catch (err) {}

    form.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:2rem 0;">
        <div style="font-family:var(--serif);font-size:2rem;color:var(--gold);margin-bottom:0.6rem;">Thank you, ${name.split(' ')[0] || 'investor'}.</div>
        <p style="color:var(--soft);max-width:42ch;margin:0 auto 1.6rem;">Your request has been sent to Mohamed by email. To confirm on WhatsApp too, tap below — he will respond personally.</p>
        <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn--gold magnetic">Confirm via WhatsApp</a>
      </div>`;
    form.classList.add('is-sent');
  });
})();

/* ============================================================
   v2 — back-to-top + FAQ accordion
   ============================================================ */
(function () {
  'use strict';

  // Back to top
  const toTop = document.getElementById('toTop');
  if (toTop) {
    window.addEventListener('scroll', () => {
      toTop.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.9);
    }, { passive: true });
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // FAQ — open one at a time for a clean, modern feel
  const faqItems = document.querySelectorAll('.faq__item');
  faqItems.forEach(item => {
    item.addEventListener('toggle', () => {
      if (item.open) faqItems.forEach(o => { if (o !== item) o.open = false; });
    });
  });
})();

/* ============================================================
   v3 — living layer: rotator, Dubai time, tilt, gold dust
   ============================================================ */
(function () {
  'use strict';
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Rotating advisory word */
  const word = document.getElementById('rotatorWord');
  if (word && !prefersReduced) {
    const words = ['Off-Plan Launches', 'Luxury Residences', 'Golden Visa Portfolios', 'Waterfront Investments', 'Branded Residences', 'Yield Strategies'];
    let i = 0;
    setInterval(() => {
      word.classList.add('is-out');
      setTimeout(() => {
        i = (i + 1) % words.length;
        word.textContent = words[i];
        word.classList.remove('is-out');
      }, 450);
    }, 3200);
  }

  /* Live Dubai time */
  const timeEl = document.getElementById('dubaiTime');
  if (timeEl) {
    const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Dubai', hour: '2-digit', minute: '2-digit' });
    const tick = () => { timeEl.textContent = 'Dubai ' + fmt.format(new Date()); };
    tick();
    setInterval(tick, 30000);
  }

  /* Subtle 3D tilt on cards (desktop only) */
  if (!prefersReduced && window.matchMedia('(pointer:fine)').matches) {
    const MAX = 5; // degrees
    document.querySelectorAll('.service-card, .dev-card, .intel-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -MAX;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * MAX;
        card.classList.add('tilting');
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-6px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.classList.remove('tilting');
        card.style.transform = '';
      });
    });
  }

  /* Gold dust drifting in the dark portfolio section */
  const canvas = document.getElementById('goldDust');
  if (canvas && !prefersReduced) {
    const ctx = canvas.getContext('2d');
    let w, h, parts = [], running = false, raf;

    function resize() {
      const r = canvas.parentElement.getBoundingClientRect();
      w = canvas.width = r.width;
      h = canvas.height = r.height;
    }
    function spawn(n) {
      parts = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.6 + Math.random() * 1.8,
        vy: 0.15 + Math.random() * 0.35,
        vx: (Math.random() - 0.5) * 0.15,
        a: 0.15 + Math.random() * 0.5,
        tw: Math.random() * Math.PI * 2
      }));
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      const t = performance.now() / 1000;
      for (const p of parts) {
        p.y -= p.vy; p.x += p.vx;
        if (p.y < -4) { p.y = h + 4; p.x = Math.random() * w; }
        if (p.x < -4) p.x = w + 4; else if (p.x > w + 4) p.x = -4;
        const tw = (Math.sin(t * 1.6 + p.tw) + 1) / 2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201,169,110,${(p.a * (0.45 + 0.55 * tw)).toFixed(3)})`;
        ctx.fill();
      }
      if (running) raf = requestAnimationFrame(draw);
    }
    resize();
    spawn(Math.min(70, Math.floor(w / 18)));
    window.addEventListener('resize', () => { resize(); spawn(Math.min(70, Math.floor(w / 18))); }, { passive: true });

    const vis = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting && !running) { running = true; draw(); }
        else if (!e.isIntersecting && running) { running = false; cancelAnimationFrame(raf); }
      });
    }, { threshold: 0.05 });
    vis.observe(canvas);
  }
})();

/* ============================================================
   v6 — hero pointer parallax (multi-plane depth)
   ============================================================ */
(function () {
  'use strict';
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !window.matchMedia('(pointer:fine)').matches) return;

  const heroInner = document.querySelector('.hero__inner');
  const portrait = document.querySelector('.hero__portrait-frame');  /* tilt the photo only — keep stat cards steady */
  const cards = [];
  if (!heroInner) return;

  let raf = null, tx = 0, ty = 0, cx = 0, cy = 0;

  function onMove(e) {
    const r = heroInner.getBoundingClientRect();
    tx = (e.clientX - r.left) / r.width - 0.5;   // -0.5 .. 0.5
    ty = (e.clientY - r.top) / r.height - 0.5;
    if (!raf) raf = requestAnimationFrame(apply);
  }
  function apply() {
    cx += (tx - cx) * 0.08;
    cy += (ty - cy) * 0.08;
    if (portrait) portrait.style.transform =
      `perspective(1100px) rotateY(${(cx * 5).toFixed(2)}deg) rotateX(${(-cy * 4).toFixed(2)}deg)`;
    cards.forEach((card, i) => {
      const depth = 14 + i * 10;
      card.style.transform =
        `translate3d(${(cx * depth).toFixed(1)}px, ${(cy * depth).toFixed(1)}px, 0)`;
    });
    if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) {
      raf = requestAnimationFrame(apply);
    } else { raf = null; }
  }
  function reset() {
    tx = ty = 0;
    if (!raf) raf = requestAnimationFrame(apply);
  }
  const hero = document.getElementById('hero');
  hero.addEventListener('mousemove', onMove);
  hero.addEventListener('mouseleave', reset);
})();

/* ============================================================
   v7 — pointer tilt on the About photo
   ============================================================ */
(function () {
  'use strict';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.matchMedia('(pointer:fine)').matches) return;
  const frame = document.querySelector('.about__img-frame');
  if (!frame) return;
  frame.style.transformStyle = 'preserve-3d';
  frame.style.transition = 'transform .3s cubic-bezier(0.22,1,0.36,1)';
  const wrap = frame.closest('.about__visual') || frame;
  wrap.addEventListener('mousemove', (e) => {
    const r = frame.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    frame.style.transform = `perspective(1000px) rotateY(${(x * 9).toFixed(2)}deg) rotateX(${(-y * 9).toFixed(2)}deg) scale(1.02)`;
  });
  wrap.addEventListener('mouseleave', () => { frame.style.transform = ''; });
})();

/* ============================================================
   v10 — make service & market-intelligence cards lead somewhere
   ============================================================ */
(function () {
  'use strict';
  const target = document.getElementById('consultation');
  document.querySelectorAll('.service-card, .intel-card').forEach(card => {
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    const go = () => { if (target) target.scrollIntoView({ behavior: 'smooth' }); };
    card.addEventListener('click', go);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });
})();

/* ============================================================
   v11 — no dead presses: hero chips -> services, trust -> developers
   ============================================================ */
(function () {
  'use strict';
  function scrollTo(id){ const el=document.getElementById(id); if(el) el.scrollIntoView({behavior:'smooth'}); }
  document.querySelectorAll('.hero__services li').forEach(li=>{
    li.setAttribute('role','button'); li.setAttribute('tabindex','0');
    li.addEventListener('click',()=>scrollTo('services'));
    li.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){e.preventDefault();scrollTo('services');} });
  });
  // The gallery links directly to the existing, translated developer profiles.
  const root = document.querySelector('.showcase');
  if (!root) return;
  const stage = root.querySelector('.project-stage');
  const panels = [...stage.querySelectorAll('button')];
  const prev = root.querySelector('#projectPrev'), next = root.querySelector('#projectNext');
  const play = root.querySelector('#projectPlay'), number = root.querySelector('#projectNumber');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0, paused = motion.matches, visible = false, hovering = false;
  let touch, words;
  const labels = {
    en:['Off-plan · Project renderings','Recent launches','All developers','Previous project','Next project','Pause','Play','Explore'],
    ar:['على المخطط · صور توضيحية','مشاريع طُرحت مؤخراً','جميع المطوّرين','المشروع السابق','المشروع التالي','إيقاف مؤقت','تشغيل','استكشف'],
    ru:['Визуализации проектов','Новые проекты','Все застройщики','Предыдущий проект','Следующий проект','Пауза','Продолжить','Подробнее']
  };
  const timer = root.querySelector('.project-time i').animate(
    [{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:5200,fill:'both'});
  function sync() {
    play.setAttribute('aria-label',words[paused ? 6 : 5]);
    play.querySelector('path').setAttribute('d',paused?'M7 4v16l12-8Z':'M8 5v14M16 5v14');
    if (visible && !paused && !hovering && !document.hidden) timer.play();
    else timer.pause();
  }
  function display(target) {
    const n = panels.length;
    const focused = panels.includes(document.activeElement);
    index = (target+n)%n;
    panels.forEach((panel,i)=>{
      let delta = (i-index+n)%n;
      if (delta>n/2) delta-=n;
      panel.dataset.offset=delta;
      panel.tabIndex=delta===0 ? 0 : -1;
      panel.setAttribute('aria-hidden',String(delta!==0));
      panel.setAttribute('aria-label',words[7]+' '+panel.dataset.dev+' · '+panel.querySelector('strong').textContent);
    });
    if(focused) panels[index].focus({preventScroll:true});
    number.textContent=String(index+1).padStart(2,'0');
    timer.currentTime=0;
    sync();
  }
  function language(){
    words=labels[document.documentElement.lang]||labels.en;
    root.querySelector('#galleryKicker').textContent=words[0];
    root.querySelector('h2').textContent=words[1];
    root.querySelector('.project-all').textContent=words[2];
    prev.setAttribute('aria-label',words[3]);
    next.setAttribute('aria-label',words[4]);
    display(index);
  }
  language();
  document.addEventListener('mk:langchange',language);
  timer.onfinish=()=>display(index+1);
  prev.onclick=()=>display(index-1);
  next.onclick=()=>display(index+1);
  play.onclick=()=>{paused=!paused;sync()};
  motion.addEventListener('change',()=>{paused=motion.matches;sync()});
  document.addEventListener('visibilitychange',sync);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(root);
  stage.onpointerenter=e=>{hovering=e.pointerType==='mouse';sync()};
  stage.onpointerleave=()=>{hovering=false;sync()};
  root.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible') && e.target!==play){paused=true;sync()}});
  root.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();display(index+(e.key==='ArrowLeft'?-1:1));
    }
  });
  stage.addEventListener('touchstart',e=>{touch=e.touches[0]}, {passive:true});
  stage.addEventListener('touchend',e=>{
    if(!touch) return;
    const dx=e.changedTouches[0].clientX-touch.clientX;
    const dy=e.changedTouches[0].clientY-touch.clientY;
    touch=null;
    if(Math.abs(dx)>32 && Math.abs(dx)>Math.abs(dy)){
      if(e.cancelable) e.preventDefault();
      display(index+(dx<0?1:-1));
    }
  },{passive:false});
  panels.forEach((panel,i)=>panel.onclick=()=>{
    if(i!==index) return display(i);
    const card=[...document.querySelectorAll('.dev-card')].find(c=>c.dataset.dev===panel.dataset.dev);
    if(!card) return scrollTo('developers');
    document.querySelectorAll('.dev-card.is-open').forEach(c=>c.classList.remove('is-open'));
    card.classList.add('is-open');
    card.tabIndex=-1;
    card.focus({preventScroll:true});
    // Measure after earlier cards have collapsed, independent of reveal transforms.
    const align = () => {
      let top=0;
      for(let el=card;el;el=el.offsetParent) top+=el.offsetTop;
      window.scrollTo({top:top-105,behavior:motion.matches?'instant':'smooth'});
    };
    if(motion.matches) align();
    else requestAnimationFrame(align);
  });

})();

/* ============================================================
   v19 — Holiday Home (Airbnb) income calculator
   ============================================================ */
(function () {
  'use strict';
  const valEl = document.getElementById('calcValue');
  const zoneEl = document.getElementById('calcZone');
  const btn = document.getElementById('calcBtn');
  if (!valEl || !zoneEl || !btn) return;
  const COST = 0.30; // ~30% operating costs (15-25% management, DTCM permit, cleaning, utilities, vacancy)
  const fmt = n => 'AED ' + Math.round(n).toLocaleString('en-US');

  // Live-format the value field with thousands separators
  valEl.addEventListener('input', () => {
    const digits = valEl.value.replace(/[^0-9]/g, '');
    valEl.value = digits ? Number(digits).toLocaleString('en-US') : '';
  });

  function calc() {
    const value = Number(valEl.value.replace(/[^0-9]/g, ''));
    const zone = zoneEl.value;
    if (!value || !zone) { valEl.value ? zoneEl.focus() : valEl.focus(); return; }
    const [lo, hi] = zone.split(':').map(Number);            // gross yield % range
    const grossLo = value * lo / 100, grossHi = value * hi / 100;
    const netLo = grossLo * (1 - COST), netHi = grossHi * (1 - COST);
    document.getElementById('calcGross').textContent = fmt(grossLo) + ' – ' + fmt(grossHi);
    document.getElementById('calcNet').textContent = fmt(netLo) + ' – ' + fmt(netHi);
    document.getElementById('calcMonth').textContent = fmt(netLo/12) + ' – ' + fmt(netHi/12);
    const msg = encodeURIComponent('Hi Mohamed, I used the holiday-home calculator (property value AED ' +
      value.toLocaleString('en-US') + '). Please send me a tailored short-stay income projection.');
    document.getElementById('calcCta').href = 'https://wa.me/971588801766?text=' + msg;
    const res = document.getElementById('calcResult');
    res.hidden = false; res.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  btn.addEventListener('click', calc);
  valEl.addEventListener('keydown', e => { if (e.key === 'Enter') calc(); });
})();

/* ============================================================
   v69 — Investment Tools: tabs + ROI + Mortgage calculators
   ============================================================ */
(function () {
  'use strict';
  const num = (v) => parseFloat(String(v || '').replace(/[^0-9.]/g, '')) || 0;
  const aed = (v) => 'AED ' + Math.round(v).toLocaleString('en-US');

  /* tabs */
  const tabs = document.querySelectorAll('.calc-tab');
  const panels = document.querySelectorAll('.calc-panel');
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => x.classList.toggle('is-active', x === t));
    panels.forEach(p => p.classList.toggle('is-active', p.id === 'panel-' + t.dataset.tab));
  }));

  /* ROI */
  const roiBtn = document.getElementById('roiBtn');
  roiBtn?.addEventListener('click', () => {
    const price = num(document.getElementById('roiPrice').value);
    const rent = num(document.getElementById('roiRent').value);
    if (!price || !rent) return;
    const gross = rent / price * 100;
    const netRent = rent * 0.8;                 // ~20% service charges & costs
    const net = netRent / price * 100;
    const payback = price / netRent;
    document.getElementById('roiGross').textContent = gross.toFixed(1) + '%';
    document.getElementById('roiNet').textContent = net.toFixed(1) + '%';
    document.getElementById('roiPayback').textContent = payback.toFixed(0) + ' yrs';
    document.getElementById('roiResult').hidden = false;
  });

  /* Mortgage */
  const mortBtn = document.getElementById('mortBtn');
  mortBtn?.addEventListener('click', () => {
    const price = num(document.getElementById('mortPrice').value);
    const down = num(document.getElementById('mortDown').value);
    const rate = num(document.getElementById('mortRate').value);
    const years = num(document.getElementById('mortYears').value);
    if (!price || !rate || !years) return;
    const loan = price * (1 - down / 100);
    const r = rate / 100 / 12, n = years * 12;
    const m = loan * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
    document.getElementById('mortLoan').textContent = aed(loan);
    document.getElementById('mortMonthly').textContent = aed(m) + '/mo';
    document.getElementById('mortInterest').textContent = aed(m * n - loan);
    document.getElementById('mortResult').hidden = false;
  });
})();

// Filter the existing cards in place, preserving enquiry links and translations.
(() => {
  const bar = document.querySelector('.listing-tools');
  if (!bar) return;
  const input = bar.querySelector('input'), select = bar.querySelector('select');
  const count = bar.querySelector('output');
  const cards = [...document.querySelectorAll('#listings .listing-card')];
  const labels = {
    en: ['Search by building or area', 'Listing type', 'All properties', 'For sale', 'For rent', 'No matches. Try another area.'],
    ar: ['ابحث باسم المبنى أو المنطقة', 'نوع العرض', 'كل العقارات', 'للبيع', 'للإيجار', 'لا توجد نتائج. جرّب منطقة أخرى.'],
    ru: ['Поиск по зданию или району', 'Тип сделки', 'Все объекты', 'Продажа', 'Аренда', 'Совпадений нет. Попробуйте другой район.']
  };
  function filter() {
    const query = input.value.trim().toLowerCase();
    let visible = 0;
    for (const card of cards) {
      const text = [...card.querySelectorAll('.listing-card__title,.listing-card__meta')].map(x=>x.textContent).join(' ');
      const tag = card.querySelector('.listing-card__tag').dataset.i18n;
      card.hidden = !text.toLowerCase().includes(query) || !tag.endsWith(select.value);
      if (!card.hidden) visible++;
    }
    count.textContent = visible ? visible + ' / ' + cards.length : (labels[document.documentElement.lang] || labels.en)[5];
  }
  function translateBar() {
    const words = labels[document.documentElement.lang] || labels.en;
    input.placeholder = words[0];
    input.setAttribute('aria-label', words[0]);
    select.setAttribute('aria-label', words[1]);
    [...select.options].forEach((option,i)=>option.textContent = words[i+2]);
    filter();
  }
  document.addEventListener('mk:langchange', translateBar);
  input.addEventListener('input', filter);
  select.addEventListener('change', filter);
  translateBar();
  bar.hidden = false;
})();
