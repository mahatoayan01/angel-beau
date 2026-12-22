// ============================================================================
// ANGEL BEAUTY SALON — CENTRAL EDITABLE DATA FILE
// ============================================================================
// Edit ONLY this file to update salon details, services, prices, offers,
// reviews, hours, team, FAQs, image paths, and demo bookings.
//
// Facts marked "Google Maps" were collected verbatim from the listing:
// https://www.google.com/maps/search/?api=1&query=Angel%20Beauty%20salon%20-%20Pooja%20Pandya&query_place_id=ChIJr2Y6tayFXjkRxx-slcSGmZg
//
// Images marked `sourceType: "sample image"` are AI-generated placeholders.
// Replace them with the salon's own photos whenever ready.
// ============================================================================

export const SALON_INFO = {
  brandName: 'Angel Beauty salon',
  listingName: 'Angel Beauty salon - Pooja Pandya',
  shortMark: 'ANGEL',
  subMark: 'BEAUTY SALON',
  exclusivityLabel: 'Women Only Salon',
  tagline: 'Be Beautiful, Be You',
  category: 'Beauty Parlour',
  ownerName: 'Pooja Pandya', // From the Google Maps listing title
  rating: 4.8,
  reviewCount: 213,
  ratingBreakdown: [
    { stars: 5, count: 195 },
    { stars: 4, count: 7 },
    { stars: 3, count: 0 },
    { stars: 2, count: 2 },
    { stars: 1, count: 9 },
  ],
  address: {
    line1: 'Shop No. 43, 1st Floor, Aditya Complex',
    line2: 'Nr. Surdhara Circle, Thaltej',
    cityStatePin: 'Ahmedabad, Gujarat 380054',
    full: 'Shop No. 43, 1st Floor, Aditya Complex, Nr. Surdhara Cir, Thaltej, Ahmedabad, Gujarat 380054',
    floorLabel: 'Floor 1 · Aditya Complex',
    plusCode: '3G2F+FR Ahmedabad, Gujarat',
    coordinates: { lat: 23.0511707, lng: 72.524601 },
  },
  contact: {
    primaryPhone: '078029 60906',
    primaryPhoneHref: 'tel:+917802960906',
    secondaryPhone: '63539 48345', // Printed on the salon's Aug 2026 Google Maps menu posters
    secondaryPhoneHref: 'tel:+916353948345',
    whatsappNumber: '917802960906', // Placeholder: confirm if WhatsApp is active on the primary number
    whatsappPrefill:
      'Hello Angel Beauty salon, I would like to enquire about an appointment.',
    emailPlaceholder: 'Add official salon email', // Not listed on Google Maps
  },
  links: {
    googleMaps:
      'https://www.google.com/maps/search/?api=1&query=Angel%20Beauty%20salon%20-%20Pooja%20Pandya&query_place_id=ChIJr2Y6tayFXjkRxx-slcSGmZg',
    googleMapsEmbed:
      'https://www.google.com/maps?q=23.0511707,72.524601&z=16&output=embed',
    directions:
      'https://www.google.com/maps/dir/?api=1&destination=23.0511707,72.524601',
    instagram: '', // Placeholder: add official Instagram URL once confirmed
    facebook: '', // Placeholder: add official Facebook URL once confirmed
  },
  amenities: [
    'Women-only environment',
    'Appointment required / recommended',
    'Restroom available',
    'Good for kids',
    'Google Pay & NFC mobile payments',
    'Note: No wheelchair-accessible entrance listed on Google Maps',
  ],
  aboutCopy: {
    eyebrow: 'Thaltej · Women-Only Sanctuary',
    headline: 'Personal warmth, thoughtful care, and everyday elegance for women.',
    paragraphs: [
      'Angel Beauty salon - Pooja Pandya is a women-only beauty parlour on the first floor of Aditya Complex, near Surdhara Circle in Thaltej, Ahmedabad. Known among local regulars for its polite, soft-spoken team, hygienic setup, and personal touch, the salon brings together everyday grooming and festive occasion styling under one welcoming roof.',
      'Whether you are stopping in for eyebrow threading, a relaxing hair spa, herbal cleanup, waxing package, or getting ready with hair colour, highlights, makeup, and saree wrapping, appointments are recommended so our team can give your visit unhurried attention.',
    ],
    promisePoints: [
      {
        title: '4.8 ★ Trusted Locally',
        detail: 'Rated across 213 Google reviews by regulars in Thaltej and nearby Ahmedabad.',
      },
      {
        title: 'Women-Only Comfort',
        detail: 'A calm, private salon space created exclusively for women and kids accompanying them.',
      },
      {
        title: 'Appointment-First Care',
        detail: 'Booking ahead helps reserve time for colour, smoothing, cleanup, and occasion styling.',
      },
    ],
  },
};

