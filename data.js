/* RUBA Global D2C — shared data layer (single source of truth for every page)
   All prices are the market-specific prices confirmed in Figma › Shop › 미국 / 대만 / 싱가포르 (priority 1).
   Items flagged proto:true are prototype values (not confirmed RUBA policy). */
window.RUBA_DATA = (function () {
  const MARKETS = {
    US: { code: 'US', name: { en: 'United States', zh: '美國' }, lang: 'en', locale: 'en-US', currency: 'USD', symbol: 'US$', short: 'USD', dec: 2, flag: 'US', default: true },
    TW: { code: 'TW', name: { en: 'Taiwan', zh: '台灣' }, lang: 'zh', locale: 'zh-TW', currency: 'TWD', symbol: 'NT$', short: 'TWD', dec: 0, flag: 'TW' },
    SG: { code: 'SG', name: { en: 'Singapore', zh: '新加坡' }, lang: 'en', locale: 'en-SG', currency: 'SGD', symbol: 'S$', short: 'SGD', dec: 2, flag: 'SG' }
  };

  /* Exchange rate record. Not applied: every market price below is a locally set Figma price,
     so no USD conversion is used anywhere on the site. Kept so all pages read one record. */
  const EXCHANGE = { applied: false, note: 'Local prices from Figma Shop frames (US / TW / SG). No currency conversion applied.' };

  const IMG = {
    'us-custom': 'img/kit-custom.jpg', 'us-routine': 'img/kit-routine.jpg', 'us-gift': 'img/kit-gift.jpg', 'us-starter': 'img/kit-starter.jpg', 'us-refill': 'img/kit-refill.jpg',
    'sg-travel': 'img/kit-travel.jpg', 'sg-premium': 'img/kit-premium.jpg', 'sg-starter': 'img/kit-starter.jpg', 'sg-gift': 'img/kit-gift.jpg', 'sg-refill': 'img/kit-refill.jpg',
    'tw-value': 'img/kit-value.jpg', 'tw-family': 'img/kit-family.jpg', 'tw-duo': 'img/kit-duo.jpg', 'tw-starter': 'img/kit-starter.jpg', 'tw-gift': 'img/kit-gift.jpg', 'tw-refill': 'img/kit-refill.jpg'
  };

  const P = (o) => Object.assign({ rating: 5.0, reviews: 5, cat: 'kit' }, o);
  const PRODUCTS = [
    // United States — volume & long-term value
    P({ id: 'us-custom', market: 'US', price: 599, patches: 20, devices: 1, name: { en: 'Custom Kit' }, contents: { en: '10 standard + 10 choice refill patches' },
      desc: { en: 'Build your routine with standard patches plus a set of choice refills for the areas you care about most.' },
      inbox: { en: ['RUBA device pair (2 pods)', 'Charging case', '10 standard patches', '10 choice refill patches', 'USB-C cable', 'Quick start guide'] } }),
    P({ id: 'us-routine', market: 'US', price: 639, patches: 40, devices: 1, name: { en: 'Routine Kit' }, contents: { en: '40 refill patches' },
      desc: { en: 'Our long-term routine set — enough patches for a steady twice-a-week rhythm, with the device and case included.' },
      inbox: { en: ['RUBA device pair (2 pods)', 'Charging case', '40 refill patches', 'USB-C cable', 'Quick start guide'] } }),
    P({ id: 'us-gift', market: 'US', price: 599, patches: 20, devices: 1, name: { en: 'Gift Kit' }, contents: { en: '20 refill patches' },
      desc: { en: 'The full RUBA experience in gift packaging, with a care pouch and shopping bag ready to give.' },
      inbox: { en: ['RUBA device pair (2 pods)', 'Charging case', '20 refill patches', 'Gift box & shopping bag', 'Care compact', 'Quick start guide'] } }),
    P({ id: 'us-starter', market: 'US', price: 599, patches: 30, devices: 1, name: { en: 'Starter Kit' }, contents: { en: '30 refill patches' },
      desc: { en: 'Everything you need to begin: the RUBA device, charging case and a month-plus of patches.' },
      inbox: { en: ['RUBA device pair (2 pods)', 'Charging case', '30 refill patches', 'USB-C cable', 'Quick start guide'] } }),
    P({ id: 'us-refill', market: 'US', cat: 'refill', price: 229, patches: 60, devices: 0, name: { en: 'Refill Kit' }, contents: { en: '60 replacement patches' },
      desc: { en: 'Sixty replacement hydrogel patches to keep your routine going.' }, inbox: { en: ['60 replacement patches (individually sealed)'] } }),

    // Singapore — value-based premium
    P({ id: 'sg-travel', market: 'SG', price: 749, patches: 15, devices: 1, name: { en: 'Travel Kit' }, contents: { en: '10 patches + 5 bonus patches' },
      desc: { en: 'A compact routine for life on the move, with a travel pouch, cable and adaptor in the box.' },
      inbox: { en: ['RUBA device pair (2 pods)', 'Charging case', '10 patches + 5 bonus patches', 'Travel pouch', 'USB-C cable & adaptor', 'Patch storage case'] } }),
    P({ id: 'sg-premium', market: 'SG', price: 819, patches: 40, devices: 1, name: { en: 'Premium Kit' }, contents: { en: '30 patches + 10 bonus patches' },
      desc: { en: 'Our most complete routine — the best value per patch for consistent, efficient care.' },
      inbox: { en: ['RUBA device pair (2 pods)', 'Charging case', '30 patches + 10 bonus patches', '2 patch storage cases', 'USB-C cable & adaptor'] } }),
    P({ id: 'sg-starter', market: 'SG', price: 729, patches: 30, devices: 1, name: { en: 'Starter Kit' }, contents: { en: '30 refill patches' },
      desc: { en: 'Everything you need to begin: the RUBA device, charging case and 30 patches.' },
      inbox: { en: ['RUBA device pair (2 pods)', 'Charging case', '30 refill patches', 'USB-C cable', 'Quick start guide'] } }),
    P({ id: 'sg-gift', market: 'SG', price: 769, patches: 20, devices: 1, name: { en: 'Gift Kit' }, contents: { en: '20 refill patches' },
      desc: { en: 'The full RUBA experience in gift packaging, ready to give.' },
      inbox: { en: ['RUBA device pair (2 pods)', 'Charging case', '20 refill patches', 'Gift box & shopping bag', 'Care compact'] } }),
    P({ id: 'sg-refill', market: 'SG', cat: 'refill', price: 149, patches: 50, devices: 0, name: { en: 'Refill Kit' }, contents: { en: '50 replacement patches' },
      desc: { en: 'Fifty replacement hydrogel patches to keep your routine going.' }, inbox: { en: ['50 replacement patches (individually sealed)'] } }),

    // Taiwan — trial & accessibility
    P({ id: 'tw-value', market: 'TW', price: 17900, patches: 5, devices: 1, name: { zh: '超值組合' }, contents: { zh: '5 片貼片' },
      desc: { zh: '以最輕鬆的方式開始體驗 RUBA，包含美容儀、充電盒與 5 片貼片。' },
      inbox: { zh: ['RUBA 美容儀（2 顆）', '充電盒', '5 片貼片', 'USB-C 充電線', '快速使用指南'] } }),
    P({ id: 'tw-family', market: 'TW', price: 19900, patches: 20, devices: 1, name: { zh: '家庭共享組合' }, contents: { zh: '20 片貼片' },
      desc: { zh: '一台美容儀搭配 20 片貼片與收納盒，適合與家人一起輪流使用。' },
      inbox: { zh: ['RUBA 美容儀（2 顆）', '充電盒', '20 片貼片', '貼片收納盒', 'USB-C 充電線'] } }),
    P({ id: 'tw-duo', market: 'TW', price: 36900, patches: 20, devices: 2, name: { zh: '雙人組合' }, contents: { zh: '每台 10 片，共 2 組' },
      desc: { zh: '兩組完整美容儀，每組各附 10 片貼片，適合和好友或伴侶一起開始。' },
      inbox: { zh: ['RUBA 美容儀 × 2 組（共 4 顆）', '充電盒 × 2', '20 片貼片（每組 10 片）', 'USB-C 充電線 × 2'] } }),
    P({ id: 'tw-starter', market: 'TW', price: 18500, patches: 10, devices: 1, name: { zh: '入門組合' }, contents: { zh: '10 片貼片' },
      desc: { zh: '第一次使用 RUBA 的理想選擇，包含美容儀、充電盒與 10 片貼片。' },
      inbox: { zh: ['RUBA 美容儀（2 顆）', '充電盒', '10 片貼片', 'USB-C 充電線', '快速使用指南'] } }),
    P({ id: 'tw-gift', market: 'TW', price: 19900, patches: 20, devices: 1, name: { zh: '送禮組合' }, contents: { zh: '20 片貼片' },
      desc: { zh: '附精美禮盒與提袋，送給重要的人最貼心的日常保養。' },
      inbox: { zh: ['RUBA 美容儀（2 顆）', '充電盒', '20 片貼片', '禮盒與提袋', '保養隨身盒'] } }),
    P({ id: 'tw-refill', market: 'TW', cat: 'refill', price: 4900, patches: 20, devices: 0, proto: true, name: { zh: '替換貼片' }, contents: { zh: '20 片替換貼片' },
      desc: { zh: '20 片獨立包裝替換貼片。此為原型示範價格，正式價格以上市公告為準。' }, inbox: { zh: ['20 片替換貼片（獨立包裝）'] } })
  ];

  /* Prototype subscription plans (RUBA Subscription Plans tab) — clearly flagged as proposals */
  const PLANS = {
    US: { id: 'us-plan', market: 'US', cat: 'plan', proto: true, price: 206.10, patches: 60, devices: 0, base: 'us-refill', name: { en: 'Refill Routine Plan' }, contents: { en: '60 patches every 2 months · 10% off' }, desc: { en: 'Proposed plan: Refill Kit delivered every two months at 10% off. Skip or cancel anytime in RUBA Passport.' }, inbox: { en: ['60 replacement patches per delivery'] }, rating: 5, reviews: 0 },
    SG: { id: 'sg-plan', market: 'SG', cat: 'plan', proto: true, price: 134.10, patches: 50, devices: 0, base: 'sg-refill', name: { en: 'Refill Routine Plan' }, contents: { en: '50 patches every 2 months · 10% off' }, desc: { en: 'Proposed plan: Refill Kit delivered every two months at 10% off. Skip or cancel anytime in RUBA Passport.' }, inbox: { en: ['50 replacement patches per delivery'] }, rating: 5, reviews: 0 },
    TW: { id: 'tw-plan', market: 'TW', cat: 'plan', proto: true, price: 4410, patches: 20, devices: 0, base: 'tw-refill', name: { zh: '定期配送方案' }, contents: { zh: '每 2 個月 20 片 · 9 折' }, desc: { zh: '提案方案：每兩個月配送替換貼片並享 9 折，可隨時於 RUBA Passport 暫停或取消。' }, inbox: { zh: ['每次配送 20 片替換貼片'] }, rating: 5, reviews: 0 }
  };
  Object.values(PLANS).forEach(p => PRODUCTS.push(p));
  PRODUCTS.forEach(p => { p.img = IMG[p.id] || IMG[p.base]; p.hover = p.cat === 'kit' ? 'img/cheek.jpg' : 'img/kit-refill.jpg'; });

  /* Market policy (prototype values unless stated) */
  const POLICY = {
    US: {
      shipping: [ { id: 'std', price: 10, days: [7, 12], name: { en: 'Standard international shipping' }, carrier: { en: 'Tracked courier from Korea' } },
                  { id: 'exp', price: 25, days: [3, 5], name: { en: 'Express shipping' }, carrier: { en: 'Express courier from Korea' } } ],
      memberFreeShipping: true,
      tax: { type: 'sales', byState: { CA: 7.25, NY: 4, TX: 6.25, WA: 6.5, FL: 6, NJ: 6.625, IL: 6.25, MA: 6.25, OR: 0, DE: 0, MT: 0, NH: 0 }, fallback: 6 },
      states: ['AL','AK','AZ','AR','CA','CO','CT','DE','DC','FL','GA','HI','ID','IL','IN','IA','KS','KY','LA','ME','MD','MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY','NC','ND','OH','OK','OR','PA','RI','SC','SD','TN','TX','UT','VT','VA','WA','WV','WI','WY'],
      pay: [ { id: 'card', on: true }, { id: 'paypal', on: true }, { id: 'applepay', on: true }, { id: 'klarna', on: false }, { id: 'afterpay', on: false } ],
      express: ['applepay', 'googlepay', 'paypal'],
      returnDays: 30, warrantyYears: 2
    },
    TW: {
      shipping: [ { id: 'std', price: 300, days: [5, 9], name: { zh: '國際標準配送' }, carrier: { zh: '自韓國寄出・可追蹤快遞' } },
                  { id: 'exp', price: 600, days: [3, 5], name: { zh: '國際快速配送' }, carrier: { zh: '自韓國寄出・快遞' } } ],
      memberFreeShipping: true,
      tax: { type: 'tw-import', rate: 5, threshold: 2000 },
      cities: ['臺北市','新北市','桃園市','臺中市','臺南市','高雄市','基隆市','新竹市','新竹縣','苗栗縣','彰化縣','南投縣','雲林縣','嘉義市','嘉義縣','屏東縣','宜蘭縣','花蓮縣','臺東縣','澎湖縣','金門縣','連江縣'],
      pay: [ { id: 'card', on: true }, { id: 'applepay', on: true }, { id: 'linepay', on: true }, { id: 'jkopay', on: false }, { id: 'installment', on: false } ],
      express: ['applepay', 'linepay'],
      returnDays: 7, warrantyYears: 2
    },
    SG: {
      shipping: [ { id: 'std', price: 12, days: [4, 9], name: { en: 'Standard international shipping' }, carrier: { en: 'Tracked courier from Korea' } },
                  { id: 'exp', price: 28, days: [2, 4], name: { en: 'Express shipping' }, carrier: { en: 'Express courier from Korea' } } ],
      memberFreeShipping: true,
      tax: { type: 'gst', rate: 9 },
      pay: [ { id: 'card', on: true }, { id: 'paynow', on: true }, { id: 'applepay', on: true }, { id: 'grabpay', on: false }, { id: 'atome', on: false } ],
      express: ['applepay', 'googlepay', 'paypal'],
      returnDays: 14, warrantyYears: 2
    }
  };

  const COUPONS = { RUBA10: { pct: 10, label: { en: '10% off eligible products', zh: '符合資格商品 9 折' } } };

  /* Demo member — restored on every new sign-in. Sample data, not a real customer. */
  const TINO = {
    profile: { name: 'TINO', nameKo: '티노', email: 'tino.demo@ruba-demo.test', memberId: 'RUBA20250115', tier: 'Plus', since: '2025-01-15', validThru: '2027-01-15', region: 'US', phone: '(415) 555-0142' },
    address: { first: 'TINO', last: 'Kim', street: '1200 Ocean Ave', apt: 'Apt 5B', city: 'San Francisco', state: 'CA', zip: '94112', phone: '(415) 555-0142' },
    devices: [ { id: 'RU247-00123', productId: 'us-starter', name: { en: 'RUBA Starter Kit', zh: 'RUBA 入門組合' }, purchased: '2025-01-15', warrantyUntil: '2027-01-15', status: 'active', routine: [ { k: 'daily', n: 1, of: 15 }, { k: 'glow', n: 1, of: 20 } ], demo: false } ],
    orders: [
      { id: 'RUBA20250115', date: '2025-01-15', market: 'US', currency: 'USD', status: 'delivered', items: [ { id: 'us-starter', name: 'Starter Kit', qty: 1, price: 599 } ], totals: { subtotal: 599, discount: 0, shipping: 0, tax: 43.43, total: 642.43 }, pay: 'Visa •••• 4242', ship: 'std', addr: 'TINO Kim, 1200 Ocean Ave, Apt 5B, San Francisco, CA 94112', delivered: '2025-01-24', tracking: 'KR8102 5531 0091' },
      { id: 'RUBA20250622', date: '2025-06-22', market: 'US', currency: 'USD', status: 'delivered', items: [ { id: 'us-refill', name: 'Refill Kit', qty: 1, price: 229 } ], totals: { subtotal: 229, discount: 22.9, shipping: 0, tax: 14.94, total: 221.04 }, pay: 'PayPal', ship: 'std', addr: 'TINO Kim, 1200 Ocean Ave, Apt 5B, San Francisco, CA 94112', delivered: '2025-07-01', tracking: 'KR8102 7713 2245' },
      { id: 'RUBA20260912', date: '2026-09-12', market: 'US', currency: 'USD', status: 'delivered', items: [ { id: 'us-refill', name: 'Refill Kit', qty: 1, price: 229 } ], totals: { subtotal: 229, discount: 0, shipping: 0, tax: 16.6, total: 245.6 }, pay: 'Visa •••• 4242', ship: 'std', addr: 'TINO Kim, 1200 Ocean Ave, Apt 5B, San Francisco, CA 94112', delivered: '2026-09-21', tracking: 'KR8103 0045 8817' },
      { id: 'RUBA20261121', date: '2026-11-21', market: 'US', currency: 'USD', status: 'shipped', items: [ { id: 'us-refill', name: 'Refill Kit', qty: 1, price: 229 } ], totals: { subtotal: 229, discount: 0, shipping: 0, tax: 16.6, total: 245.6 }, pay: 'Apple Pay', ship: 'std', addr: 'TINO Kim, 1200 Ocean Ave, Apt 5B, San Francisco, CA 94112', eta: '2026-12-03', tracking: 'KR8103 2290 6604' }
    ],
    benefits: { used: 3, of: 5, next: 'Pro',
      history: [ { date: '2025-01-28', k: 'coupon' }, { date: '2025-01-15', k: 'carekit' }, { date: '2024-12-30', k: 'freeship' } ] }
  };

  const TIERS = [ { k: 'Member', need: 0 }, { k: 'Plus', need: 1 }, { k: 'Pro', need: 5 } ];

  /* Clinical study — values from Figma (Shop › Before & After popup, Image Source › Product detail 05/EN) */
  const CLINICAL = {
    meta: { en: 'P&K Skin Clinical Research Center · 23 participants (ages 20–50) · 4-week human application study · 20 minutes per session, twice a week', zh: 'P&K 皮膚臨床研究中心・23 位受試者（20–50 歲）・4 週人體使用試驗・每次 20 分鐘、每週 2 次' },
    disclaimer: { en: 'RUBA is a cosmetic beauty device, not a medical device, and does not provide medical efficacy. Results may vary depending on individual skin conditions and other skincare products used.', zh: 'RUBA 為美容儀器，非醫療器材，不提供醫療效能。實際效果可能因個人膚況及搭配使用的保養品而異。' },
    items: [
      { k: 'hydration', v: '+42.3%', w: 92, name: { en: 'Surface hydration', zh: '表皮保濕度' }, area: { en: 'Skin Hydration', zh: '肌膚保濕' } },
      { k: 'elasticity', v: '+12.1%', w: 46, name: { en: 'Skin elasticity', zh: '肌膚彈性' }, area: { en: 'Skin Elasticity', zh: '肌膚彈性' } },
      { k: 'texture', v: '+18.8%', w: 60, name: { en: 'Skin texture', zh: '肌膚紋理' }, area: { en: 'Skin Texture', zh: '肌膚紋理' } },
      { k: 'chin', v: '−16.4%', w: 56, name: { en: 'Under the chin', zh: '下巴線條' }, area: { en: 'Under-Chin Area', zh: '下巴區域' } },
      { k: 'eye', v: '−26.6%', w: 84, name: { en: 'Eye area wrinkles', zh: '眼周細紋' }, area: { en: 'Eye Area', zh: '眼周' } },
      { k: 'smile', v: '−21.9%', w: 70, name: { en: 'Smile lines', zh: '法令紋' }, area: { en: 'Nasolabial Area', zh: '法令紋區域' } }
    ]
  };

  /* News — headlines from Figma › About RUBA_News. Outlet names, dates and links were not in the file,
     so each item is marked "source link pending verification" rather than linking to a guess. */
  const NEWS = [
    { cat: 'brand', t: { en: 'ASEN’s RUBA Microcurrent Beauty Device Sells Out at First Pop-up, Eyes Department Store Expansion', zh: 'ASEN 旗下 RUBA 微電流美容儀首次快閃店完售，將拓展百貨通路' }, s: { en: 'Coverage of RUBA’s first pop-up results and the brand’s next retail step.', zh: '報導 RUBA 首次快閃店的銷售成果與下一步通路規劃。' }, img: 'img/hero.jpg' },
    { cat: 'brand', t: { en: 'ASEN Opens First Pop-up Store for RUBA Beauty Device', zh: 'ASEN 為 RUBA 美容儀開設首家快閃店' }, s: { en: 'The launch of RUBA’s first in-person experience space.', zh: 'RUBA 首個實體體驗空間正式開幕。' }, img: 'img/passport-hero.jpg' },
    { cat: 'events', t: { en: 'ASEN Unveils RUBA Microcurrent Beauty Device at The Hyundai Seoul', zh: 'ASEN 於 The Hyundai Seoul 發表 RUBA 微電流美容儀' }, s: { en: 'RUBA’s debut at one of Seoul’s flagship department stores.', zh: 'RUBA 於首爾指標性百貨首度亮相。' }, img: 'img/models.jpg' },
    { cat: 'tech', t: { en: '60% Quit Within Three Months — Why Beauty Devices End Up Forgotten', zh: '六成使用者三個月內放棄——為什麼美容儀總被遺忘？' }, s: { en: 'Why hands-free, wearable design matters for a routine people actually keep.', zh: '從免手持、可穿戴設計談如何讓保養真正持續。' }, img: 'img/work.jpg' },
    { cat: 'tech', t: { en: 'Three Ways Microcurrent Affects Skin Cells', zh: '微電流影響肌膚細胞的三種方式' }, s: { en: 'An explainer on how low-level microcurrent interacts with skin.', zh: '解析低強度微電流與肌膚之間的作用。' }, img: 'img/skin.jpg' },
    { cat: 'awards', t: { en: 'ASEN Wins Three Awards, Including the Grand Prize, at ICT AWARD KOREA 2026', zh: 'ASEN 於 ICT AWARD KOREA 2026 榮獲大獎等三項殊榮' }, s: { en: 'Recognition for ASEN’s wearable technology.', zh: 'ASEN 的可穿戴技術獲得肯定。' }, img: 'img/flow.jpg' },
    { cat: 'tech', t: { en: 'How Electronic Patches Are Transforming Healthcare: ASEN Disrupts the Market with Bio-New Materials', zh: '電子貼片如何改變醫療照護：ASEN 以生物新材料翻轉市場' }, s: { en: 'ASEN’s materials research behind its patch platform.', zh: 'ASEN 貼片平台背後的材料研究。' }, img: 'img/device-side.jpg' },
    { cat: 'tech', t: { en: 'From Skincare to Wound Healing: The Potential of Microcurrent Patch Technology', zh: '從保養到傷口照護：微電流貼片技術的潛力' }, s: { en: 'Where microcurrent patch technology could go next.', zh: '微電流貼片技術的未來應用方向。' }, img: 'img/cheek.jpg' },
    { cat: 'brand', t: { en: 'Apply It to Your Face — Microcurrent Skincare Made Simple', zh: '貼上就好——讓微電流保養變簡單' }, s: { en: 'A look at RUBA’s attach-and-go routine.', zh: '介紹 RUBA 貼上即用的保養方式。' }, img: 'img/rest.jpg' },
    { cat: 'events', t: { en: 'ASEN Unveils Ultra-Small Oxygen Device ‘LOXSA’ at CES 2024', zh: 'ASEN 於 CES 2024 發表超小型氧氣裝置「LOXSA」' }, s: { en: 'ASEN’s CES 2024 showcase aimed at patients and healthcare professionals.', zh: 'ASEN 在 CES 2024 展出，為病患與醫療人員提升便利性。' }, img: 'img/device-side.jpg' }
  ];

  /* Notices & promotions — prototype content (from Figma Support_Notice brief) */
  const NOTICES = [
    { id: 'n1', type: 'promo', market: 'ALL', start: '2026-12-01', end: '2026-12-15', t: { en: 'RUBA Global Holiday Sale', zh: 'RUBA 全球節慶特賣' }, s: { en: 'Up to 20% off selected kits.', zh: '精選組合最高 8 折。' }, cta: 'shop' },
    { id: 'n2', type: 'promo', market: 'US', start: '2026-11-30', end: '2026-12-02', t: { en: 'Cyber Monday Special', zh: 'Cyber Monday 特別優惠（美國）' }, s: { en: '15% off selected RUBA kits.', zh: '美國精選組合 85 折。' }, cta: 'shop' },
    { id: 'n3', type: 'promo', market: 'TW', start: '2026-12-12', end: '2026-12-20', t: { en: 'Taiwan First Experience Event', zh: '台灣首次體驗活動' }, s: { en: 'Introductory benefits on selected starter packages.', zh: '精選入門組合享首購專屬禮遇。' }, cta: 'shop' },
    { id: 'n4', type: 'promo', market: 'SG', start: '2026-12-15', end: '2026-12-31', t: { en: 'Singapore Premium Routine Offer', zh: '新加坡尊享保養優惠' }, s: { en: 'Exclusive benefits on selected premium routine kits.', zh: '精選尊享組合專屬禮遇。' }, cta: 'shop' },
    { id: 'n5', type: 'member', market: 'ALL', start: '2026-12-01', end: '2026-12-31', t: { en: 'RUBA Passport Refill Rewards', zh: 'RUBA Passport 補充貼片回饋' }, s: { en: 'Selected refill benefits for eligible Passport members.', zh: '符合資格的 Passport 會員享補充貼片禮遇。' }, cta: 'passport-benefits' },
    { id: 'n6', type: 'event', market: 'US', start: '2026-12-12', end: '2026-12-14', t: { en: 'RUBA Experience Pop-up · Los Angeles', zh: 'RUBA 體驗快閃店・洛杉磯' }, s: { en: 'Experience wearable microcurrent care firsthand.', zh: '親身體驗可穿戴微電流保養。' } },
    { id: 'n7', type: 'event', market: 'TW', start: '2026-12-19', end: '2026-12-20', t: { en: 'RUBA Beauty Discovery · Taipei', zh: 'RUBA 美肌探索・台北' }, s: { en: 'Hands-on demonstrations and personalised routines.', zh: '現場示範與個人化保養體驗。' } },
    { id: 'n8', type: 'event', market: 'SG', start: '2027-01-09', end: '2027-01-10', t: { en: 'RUBA Smart Beauty Experience · Singapore', zh: 'RUBA 智慧美容體驗・新加坡' }, s: { en: 'Where thoughtful technology meets everyday skincare.', zh: '當貼心科技遇見日常保養。' } },
    { id: 'n9', type: 'event', market: 'ALL', start: '2026-12-17', end: '2026-12-17', t: { en: 'Meet RUBA — Global Online Beauty Session', zh: 'Meet RUBA — 全球線上保養講座' }, s: { en: 'An online session on technology and daily use.', zh: '線上介紹技術與日常使用方式。' } },
    { id: 'n10', type: 'service', market: 'ALL', start: '2026-11-20', end: '2026-12-31', t: { en: 'Holiday shipping cut-off dates', zh: '年末假期配送截止日' }, s: { en: 'Order by December 12 for standard delivery before the holidays (prototype schedule).', zh: '12 月 12 日前下單可於假期前以標準配送送達（示範時程）。' } },
    { id: 'n11', type: 'promo', market: 'ALL', start: '2026-10-01', end: '2026-10-31', t: { en: 'Autumn Routine Week', zh: '秋季保養週' }, s: { en: 'Ended — thank you for joining.', zh: '活動已結束，感謝參與。' } }
  ];

  const FAQ = [
    { c: 'product', q: { en: 'What is RUBA?', zh: 'RUBA 是什麼？' }, a: { en: 'RUBA is a wearable microcurrent beauty device by ASEN. Two small pods attach to hydrogel patches and deliver gentle microcurrent while you go about your day — no gels, cables or holding a device.', zh: 'RUBA 是 ASEN 推出的可穿戴微電流美容儀。兩顆小巧的主機搭配水凝膠貼片，在您日常活動時傳遞溫和微電流，不需凝膠、不用接線、也不必手持。' } },
    { c: 'product', q: { en: 'How long is one session?', zh: '每次使用多久？' }, a: { en: '20 minutes. The device stops automatically when the session ends. The clinical study used two sessions a week.', zh: '每次 20 分鐘，時間到會自動停止。臨床試驗為每週使用 2 次。' } },
    { c: 'product', q: { en: 'How many times can I use a patch?', zh: '貼片可以使用幾次？' }, a: { en: 'Patches are single-use for hygiene and consistent contact. Refill patches are sold separately.', zh: '為了衛生及穩定的貼合，貼片為一次性使用，替換貼片另售。' } },
    { c: 'use', q: { en: 'Where can I attach RUBA?', zh: 'RUBA 可以貼在哪裡？' }, a: { en: 'Cheeks, the under-chin line, around the eyes (not on the eyelid) and smile lines. Avoid broken skin and the area directly over the eyes.', zh: '臉頰、下巴線條、眼周（避開眼皮）及法令紋區域。請避開傷口與眼球正上方。' } },
    { c: 'use', q: { en: 'Can I use skincare products with RUBA?', zh: '可以搭配保養品使用嗎？' }, a: { en: 'Apply patches to clean, dry skin. Use your serum or moisturiser after the session.', zh: '請在乾淨、乾燥的肌膚上貼上貼片，療程結束後再使用精華液或乳液。' } },
    { c: 'order', q: { en: 'Which payment methods are available?', zh: '可以使用哪些付款方式？' }, a: { en: 'Payment methods depend on your country. You will see available options at checkout. In this prototype no real payment is taken.', zh: '付款方式依國家而定，結帳時會顯示可用選項。本原型網站不會實際扣款。' } },
    { c: 'order', q: { en: 'Can I use a discount code?', zh: '可以使用折扣碼嗎？' }, a: { en: 'Yes — enter it in your cart. Try the demo code RUBA10 for 10% off eligible products.', zh: '可以，請於購物車輸入。示範折扣碼 RUBA10 可享符合資格商品 9 折。' } },
    { c: 'shipping', q: { en: 'Where do orders ship from?', zh: '商品從哪裡出貨？' }, a: { en: 'Orders ship internationally from Korea with tracking. Delivery times depend on your country.', zh: '所有訂單自韓國以可追蹤國際快遞寄出，配送時間依地區而定。' } },
    { c: 'shipping', q: { en: 'Will I pay import tax or duties?', zh: '需要支付進口稅或關稅嗎？' }, a: { en: 'Taxes depend on your country and order value. Estimates are shown in your cart and at checkout before you pay.', zh: '稅費依國家及訂單金額而定，付款前會在購物車與結帳頁面顯示預估金額。' } },
    { c: 'returns', q: { en: 'What is the return window?', zh: '退貨期限是多久？' }, a: { en: 'Return windows differ by country — see Shipping & Returns. Opened patches cannot be returned for hygiene reasons.', zh: '各國退貨期限不同，請參考「配送與退貨」頁面。已拆封貼片基於衛生考量恕不退貨。' } },
    { c: 'warranty', q: { en: 'How long is the warranty?', zh: '保固期多久？' }, a: { en: 'Your device warranty is shown in RUBA Passport › My Devices with its digital certificate. Register your device to activate it.', zh: '保固資訊與數位保固書可於 RUBA Passport › 我的裝置查看，註冊裝置後即可啟用。' } },
    { c: 'membership', q: { en: 'What is RUBA Passport?', zh: '什麼是 RUBA Passport？' }, a: { en: 'Your personal space for devices, warranty, orders, routine stamps and member benefits — remote premium care wherever you are.', zh: '您的專屬空間，集中管理裝置、保固、訂單、保養印章與會員禮遇，無論身在何處都能享有尊榮照護。' } }
  ];
  const FAQ_PRIORITY = { US: ['order', 'shipping', 'product'], TW: ['shipping', 'order', 'use'], SG: ['product', 'order', 'shipping'] };

  const QNA = [
    { m: 'US', u: 'Jessica K.', d: '2026-11-18', q: { en: 'Does the Routine Kit come with a charging cable?', zh: 'Routine Kit 有附充電線嗎？' }, a: { en: 'Yes — a USB-C cable is included. A power adaptor is not included in the US kits.', zh: '有，附 USB-C 充電線；美國組合不含變壓器。' } },
    { m: 'US', u: 'Mia R.', d: '2026-11-02', q: { en: 'Can I wear RUBA while working at my desk?', zh: '上班時可以戴著使用嗎？' }, a: { en: 'Yes. The pods are light and hands-free, so many customers use RUBA during desk work or reading.', zh: '可以。主機輕巧免手持，許多顧客會在工作或閱讀時使用。' } },
    { m: 'TW', u: '林小姐', d: '2026-11-20', q: { en: 'Do I need EZ WAY for customs?', zh: '清關需要使用 EZ WAY 嗎？' }, a: { en: 'Express parcels from overseas may require EZ WAY real-name verification. We will guide you after your order ships.', zh: '海外快遞包裹可能需要透過 EZ WAY 易利委完成實名認證，出貨後我們會提供指引。' } },
    { m: 'TW', u: '陳先生', d: '2026-10-28', q: { en: 'Is the Value Set enough to try it out?', zh: '超值組合夠試用嗎？' }, a: { en: 'The Value Set includes 5 patches — enough to try RUBA a few times before choosing a larger set.', zh: '超值組合含 5 片貼片，足以先體驗數次再選擇更大的組合。' } },
    { m: 'SG', u: 'Wei Ling', d: '2026-11-15', q: { en: 'Is GST included in the price?', zh: '價格含 GST 嗎？' }, a: { en: 'GST is shown separately at checkout so you can see the full cost before paying.', zh: 'GST 會在結帳時另外列出，讓您付款前就能看到完整費用。' } },
    { m: 'SG', u: 'Daniel T.', d: '2026-10-30', q: { en: 'Can I use the Travel Kit adaptor in Singapore?', zh: '旅行組合的變壓器可以在新加坡使用嗎？' }, a: { en: 'Please check plug compatibility; the USB-C cable works with any standard USB charger.', zh: '請確認插頭規格；USB-C 充電線可搭配一般 USB 充電器使用。' } }
  ];

  return { MARKETS, EXCHANGE, PRODUCTS, POLICY, COUPONS, TINO, TIERS, CLINICAL, NEWS, NOTICES, FAQ, FAQ_PRIORITY, QNA };
})();
