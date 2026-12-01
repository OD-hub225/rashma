/* =====================================================================
   RASHMA — site settings
   Everything the business owner may want to change lives in this file:
   contact numbers, payment details, opening hours, shipping rates,
   piercing prices and the jewelry catalogue. Prices are in EGP.
   Fields ending in _ar are the Arabic versions shown when the site is in Arabic.
   ===================================================================== */
window.RASHMA = {
  brand: 'Rashma',
  founder: 'Hiba Awad',
  founderAr: 'هبة عوض',

  /* WhatsApp numbers from her Instagram bios (digits only, with country code) */
  whatsapp: '201200006890',            // @rashma_piercings WhatsApp link · bookings & piercing questions
  whatsappDisplay: '+20 120 000 6890',
  whatsappShop: '249902000720',        // @rashma_jewelry "Order Number" · jewelry orders
  whatsappShopDisplay: '+249 90 2000 720',

  instagram: { piercings: 'rashma_piercings', jewelry: 'rashma_jewelry' },

  /* Base prices are EGP; USD is shown for international visitors. */
  currency: { usdRate: 50 }, // 1 USD = 50 EGP (update when the rate moves)

  payments: {
    vodafoneCash: '010 0000 0000',   // ← her Vodafone Cash wallet number
    instapay: 'rashma@instapay',     // ← her InstaPay address (IPA)
    /* Leave empty to send customers a secure card payment link on WhatsApp.
       When a gateway such as Paymob or Kashier is connected, paste its hosted checkout URL here. */
    cardCheckoutUrl: ''
  },

  /* Studio hours for the booking calendar (24h clock) */
  hours: { open: 13, close: 21, slotMinutes: 30, closedWeekdays: [], daysAhead: 21 },

  policies: {
    exchange: 'Something not right? Message us on WhatsApp within 48 hours of delivery and we’ll help with an exchange. For hygiene reasons, body jewelry can’t be exchanged once opened.',
    exchange_ar: 'في مشكلة في طلبك؟ راسلنا على واتساب خلال 48 ساعة من الاستلام وسنساعدك في الاستبدال. حفاظًا على النظافة، لا يمكن استبدال حلقان الجسم بعد فتحها.'
  },

  /* ----------------------------- Shipping ----------------------------- */
  shipping: {
    freeOverEGP: null, // e.g. 2500 to offer free delivery inside Egypt over EGP 2,500
    egypt: {
      zones: {
        A: { label: 'Cairo & Giza', price: 70, eta: '1–3 business days' },
        B: { label: 'Alexandria, Delta & Canal', price: 85, eta: '2–4 business days' },
        C: { label: 'Upper Egypt & remote areas', price: 110, eta: '3–6 business days' }
      },
      governorates: [
        ['Cairo', 'A', 'القاهرة'], ['Giza', 'A', 'الجيزة'], ['Alexandria', 'B', 'الإسكندرية'], ['Qalyubia', 'B', 'القليوبية'],
        ['Sharqia', 'B', 'الشرقية'], ['Dakahlia', 'B', 'الدقهلية'], ['Gharbia', 'B', 'الغربية'], ['Monufia', 'B', 'المنوفية'],
        ['Beheira', 'B', 'البحيرة'], ['Kafr El Sheikh', 'B', 'كفر الشيخ'], ['Damietta', 'B', 'دمياط'], ['Port Said', 'B', 'بورسعيد'],
        ['Ismailia', 'B', 'الإسماعيلية'], ['Suez', 'B', 'السويس'], ['Faiyum', 'C', 'الفيوم'], ['Beni Suef', 'C', 'بني سويف'],
        ['Minya', 'C', 'المنيا'], ['Asyut', 'C', 'أسيوط'], ['Sohag', 'C', 'سوهاج'], ['Qena', 'C', 'قنا'], ['Luxor', 'C', 'الأقصر'],
        ['Aswan', 'C', 'أسوان'], ['Red Sea', 'C', 'البحر الأحمر'], ['New Valley', 'C', 'الوادي الجديد'], ['Matrouh', 'C', 'مطروح'],
        ['North Sinai', 'C', 'شمال سيناء'], ['South Sinai', 'C', 'جنوب سيناء']
      ]
    },
    /* International rates in USD */
    international: {
      zones: {
        MENA: { label: 'Middle East & Africa', usd: 18, eta: '6–10 business days' },
        EU: { label: 'UK & Europe', usd: 25, eta: '7–12 business days' },
        WORLD: { label: 'Americas, Asia & Oceania', usd: 30, eta: '8–14 business days' }
      },
      countries: [
        ['Sudan', 'MENA', 'السودان'], ['Saudi Arabia', 'MENA', 'السعودية'], ['United Arab Emirates', 'MENA', 'الإمارات'],
        ['Qatar', 'MENA', 'قطر'], ['Kuwait', 'MENA', 'الكويت'], ['Bahrain', 'MENA', 'البحرين'], ['Oman', 'MENA', 'عُمان'],
        ['Jordan', 'MENA', 'الأردن'], ['Lebanon', 'MENA', 'لبنان'], ['Libya', 'MENA', 'ليبيا'], ['Morocco', 'MENA', 'المغرب'],
        ['Tunisia', 'MENA', 'تونس'], ['Turkey', 'MENA', 'تركيا'], ['South Africa', 'MENA', 'جنوب أفريقيا'], ['Kenya', 'MENA', 'كينيا'],
        ['Nigeria', 'MENA', 'نيجيريا'], ['United Kingdom', 'EU', 'المملكة المتحدة'], ['Ireland', 'EU', 'أيرلندا'],
        ['Germany', 'EU', 'ألمانيا'], ['France', 'EU', 'فرنسا'], ['Netherlands', 'EU', 'هولندا'], ['Belgium', 'EU', 'بلجيكا'],
        ['Italy', 'EU', 'إيطاليا'], ['Spain', 'EU', 'إسبانيا'], ['Sweden', 'EU', 'السويد'], ['Norway', 'EU', 'النرويج'],
        ['Denmark', 'EU', 'الدنمارك'], ['Switzerland', 'EU', 'سويسرا'], ['Austria', 'EU', 'النمسا'],
        ['United States', 'WORLD', 'الولايات المتحدة'], ['Canada', 'WORLD', 'كندا'], ['Australia', 'WORLD', 'أستراليا'],
        ['New Zealand', 'WORLD', 'نيوزيلندا'], ['Malaysia', 'WORLD', 'ماليزيا'], ['Other country', 'WORLD', 'دولة أخرى']
      ]
    }
  },

  /* ------------------------ Piercing services ------------------------- */
  serviceGroups: [
    { id: 'ear', label: 'Ear' },
    { id: 'face', label: 'Face & body' },
    { id: 'gems', label: 'Tooth gems & styling' }
  ],
  services: [
    { id: 'lobe', group: 'ear', name: 'Lobe', name_ar: 'شحمة الأذن', note: 'First, second or third lobe', note_ar: 'الأولى أو الثانية أو الثالثة', price: 500, mins: 15 },
    { id: 'helix', group: 'ear', name: 'Helix', name_ar: 'هيليكس', note: 'Upper outer cartilage', note_ar: 'الغضروف العلوي الخارجي', price: 650, mins: 20 },
    { id: 'forward-helix', group: 'ear', name: 'Forward helix', name_ar: 'فوروارد هيليكس', note: 'Front of the upper ear', note_ar: 'مقدمة الأذن العلوية', price: 700, mins: 20 },
    { id: 'tragus', group: 'ear', name: 'Tragus', name_ar: 'تراجوس', note: 'Small flap by the ear canal', note_ar: 'الغضروف الصغير أمام قناة الأذن', price: 700, mins: 20 },
    { id: 'conch', group: 'ear', name: 'Conch', name_ar: 'كونش', note: 'Inner or outer conch', note_ar: 'كونش داخلي أو خارجي', price: 750, mins: 20 },
    { id: 'daith', group: 'ear', name: 'Daith', name_ar: 'دايث', note: 'Innermost cartilage fold', note_ar: 'الطية الداخلية للغضروف', price: 800, mins: 25 },
    { id: 'rook', group: 'ear', name: 'Rook', name_ar: 'روك', note: 'Upper inner ridge', note_ar: 'الحافة الداخلية العلوية', price: 800, mins: 25 },
    { id: 'industrial', group: 'ear', name: 'Industrial', name_ar: 'إندستريال', note: 'Two holes, one bar', note_ar: 'ثقبان وبار واحد', price: 1000, mins: 30 },
    { id: 'nostril', group: 'face', name: 'Nose', name_ar: 'الأنف', note: 'Stud or hoop', note_ar: 'ستاد أو حلقة', price: 650, mins: 20 },
    { id: 'septum', group: 'face', name: 'Septum', name_ar: 'سبتم', note: 'Center of the nose', note_ar: 'منتصف الأنف', price: 800, mins: 20 },
    { id: 'eyebrow', group: 'face', name: 'Eyebrow', name_ar: 'الحاجب', note: 'Vertical or angled', note_ar: 'عمودي أو مائل', price: 700, mins: 20 },
    { id: 'lip', group: 'face', name: 'Lip', name_ar: 'الشفة', note: 'Labret · Monroe · Medusa', note_ar: 'لابريت · مونرو · ميدوسا', price: 750, mins: 20 },
    { id: 'navel', group: 'face', name: 'Bellybutton', name_ar: 'السُّرّة', note: 'Navel piercing', note_ar: 'بيرسينج السرة', price: 900, mins: 25 },
    { id: 'tooth-gem', group: 'gems', name: 'Tooth gem', name_ar: 'جوهرة أسنان', note: 'One crystal gem, no drilling', note_ar: 'جوهرة كريستال واحدة بدون حفر', price: 600, mins: 20 },
    { id: 'tooth-gem-set', group: 'gems', name: 'Tooth gem set', name_ar: 'طقم جواهر أسنان', note: 'Three gems, your design', note_ar: 'ثلاث جواهر بتصميمك', price: 1500, mins: 40 },
    { id: 'ear-styling', group: 'gems', name: 'Ear styling session', name_ar: 'جلسة تنسيق الأذن', note: 'Plan your ear look with Rashma', note_ar: 'تخطيط شكل الأذن مع رشمه', price: 300, mins: 30 },
    { id: 'jewelry-change', group: 'gems', name: 'Jewelry change / downsize', name_ar: 'تغيير الحلق / تصغيره', note: 'For healed or healing piercings', note_ar: 'للثقوب الملتئمة أو في مرحلة الالتئام', price: 200, mins: 15 }
  ],

  /* Portfolio on the piercings page — titles are her own reel captions */
  work: [
    { img: 'work-septum.jpg', title: 'Septum piercing', title_ar: 'بيرسينج سبتم', tag: 'face', reel: 'DejCrHtIU5X' },
    { img: 'work-eyebrow.jpg', title: 'Eyebrows piercing', title_ar: 'بيرسينج الحاجب', tag: 'face', reel: 'DfW1saSILiJ' },
    { img: 'work-tooth-gems.jpg', title: 'Tooth gems 💎', title_ar: 'جواهر الأسنان 💎', tag: 'gems', reel: 'Deh3BzBIe1l' },
    { img: 'work-nose-daith.jpg', title: 'Nose, daith & lobe', title_ar: 'أنف ودايث وشحمة أذن', tag: 'face', reel: 'DfQCMhNI2Id' },
    { img: 'work-helix-daith.jpg', title: 'Helix & daith', title_ar: 'هيليكس ودايث', tag: 'ear', reel: 'DfxeTProcs4' },
    { img: 'work-second-lobe.jpg', title: 'Second lobe ✨', title_ar: 'شحمة الأذن الثانية ✨', tag: 'ear', reel: 'DgSZy8zoi0q' },
    { img: 'work-helix.jpg', title: 'Helix 🍂', title_ar: 'هيليكس 🍂', tag: 'ear', reel: 'DeVIGK6Ic4S' },
    { img: 'work-lobe.jpg', title: 'Lobe piercing', title_ar: 'بيرسينج شحمة الأذن', tag: 'ear', reel: 'DfSPaPwInU4' }
  ],

  /* ------------------------- Jewelry catalogue ------------------------ */
  categories: [
    { id: 'rings', label: 'Rings' },
    { id: 'bracelets', label: 'Bracelets & bangles' },
    { id: 'necklaces', label: 'Necklaces' },
    { id: 'body', label: 'Body jewelry' },
    { id: 'accessories', label: 'Accessories' }
  ],
  /* Descriptions start with Rashma's own captions. Option values can be plain text,
     or { label, price } when that choice changes the price. */
  products: [
    {
      id: 'halo-set', name: 'Emerald-Cut Halo Set', name_ar: 'طقم الهالة الزمردي', category: 'necklaces', price: 850,
      img: 'halo-set.jpg', pos: '50% 45%', featured: true,
      short: 'In love 😍 Work of art 🤩 A crystal emerald-cut stone in a halo setting, as a necklace, a ring or the full set.',
      short_ar: 'وقعنا في حبه 😍 قطعة فنية 🤩 حجر كريستال بقصة زمردية داخل هالة لامعة، كسلسلة أو خاتم أو طقم كامل.',
      options: [{ name: 'Piece', values: [{ label: 'Necklace', price: 850 }, { label: 'Ring', price: 550 }, { label: 'Necklace + ring', price: 1250 }] }]
    },
    {
      id: 'ayat-band', name: 'Ayat Al-Kursi Ring & Bracelet', name_ar: 'خاتم وإسورة آية الكرسي', category: 'rings', price: 650,
      img: 'ayat-band.jpg', pos: '50% 55%', featured: true,
      short: 'A bracelet and ring engraved with Ayat Al-Kursi ♥️✨',
      short_ar: 'إسورة وخاتم محفور عليهم آية الكرسي ♥️✨',
      options: [
        { name: 'Piece', values: [{ label: 'Ring', price: 650 }, { label: 'Bracelet', price: 950 }, { label: 'Ring + bracelet', price: 1450 }] },
        { name: 'Ring size', values: ['6', '7', '8', '9'] }
      ]
    },
    {
      id: 'dot-cuff', name: 'Crystal Dot Cuff', name_ar: 'إسورة الكريستال المفتوحة', category: 'bracelets', price: 750,
      img: 'dot-cuffs.jpg', pos: '50% 50%', featured: true,
      short: 'Stainless steel ✨ An open gold cuff with tiny crystals. Stack two or three.',
      short_ar: 'ستانلس ستيل ✨ إسورة ذهبية مفتوحة بنقاط كريستال صغيرة، تُلبس واحدة أو اثنتين أو ثلاثة معًا.'
    },
    {
      id: 'wave-bracelet', name: 'Wave Snake Chain Bracelet', name_ar: 'إسورة السلسلة المموجة', category: 'bracelets', price: 600,
      img: 'wave-bracelet.jpg', pos: '50% 50%', featured: true,
      short: 'Because details matter ✨ A smooth snake chain with a soft wave and tiny gold beads, on the Rashma card.',
      short_ar: 'لأن التفاصيل تصنع الفرق ✨ سلسلة ناعمة بتموج خفيف وحبات ذهبية صغيرة، على كارت رشمه.'
    },
    {
      id: 'sun-ring', name: 'Sun Statement Ring', name_ar: 'خاتم الشمس', category: 'rings', price: 550,
      img: 'sun-ring.jpg', pos: '50% 78%',
      short: 'Rings ✨ A sculpted gold sun with an open, adjustable fit.',
      short_ar: 'خواتم ✨ شمس ذهبية منحوتة بمقاس مفتوح قابل للتعديل.'
    },
    {
      id: 'statement-cuff', name: 'Sculpted Statement Cuff', name_ar: 'إسورة عريضة منحوتة', category: 'bracelets', price: 950,
      img: 'statement-cuffs.jpg', pos: '50% 50%',
      short: 'Stainless steel ✨ Bold sculpted cuffs in three styles: leaf, nugget or curb chain.',
      short_ar: 'ستانلس ستيل ✨ أساور عريضة منحوتة بثلاثة أشكال: ورقة، مطروقة، أو سلسلة مجدولة.',
      options: [{ name: 'Style', values: ['Leaf', 'Nugget', 'Curb chain'] }]
    },
    {
      id: 'bead-chain', name: 'Gold Bead Chain', name_ar: 'سلسلة الحبات الذهبية', category: 'necklaces', price: 700,
      img: 'bead-chains.jpg', pos: '50% 75%',
      short: 'Chains and bracelets ✨ in different sizes ♥️',
      short_ar: 'سلاسل وانسيالات شداد ✨ أحجام مختلفة ♥️',
      options: [{ name: 'Tone', values: ['Gold', 'Tri-tone'] }, { name: 'Length', values: ['40 cm', '45 cm', '50 cm', '60 cm'] }]
    },
    {
      id: 'pearl-slider', name: 'Pearl Bead Slider Bracelet', name_ar: 'إسورة حبات اللؤلؤ', category: 'bracelets', price: 450,
      img: 'pearl-slider.jpg', pos: '30% 55%',
      short: 'Stainless steel ✨ Polished beads on an adjustable slider that fits every wrist.',
      short_ar: 'ستانلس ستيل ✨ حبات لامعة على إسورة قابلة للتعديل تناسب كل المعاصم.',
      options: [{ name: 'Style', values: ['Pearl & gold', 'All gold'] }]
    },
    {
      id: 'engraved-bangles', name: 'Engraved Bangle Pair', name_ar: 'زوج أساور منقوشة', category: 'bracelets', price: 1100,
      img: 'engraved-bangles.jpg', pos: '50% 45%', badge: 'New',
      short: 'New bangles arrived ❤️‍🔥 Two textured gold bangles, made to be worn together.',
      short_ar: 'وصلت أساور جديدة ❤️‍🔥 إسورتان ذهبيتان منقوشتان تُلبسان معًا.',
      options: [{ name: 'Size', values: ['S · 58 mm', 'M · 62 mm', 'L · 65 mm'] }]
    },
    {
      id: 'hand-chain', name: 'Hand Chain Ring Bracelet', name_ar: 'إسورة الكف بالخاتم', category: 'bracelets', price: 550,
      img: 'hand-chain.jpg', pos: '50% 60%',
      short: 'JEWELRYHOLIC ✨ A fine chain that links a ring to your wrist.',
      short_ar: 'JEWELRYHOLIC ✨ سلسلة رقيقة تربط الخاتم بالمعصم.'
    },
    {
      id: 'stacking-bangles', name: 'Fine Stacking Bangles · Set of 12', name_ar: 'أساور رفيعة · طقم من 12', category: 'bracelets', price: 600,
      img: 'bangle-stack.jpg', pos: '50% 50%',
      short: 'Stainless steel ✨ Thin gold bangles to stack your way.',
      short_ar: 'ستانلس ستيل ✨ أساور ذهبية رفيعة تُنسق على ذوقك.'
    },
    {
      id: 'belly-ring', name: 'Crystal Bellybutton Ring', name_ar: 'حلق سرة كريستال', category: 'body', price: 450,
      img: 'belly-rings.jpg', pos: '50% 45%',
      short: 'Bellybutton rings 🔥✨ Crystal drops on a curved 316L steel bar, for healed piercings.',
      short_ar: 'حلقان سرة 🔥✨ كريستال لامع على بار مقوس من ستانلس 316L، للثقوب الملتئمة.',
      options: [{ name: 'Finish', values: ['Gold', 'Silver'] }]
    },
    {
      id: 'scarf-cuff', name: 'Scarf Cuff Bracelet', name_ar: 'إسورة الإيشارب', category: 'accessories', price: 650,
      img: 'scarf-cuffs.jpg', pos: '50% 55%',
      short: 'Fall in love again & again ✨ A silky scarf wrapped through a gold cuff.',
      short_ar: 'حبيها مرة بعد مرة ✨ إيشارب ناعم ملفوف داخل إسورة ذهبية.',
      options: [{ name: 'Print', values: ['Navy key', 'Monochrome', 'Burgundy argyle'] }]
    },
    {
      id: 'jewelry-case', name: 'Jewelry Organizer Case', name_ar: 'منظم الإكسسوارات', category: 'accessories', price: 950,
      img: 'jewelry-case.jpg', pos: '50% 70%',
      short: 'A practical organizer for all your accessories: rings, earrings, chains and bracelets. Clear compartments keep every piece in place without tangling. Elegant, and it doesn’t take up much space.',
      short_ar: 'منظم عملي، بتقدري تخزني فيهو كل الإكسسوارات بتاعتك: خواتم، حلقان، سلاسل وأساور. مرتب بخانات واضحة، وكل قطعة بتكون في مكانها من غير ما تتلخبط أو تتشابك. شكله أنيق وما بياخد مساحة كبيرة.',
      options: [{ name: 'Color', values: ['Caramel', 'Forest green'] }],
      material: 'Leather-look case with lined compartments and a gold snap closure.',
      material_ar: 'شنطة بملمس الجلد بخانات مبطنة وقفل ذهبي.'
    }
  ]
};