export const OPENING_HOURS = [
  { day: 'Monday', short: 'Mon', hours: '11:00 AM – 8:00 PM', open24: '11:00', close24: '20:00', isOpen: true },
  { day: 'Tuesday', short: 'Tue', hours: '11:00 AM – 8:00 PM', open24: '11:00', close24: '20:00', isOpen: true },
  { day: 'Wednesday', short: 'Wed', hours: '11:00 AM – 8:00 PM', open24: '11:00', close24: '20:00', isOpen: true },
  { day: 'Thursday', short: 'Thu', hours: '11:00 AM – 8:00 PM', open24: '11:00', close24: '20:00', isOpen: true },
  { day: 'Friday', short: 'Fri', hours: '11:00 AM – 8:00 PM', open24: '11:00', close24: '20:00', isOpen: true },
  { day: 'Saturday', short: 'Sat', hours: '11:00 AM – 8:00 PM', open24: '11:00', close24: '20:00', isOpen: true },
  { day: 'Sunday', short: 'Sun', hours: '11:00 AM – 8:00 PM', open24: '11:00', close24: '20:00', isOpen: true },
];

export const TIME_SLOTS = [
  '11:00 AM',
  '11:45 AM',
  '12:30 PM',
  '1:15 PM',
  '2:00 PM',
  '2:45 PM',
  '3:30 PM',
  '4:15 PM',
  '5:00 PM',
  '5:45 PM',
  '6:30 PM',
  '7:15 PM',
];

// Media catalog — tracks origin honestly so real Maps photos and sample images are never mixed up.
export const MEDIA_ASSETS = {
  heroEditorial: {
    src: '/images/angel-beauty-salon-hero-editorial-01.jpg',
    alt: 'Plum silk, antique brass comb, jasmine blossoms, and amber oil bottle on sunlit travertine stone',
    sourceType: 'sample image',
    caption: 'Editorial mood image (sample image)',
  },
  interiorMaps: {
    src: '/images/angel-beauty-salon-interior-maps-01.jpg',
    alt: 'Angel Beauty salon interior styling chairs and professional trolley in Thaltej, Ahmedabad',
    sourceType: 'Google Maps photo',
    caption: 'Real salon interior — from Google Maps listing',
  },
  menuHairMaps: {
    src: '/images/angel-beauty-salon-menu-hair-maps-01.jpg',
    alt: 'Angel Beauty salon Rakshabandhan hair and makeup offers menu poster from Google Maps',
    sourceType: 'Google Maps photo',
    caption: 'Original Aug 2026 seasonal offer poster — from Google Maps listing',
  },
  menuWaxingMaps: {
    src: '/images/angel-beauty-salon-menu-waxing-maps-01.jpg',
    alt: 'Angel Beauty salon Rakshabandhan waxing packages menu poster from Google Maps',
    sourceType: 'Google Maps photo',
    caption: 'Original Aug 2026 waxing packages poster — from Google Maps listing',
  },
  hairHighlights: {
    src: '/images/angel-beauty-salon-hair-highlights-01.jpg',
    alt: 'Long wavy dark brown hair with warm caramel highlights',
    sourceType: 'sample image',
    caption: 'Hair colour & highlights reference (sample image)',
  },
  hairSpa: {
    src: '/images/angel-beauty-salon-hair-spa-01.jpg',
    alt: 'Ceramic bowl with creamy hair spa mask, wooden comb, and folded cream towels',
    sourceType: 'sample image',
    caption: 'Hair spa ritual reference (sample image)',
  },
  hairUpdo: {
    src: '/images/angel-beauty-salon-hair-updo-01.jpg',
    alt: 'Traditional floral low bun updo adorned with white baby breath and mauve blossoms',
    sourceType: 'sample image',
    caption: 'Festive floral updo reference (sample image)',
  },
  nanoplastia: {
    src: '/images/angel-beauty-salon-nanoplastia-01.jpg',
    alt: 'Sleek glossy straight dark espresso hair',
    sourceType: 'sample image',
    caption: 'Smoothing & Nanoplastia reference (sample image)',
  },
  makeupOccasion: {
    src: '/images/angel-beauty-salon-makeup-occasion-01.jpg',
    alt: 'Antique gold compact, berry lipstick, brushes, and silk ribbon on cream marble',
    sourceType: 'sample image',
    caption: 'Occasion makeup palette reference (sample image)',
  },
  skinCleanup: {
    src: '/images/angel-beauty-salon-skin-cleanup-01.jpg',
    alt: 'Herbal clay mask bowl, frosted glass serum dropper, and ivory linen washcloth',
    sourceType: 'sample image',
    caption: 'Herbal cleanup & D-Tan reference (sample image)',
  },
  waxingCare: {
    src: '/images/angel-beauty-salon-waxing-care-01.jpg',
    alt: 'Warm golden wax bowl, wooden spatula, cotton threading spool, and plum linen towel',
    sourceType: 'sample image',
    caption: 'Waxing & threading care reference (sample image)',
  },
};

// Only categories genuinely offered by Angel Beauty salon (verified via Google Maps menu posters & reviews)
export const SERVICE_CATEGORIES = [
  { id: 'all', label: 'All Services' },
  { id: 'hair', label: 'Hair' },
  { id: 'skin', label: 'Skin & Cleanup' },
  { id: 'makeup', label: 'Makeup & Saree' },
  { id: 'waxing', label: 'Waxing & Threading' },
  { id: 'packages', label: 'Packages' },
];

export const SERVICES = [
  // Hair
  {
    id: 'global-hair-colour',
    category: 'hair',
    name: 'Global Hair Colour',
    shortDesc: 'Rich, even all-over shade customized to complement your undertone and hair texture.',
    duration: '90–120 mins',
    priceDisplay: '₹1,500*',
    priceValue: 1500,
    priceNote: 'From Aug 2026 seasonal poster — confirm current rate at booking',
    popular: true,
    image: MEDIA_ASSETS.hairHighlights,
  },
  {
    id: 'root-touchup',
    category: 'hair',
    name: 'Root Touchup',
    shortDesc: 'Seamless regrowth blending to keep your existing hair colour looking fresh and polished.',
    duration: '45–60 mins',
    priceDisplay: '₹700*',
    priceValue: 700,
    priceNote: 'From Aug 2026 seasonal poster — confirm current rate at booking',
    popular: true,
    image: MEDIA_ASSETS.hairHighlights,
  },
  {
    id: 'nanoplastia-treatment',
    category: 'hair',
    name: 'Nanoplastia Treatment',
    shortDesc: 'Smoothing and frizz-control hair treatment for soft, sleek, manageable shine.',
    duration: '150–180 mins',
    priceDisplay: '₹4,500*',
    priceValue: 4500,
    priceNote: 'From Aug 2026 seasonal poster — length/density may vary',
    popular: true,
    image: MEDIA_ASSETS.nanoplastia,
  },
  {
    id: 'blue-tox-treatment',
    category: 'hair',
    name: 'Blue Tox Treatment',
    shortDesc: 'Deep repairing smoothing treatment designed to tame dryness and restore silky softness.',
    duration: '120–150 mins',
    priceDisplay: '₹4,000*',
    priceValue: 4000,
    priceNote: 'From Aug 2026 seasonal poster — length/density may vary',
    popular: false,
    image: MEDIA_ASSETS.nanoplastia,
  },
  {
    id: 'highlights',
    category: 'hair',
    name: 'Highlights',
    shortDesc: 'Dimensional caramel, honey, or subtle tonal streaks praised by returning clients.',
    duration: '120–150 mins',
    priceDisplay: 'Price on request',
    priceValue: null,
    priceNote: 'Custom quoted based on hair length & shade',
    popular: false,
    image: MEDIA_ASSETS.hairHighlights,
  },
  {
    id: 'hair-spa',
    category: 'hair',
    name: 'Hair Spa',
    shortDesc: 'Nourishing mask, relaxing scalp care, and steam finish for refreshed, softer strands.',
    duration: '60 mins',
    priceDisplay: 'Price on request',
    priceValue: null,
    priceNote: 'Confirm current rate when booking',
    popular: true,
    image: MEDIA_ASSETS.hairSpa,
  },
  {
    id: 'haircut-wash-styling',
    category: 'hair',
    name: 'Haircut, Wash & Styling',
    shortDesc: 'Consultation-led cut, gentle wash, blowout, or festive floral bun updo styling.',
    duration: '45–75 mins',
    priceDisplay: 'Price on request',
    priceValue: null,
    priceNote: 'Confirm current rate when booking',
    popular: false,
    image: MEDIA_ASSETS.hairUpdo,
  },

  // Skin & Cleanup
  {
    id: 'herbal-cleanup',
    category: 'skin',
    name: 'Herbal Cleanup',
    shortDesc: 'Gentle botanical cleansing, exfoliation, and soothing mask for an instant fresh glow.',
    duration: '45 mins',
    priceDisplay: 'Price on request',
    priceValue: null,
    priceNote: 'Also included inside all waxing combo packages',
    popular: true,
    image: MEDIA_ASSETS.skinCleanup,
  },
  {
    id: 'face-detan',
    category: 'skin',
    name: 'Face D-Tan',
    shortDesc: 'Brightening de-tan treatment to help revive dull, sun-exposed skin evenly.',
    duration: '30 mins',
    priceDisplay: 'Price on request',
    priceValue: null,
    priceNote: 'Also included inside all waxing combo packages',
    popular: false,
    image: MEDIA_ASSETS.skinCleanup,
  },

  // Makeup & Saree
  {
    id: 'occasion-makeup-combo',
    category: 'makeup',
    name: 'Makeup, Hair Style & Saree Wrapping',
    shortDesc: 'Complete festive or party-ready look combining makeup, hair styling, and saree draping.',
    duration: '90–120 mins',
    priceDisplay: '₹2,500',
    priceValue: 2500,
    priceNote: 'From Aug 2026 seasonal poster — confirm availability & products',
    popular: true,
    image: MEDIA_ASSETS.makeupOccasion,
  },
  {
    id: 'engagement-floral-updo',
    category: 'makeup',
    name: 'Festive Hair Updo & Saree Draping',
    shortDesc: 'Structured bun or waves adorned with fresh flowers alongside crisp saree pleating.',
    duration: '60 mins',
    priceDisplay: 'Price on request',
    priceValue: null,
    priceNote: 'Flowers provided by client or arranged on request',
    popular: false,
    image: MEDIA_ASSETS.hairUpdo,
  },

  // Waxing & Threading
  {
    id: 'eyebrow-threading',
    category: 'waxing',
    name: 'Eyebrow Threading & Beautification',
    shortDesc: 'Precise, neat shaping tailored to soften and frame your natural brow arch.',
    duration: '15–20 mins',
    priceDisplay: 'Price on request',
    priceValue: null,
    priceNote: 'Confirm current rate when booking',
    popular: false,
    image: MEDIA_ASSETS.waxingCare,
  },
  {
    id: 'body-waxing',
    category: 'waxing',
    name: 'Body Waxing (Sugar / Cream / Rica)',
    shortDesc: 'Hygienic waxing options chosen to suit normal to sensitive skin types.',
    duration: '45–60 mins',
    priceDisplay: 'Price on request',
    priceValue: null,
    priceNote: 'Individual areas quoted at the salon',
    popular: false,
    image: MEDIA_ASSETS.waxingCare,
  },

  // Packages (verbatim items from the salon's Aug 2026 Google Maps poster)
  {
    id: 'sugar-wax-package',
    category: 'packages',
    name: 'Sugar Wax Care Package',
    shortDesc: 'Includes Hand, Under arms, Half leg, Face D-Tan, and Herbal Cleanup.',
    duration: '90 mins',
    priceDisplay: '₹1,000',
    priceValue: 1000,
    priceNote: 'From Aug 2026 seasonal poster — confirm current offer validity',
    popular: true,
    includes: ['Hand', 'Under arms', 'Half leg', 'Face D-Tan', 'Herbal Cleanup'],
    image: MEDIA_ASSETS.waxingCare,
  },
  {
    id: 'cream-wax-package',
    category: 'packages',
    name: 'Cream Wax Care Package',
    shortDesc: 'Includes Hand, Under arms, Half leg, Face D-Tan, and Herbal Cleanup.',
    duration: '90 mins',
    priceDisplay: '₹1,300',
    priceValue: 1300,
    priceNote: 'From Aug 2026 seasonal poster — confirm current offer validity',
    popular: false,
    includes: ['Hand', 'Under arms', 'Half leg', 'Face D-Tan', 'Herbal Cleanup'],
    image: MEDIA_ASSETS.waxingCare,
  },
  {
    id: 'rica-wax-package',
    category: 'packages',
    name: 'Rica Wax Care Package',
    shortDesc: 'Includes Hand, Under arms, Half leg, Face D-Tan, and Herbal Cleanup.',
    duration: '90 mins',
    priceDisplay: '₹1,500',
    priceValue: 1500,
    priceNote: 'From Aug 2026 seasonal poster — confirm current offer validity',
    popular: true,
    includes: ['Hand', 'Under arms', 'Half leg', 'Face D-Tan', 'Herbal Cleanup'],
    image: MEDIA_ASSETS.waxingCare,
  },
];

// Seasonal Offer Posters — straight from the salon's own Google Maps Menu tab (Aug 2026)
export const SEASONAL_OFFERS = {
  title: 'Seasonal Offer Reference',
  subtitle:
    'Published on Google Maps (August 2026 Rakshabandhan menu posters, valid till 30 August). Please call or confirm in-salon for currently active festive pricing.',
  posterItems: [
    {
      label: 'Global Hair Colour*',
      price: '₹1,500*',
      serviceId: 'global-hair-colour',
    },
    {
      label: 'Root Touchup*',
      price: '₹700*',
      serviceId: 'root-touchup',
    },
    {
      label: 'Nanoplastia Treatment',
      price: '₹4,500*',
      serviceId: 'nanoplastia-treatment',
    },
    {
      label: 'Blue Tox Treatment',
      price: '₹4,000*',
      serviceId: 'blue-tox-treatment',
    },
    {
      label: 'Makeup / Hair Style / Saree Wrapping',
      price: '₹2,500',
      serviceId: 'occasion-makeup-combo',
    },
  ],
  waxingTiers: [
    {
      name: 'Sugar Wax',
      price: '₹1,000',
      serviceId: 'sugar-wax-package',
      includes: ['Hand', 'Under arms', 'Half leg', 'Face D-Tan', 'Herbal Cleanup'],
      featured: false,
    },
    {
      name: 'Cream Wax',
      price: '₹1,300',
      serviceId: 'cream-wax-package',
      includes: ['Hand', 'Under arms', 'Half leg', 'Face D-Tan', 'Herbal Cleanup'],
      featured: true,
    },
    {
      name: 'Rica Wax',
      price: '₹1,500',
      serviceId: 'rica-wax-package',
      includes: ['Hand', 'Under arms', 'Half leg', 'Face D-Tan', 'Herbal Cleanup'],
      featured: false,
    },
  ],
  posters: [MEDIA_ASSETS.menuHairMaps, MEDIA_ASSETS.menuWaxingMaps],
};

// Team members: ONLY names explicitly seen on the Google Maps listing / real reviews.
// Neutral monogram cards are used instead of stock/AI portraits so we never misrepresent real people.
export const TEAM_MEMBERS = [
  {
    id: 'any',
    name: 'Any Available Specialist',
    role: 'Earliest open slot',
    initials: 'AB',
    note: 'We will assign our next available team member for your selected time.',
    isOptionOnly: true,
  },
  {
    id: 'pooja-pandya',
    name: 'Pooja Pandya',
    role: 'Owner · Listing Name',
    initials: 'PP',
    note: 'Named on the Google Maps listing "Angel Beauty salon - Pooja Pandya". Add bio & portrait here.',
    isPlaceholderProfile: true,
  },
  {
    id: 'hetal',
    name: 'Hetal',
    role: 'Salon Specialist (mentioned in Google reviews)',
    initials: 'H',
    note: 'Praised by clients for waxing, hair wash, and meticulous care. Add full title & photo here.',
    isPlaceholderProfile: true,
  },
  {
    id: 'sheetal',
    name: 'Sheetal',
    role: 'Salon Specialist (mentioned in Google reviews)',
    initials: 'S',
    note: 'Praised by clients for meticulous work across full beauty packages. Add full title & photo here.',
    isPlaceholderProfile: true,
  },
];

// Work & Sanctuary Gallery — clearly separates real Google Maps photos from AI sample images
export const GALLERY_ITEMS = [
  {
    id: 'g-interior',
    title: 'Inside Angel Beauty salon',
    tag: 'Google Maps Photo',
    isRealPhoto: true,
    image: MEDIA_ASSETS.interiorMaps,
  },
  {
    id: 'g-highlights',
    title: 'Caramel Highlights Inspiration',
    tag: 'Sample Image',
    isRealPhoto: false,
    image: MEDIA_ASSETS.hairHighlights,
  },
  {
    id: 'g-updo',
    title: 'Festive Floral Bun Inspiration',
    tag: 'Sample Image',
    isRealPhoto: false,
    image: MEDIA_ASSETS.hairUpdo,
  },
  {
    id: 'g-spa',
    title: 'Hair Spa & Scalp Ritual',
    tag: 'Sample Image',
    isRealPhoto: false,
    image: MEDIA_ASSETS.hairSpa,
  },
  {
    id: 'g-nano',
    title: 'Smooth Glossy Finish Inspiration',
    tag: 'Sample Image',
    isRealPhoto: false,
    image: MEDIA_ASSETS.nanoplastia,
  },
  {
    id: 'g-makeup',
    title: 'Occasion Makeup Palette',
    tag: 'Sample Image',
    isRealPhoto: false,
    image: MEDIA_ASSETS.makeupOccasion,
  },
];

// Verbatim reviews pulled directly from the Google Maps listing (never rewritten or invented)
export const REVIEWS = [
  {
    id: 'r1',
    author: 'Manisha Burad',
    meta: 'Google Review · 4 months ago',
    rating: 5,
    text: 'Soft spoken staff\nNice experience\nReasonable price\nToo good to try\nClean up is excellent.',
  },
  {
    id: 'r2',
    author: 'himani aurora',
    meta: 'Google Review · 4 months ago',
    rating: 5,
    text: 'Had got hair colour and hair styled qhixh was done upto satisfaction and perfection !!',
  },
  {
    id: 'r3',
    author: 'Brinda Nathvani',
    meta: 'Google Review · 11 months ago',
    rating: 5,
    text: 'Hetal was excellent. I got waxing and a hair wash done, and both services were really good. I’ll definitely visit again',
  },
  {
    id: 'r4',
    author: 'Sukanya Mukherjee',
    meta: 'Local Guide · a year ago',
    rating: 5,
    text: 'This is a really good salon and have awesome packages for women looking for a comprehensive treatment in reasonable price. Hetal and Sheetal worked meticulously in providing amazing services. 10/10 would recommend them.',
  },
  {
    id: 'r5',
    author: 'PRIYANKA PADWAL',
    meta: 'Local Guide · 4 years ago',
    rating: 5,
    text: 'I have been here a month ago. Primarily I was only interested in a haircut and other general things. But after discussing with the host, I thought I should get done my first ever highlights. I was bit doubtful about the results but they looked beautiful !! I\'m so happy and satisfied with their service plus excellence in what they do. Also the rates are affordable.',
  },
  {
    id: 'r6',
    author: 'Anuradha Gamot',
    meta: 'Google Review · 5 years ago',
    rating: 5,
    text: 'I had purchased hair spa. They treated me very well. The staff there is very friendly. Service was awesome thanks',
  },
  {
    id: 'r7',
    author: 'Shafaque_ Tarique_0082',
    meta: 'Google Review · 5 years ago',
    rating: 5,
    text: 'Really happy with the service!! Staffs were experienced and quite friendly. Over all very satisfying visit.',
  },
  {
    id: 'r8',
    author: 'Reetu gumber',
    meta: 'Google Review · 4 months ago',
    rating: 5,
    text: 'Good service totally satisfied staff is very good',
  },
];

// No official Instagram URL was listed on Google Maps — clearly labeled placeholders
export const INSTAGRAM_PLACEHOLDERS = [
  {
    id: 'ig1',
    label: 'Hair Highlights Reel',
    caption: 'Connect official @instagram handle in src/data/salon.js',
    image: MEDIA_ASSETS.hairHighlights,
  },
  {
    id: 'ig2',
    label: 'Floral Updo Look',
    caption: 'Sample placeholder — replace with real salon post',
    image: MEDIA_ASSETS.hairUpdo,
  },
  {
    id: 'ig3',
    label: 'Herbal Cleanup Ritual',
    caption: 'Sample placeholder — replace with real salon post',
    image: MEDIA_ASSETS.skinCleanup,
  },
  {
    id: 'ig4',
    label: 'Festive Makeup Studio',
    caption: 'Sample placeholder — replace with real salon post',
    image: MEDIA_ASSETS.makeupOccasion,
  },
];

export const FAQS = [
  {
    q: 'Is Angel Beauty salon exclusively for women?',
    a: 'Yes. Both the salon’s Google Maps profile and printed menu posters confirm that Angel Beauty salon is a women-only salon. Google Maps also notes it is good for kids accompanying guests.',
  },
  {
    q: 'Do I need to book an appointment in advance?',
    a: 'Appointments are recommended and listed as required on Google Maps, especially for hair colour, highlights, smoothing treatments, makeup, and weekend slots. You can request a slot online here or call 078029 60906.',
  },
  {
    q: 'Are the prices shown on this website final?',
    a: 'The prices marked with a rupee amount come directly from the salon’s August 2026 seasonal Rakshabandhan offer posters uploaded on Google Maps. Services without a posted rate are shown as "Price on request." Please confirm final current pricing when booking.',
  },
  {
    q: 'What payment methods are accepted at the salon?',
    a: 'According to Google Maps, the salon accepts Google Pay and NFC mobile payments in-store. Online checkout on this demo website is strictly a demo flow — no money is charged and no card/UPI details are collected.',
  },
  {
    q: 'Is there wheelchair-accessible entry?',
    a: 'Google Maps lists no wheelchair-accessible entrance, as the salon is located on the 1st Floor of Aditya Complex near Surdhara Circle. Please call ahead if you need assistance finding the entrance.',
  },
  {
    q: 'What are your opening hours?',
    a: 'Angel Beauty salon is open every day of the week (Monday to Sunday) from 11:00 AM to 8:00 PM. Hours may vary on public holidays.',
  },
];

// Demo owner login credentials (DEMO ONLY — NOT real security)
export const DEMO_OWNER_AUTH = {
  email: 'owner@angelsalon.demo',
  password: 'Angel@123',
};

// Clearly labeled SAMPLE bookings pre-loaded for the Owner Dashboard demo
export const SAMPLE_BOOKINGS = [
  {
    id: 'ABS-1001',
    createdAt: '2026-12-22T09:15:00+05:30',
    customerName: 'Sample Client — Priya P.',
    customerPhone: '98000 00001',
    date: '2026-12-22',
    timeSlot: '11:45 AM',
    stylist: 'Hetal',
    services: [
      { id: 'rica-wax-package', name: 'Rica Wax Care Package', priceDisplay: '₹1,500', priceValue: 1500 },
    ],
    estimatedTotal: 1500,
    hasOnRequestPrice: false,
    paymentMethod: 'Demo — Pay at Salon (Google Pay)',
    paymentStatus: 'Demo Pending',
    status: 'Confirmed',
    notes: 'Sample booking record for dashboard preview.',
    isSample: true,
  },
  {
    id: 'ABS-1002',
    createdAt: '2026-12-22T10:05:00+05:30',
    customerName: 'Sample Client — Kavita S.',
    customerPhone: '98000 00002',
    date: '2026-12-22',
    timeSlot: '2:00 PM',
    stylist: 'Sheetal',
    services: [
      { id: 'global-hair-colour', name: 'Global Hair Colour', priceDisplay: '₹1,500*', priceValue: 1500 },
      { id: 'eyebrow-threading', name: 'Eyebrow Threading & Beautification', priceDisplay: 'Price on request', priceValue: null },
    ],
    estimatedTotal: 1500,
    hasOnRequestPrice: true,
    paymentMethod: 'Demo Payment — Simulated Confirmation',
    paymentStatus: 'Demo Paid',
    status: 'Pending',
    notes: 'Sample booking record for dashboard preview.',
    isSample: true,
  },
  {
    id: 'ABS-1003',
    createdAt: '2026-12-21T16:40:00+05:30',
    customerName: 'Sample Client — Meera D.',
    customerPhone: '98000 00003',
    date: '2026-12-22',
    timeSlot: '4:15 PM',
    stylist: 'Any Available Specialist',
    services: [
      { id: 'occasion-makeup-combo', name: 'Makeup, Hair Style & Saree Wrapping', priceDisplay: '₹2,500', priceValue: 2500 },
    ],
    estimatedTotal: 2500,
    hasOnRequestPrice: false,
    paymentMethod: 'Demo Payment — Simulated Confirmation',
    paymentStatus: 'Demo Paid',
    status: 'Completed',
    notes: 'Sample booking record for dashboard preview.',
    isSample: true,
  },
  {
    id: 'ABS-1004',
    createdAt: '2026-12-20T14:20:00+05:30',
    customerName: 'Sample Client — Nidhi R.',
    customerPhone: '98000 00004',
    date: '2026-12-24',
    timeSlot: '12:30 PM',
    stylist: 'Hetal',
    services: [
      { id: 'sugar-wax-package', name: 'Sugar Wax Care Package', priceDisplay: '₹1,000', priceValue: 1000 },
    ],
    estimatedTotal: 1000,
    hasOnRequestPrice: false,
    paymentMethod: 'Demo — Pay at Salon (Google Pay)',
    paymentStatus: 'Demo Cancelled',
    status: 'Cancelled',
    notes: 'Sample booking record for dashboard preview.',
    isSample: true,
  },
];
