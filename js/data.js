/**
 * Category and product catalog.
 *
 * This file acts as the data layer. Later, you can replace getProducts()
 * with a fetch() call to your backend API without changing the pages.
 */

const CATEGORIES = [
  {
    id: "mobile-phones",
    name: "Mobile Phones",
    description: "Smartphones and reliable button phones for every budget.",
    icon: "📱",
    image: "images/smartphone.svg",
    subcategories: [
      { id: "android-smartphones", name: "Android Smartphones" },
      { id: "button-phones", name: "Button Phones" }
    ]
  },
  {
    id: "mobile-accessories",
    name: "Mobile Accessories",
    description: "Chargers, audio, power and protection for your devices.",
    icon: "🎧",
    image: "images/headphones.svg",
    subcategories: [
      { id: "chargers", name: "Chargers" },
      { id: "earphones", name: "Earphones" },
      { id: "headphones", name: "Headphones" },
      { id: "power-banks", name: "Power Banks" },
      { id: "data-cables", name: "Data Cables" },
      { id: "mobile-covers", name: "Mobile Covers" },
      { id: "screen-protectors", name: "Screen Protectors" }
    ]
  },
  {
    id: "electrical-wiring",
    name: "Electrical & Wiring Products",
    description: "Quality wiring, switches, lighting and safety essentials.",
    icon: "⚡",
    image: "images/circuit-breaker.svg",
    subcategories: [
      { id: "electric-wires-cables", name: "Electric Wires and Cables" },
      { id: "switches-sockets", name: "Switches and Sockets" },
      { id: "led-lights", name: "LED Lights" },
      { id: "circuit-breakers", name: "Circuit Breakers" },
      { id: "electrical-accessories", name: "Electrical Accessories" },
      { id: "home-wiring-materials", name: "Other Home Wiring Materials" }
    ]
  }
];

/**
 * Sample product catalog.
 * Fields:
 *  id, name, brand, category, subcategory, price, oldPrice,
 *  rating, reviews, stock, badge, image, description, specs, added (ISO date)
 */
const PRODUCTS = [
  // ---------- Android Smartphones ----------
  {
    id: "ph-001",
    name: "Samsung Galaxy A15 5G (6/128GB)",
    brand: "Samsung",
    category: "mobile-phones",
    subcategory: "android-smartphones",
    price: 24990,
    oldPrice: 27990,
    rating: 4.8,
    reviews: 124,
    stock: 14,
    badge: "Featured",
    image: "images/smartphone.svg",
    description: "6.5-inch Super AMOLED display, 50MP triple camera and 5000mAh battery with 25W fast charging. Official warranty included.",
    specs: { Display: "6.5\" Super AMOLED 90Hz", Storage: "6GB RAM / 128GB", Camera: "50MP + 5MP + 2MP", Battery: "5000mAh, 25W", Warranty: "1 Year Official" },
    added: "2026-11-10"
  },
  {
    id: "ph-002",
    name: "Xiaomi Redmi Note 13 (8/256GB)",
    brand: "Xiaomi",
    category: "mobile-phones",
    subcategory: "android-smartphones",
    price: 21999,
    oldPrice: 24500,
    rating: 4.7,
    reviews: 98,
    stock: 9,
    badge: "Popular",
    image: "images/smartphone-pro.svg",
    description: "108MP OIS camera, 1.5K AMOLED display and 67W turbo charging in a slim, stylish body.",
    specs: { Display: "6.67\" AMOLED 120Hz", Storage: "8GB RAM / 256GB", Camera: "108MP OIS + 8MP + 2MP", Battery: "5000mAh, 67W", Warranty: "1 Year Official" },
    added: "2026-10-05"
  },
  {
    id: "ph-003",
    name: "Realme C65 (6/128GB)",
    brand: "Realme",
    category: "mobile-phones",
    subcategory: "android-smartphones",
    price: 14999,
    oldPrice: 16999,
    rating: 4.5,
    reviews: 76,
    stock: 18,
    badge: "New",
    image: "images/smartphone-budget.svg",
    description: "Budget-friendly daily performer with a 90Hz display, 50MP AI camera and long-lasting 5000mAh battery.",
    specs: { Display: "6.67\" LCD 90Hz", Storage: "6GB RAM / 128GB", Camera: "50MP AI + 2MP", Battery: "5000mAh, 45W", Warranty: "1 Year Official" },
    added: "2026-12-18"
  },
  {
    id: "ph-004",
    name: "Tecno Spark 20 Pro (8/256GB)",
    brand: "Tecno",
    category: "mobile-phones",
    subcategory: "android-smartphones",
    price: 18990,
    oldPrice: 20990,
    rating: 4.4,
    reviews: 61,
    stock: 7,
    badge: "Offer",
    image: "images/smartphone-pro.svg",
    description: "108MP main camera with a 120Hz punch-hole display and 33W fast charging for all-day use.",
    specs: { Display: "6.78\" IPS 120Hz", Storage: "8GB RAM / 256GB", Camera: "108MP + 2MP", Battery: "5000mAh, 33W", Warranty: "1 Year Official" },
    added: "2026-12-02"
  },

  // ---------- Button Phones ----------
  {
    id: "ph-005",
    name: "Nokia 105 (2023 Edition)",
    brand: "Nokia",
    category: "mobile-phones",
    subcategory: "button-phones",
    price: 1850,
    oldPrice: 2100,
    rating: 4.6,
    reviews: 145,
    stock: 40,
    badge: "Popular",
    image: "images/button-phone.svg",
    description: "Classic durable keypad phone with FM radio, torch and up to 15 days of standby battery life.",
    specs: { Display: "1.77\" TFT", Battery: "800mAh", Features: "FM Radio, Torch, Games", SIM: "Dual SIM", Warranty: "1 Year" },
    added: "2026-09-12"
  },
  {
    id: "ph-006",
    name: "Samsung B310E Duos",
    brand: "Samsung",
    category: "mobile-phones",
    subcategory: "button-phones",
    price: 2590,
    oldPrice: 2900,
    rating: 4.5,
    reviews: 88,
    stock: 22,
    badge: "",
    image: "images/button-phone.svg",
    description: "Reliable dual-SIM button phone with big clear keypad, loud speaker and long battery backup.",
    specs: { Display: "1.77\" TFT", Battery: "1000mAh", Features: "FM Radio, Torch, MP3", SIM: "Dual SIM", Warranty: "1 Year" },
    added: "2026-08-20"
  },

  // ---------- Chargers ----------
  {
    id: "ac-001",
    name: "Anker 20W USB-C PD Fast Charger",
    brand: "Anker",
    category: "mobile-accessories",
    subcategory: "chargers",
    price: 1390,
    oldPrice: 1750,
    rating: 4.9,
    reviews: 167,
    stock: 35,
    badge: "Featured",
    image: "images/charger.svg",
    description: "Compact PowerIQ 3.0 charger for iPhone and Android. Charges up to 50% in about 30 minutes with multiple safety protections.",
    specs: { Output: "20W USB-C PD", Input: "100–240V", Protection: "Over-current, Short-circuit", Compatibility: "USB-C devices", Warranty: "18 Months" },
    added: "2026-10-14"
  },
  {
    id: "ac-002",
    name: "Xiaomi 33W Fast Charger Adapter",
    brand: "Xiaomi",
    category: "mobile-accessories",
    subcategory: "chargers",
    price: 850,
    oldPrice: 1100,
    rating: 4.6,
    reviews: 132,
    stock: 44,
    badge: "Offer",
    image: "images/charger.svg",
    description: "Original-spec 33W turbo charger with USB-A output for Redmi and other USB-powered devices.",
    specs: { Output: "33W USB-A", Input: "100–240V", Protection: "Smart IC", Compatibility: "Android & USB devices", Warranty: "6 Months" },
    added: "2026-11-22"
  },

  // ---------- Earphones ----------
  {
    id: "ac-003",
    name: "Realme Buds Classic Wired Earphone",
    brand: "Realme",
    category: "mobile-accessories",
    subcategory: "earphones",
    price: 590,
    oldPrice: 750,
    rating: 4.5,
    reviews: 210,
    stock: 60,
    badge: "Popular",
    image: "images/earphones.svg",
    description: "11mm bass boost drivers with ergonomic in-ear fit, inline mic and 3.5mm jack.",
    specs: { Driver: "11mm Bass Boost", Connector: "3.5mm", Mic: "Inline with remote", Cable: "1.2m Tangle-free", Warranty: "6 Months" },
    added: "2026-09-30"
  },
  {
    id: "ac-004",
    name: "Oraimo FreePods 3 TWS Earbuds",
    brand: "Oraimo",
    category: "mobile-accessories",
    subcategory: "earphones",
    price: 1990,
    oldPrice: 2490,
    rating: 4.7,
    reviews: 94,
    stock: 26,
    badge: "New",
    image: "images/earphones.svg",
    description: "True wireless earbuds with Bluetooth 5.3, directional mic for clear calls and up to 30 hours total playtime with case.",
    specs: { Bluetooth: "5.3", Playtime: "8h + 22h case", Charging: "USB-C", "Water Resistance": "IPX4", Warranty: "12 Months" },
    added: "2026-12-20"
  },

  // ---------- Headphones ----------
  {
    id: "ac-005",
    name: "Havit H2002d Wired Over-Ear Headphone",
    brand: "Havit",
    category: "mobile-accessories",
    subcategory: "headphones",
    price: 2250,
    oldPrice: 2800,
    rating: 4.6,
    reviews: 83,
    stock: 19,
    badge: "Featured",
    image: "images/headphones.svg",
    description: "40mm dynamic drivers, soft memory-foam ear cups and adjustable headband for comfortable all-day listening.",
    specs: { Driver: "40mm", Connector: "3.5mm", Frequency: "20Hz–20kHz", Weight: "220g", Warranty: "12 Months" },
    added: "2026-10-28"
  },
  {
    id: "ac-006",
    name: "Baseus Bowie H1i ANC Bluetooth Headphone",
    brand: "Baseus",
    category: "mobile-accessories",
    subcategory: "headphones",
    price: 4690,
    oldPrice: 5490,
    rating: 4.8,
    reviews: 57,
    stock: 11,
    badge: "New",
    image: "images/headphones.svg",
    description: "Hybrid active noise cancellation, 70-hour battery and low-latency mode for music, calls and gaming.",
    specs: { Bluetooth: "5.3", ANC: "Hybrid up to 42dB", Playtime: "70 Hours", Charging: "USB-C Fast", Warranty: "12 Months" },
    added: "2026-12-12"
  },

  // ---------- Power Banks ----------
  {
    id: "ac-007",
    name: "Oraimo 20000mAh 22.5W Power Bank",
    brand: "Oraimo",
    category: "mobile-accessories",
    subcategory: "power-banks",
    price: 2790,
    oldPrice: 3390,
    rating: 4.7,
    reviews: 118,
    stock: 28,
    badge: "Popular",
    image: "images/powerbank.svg",
    description: "High-capacity 20000mAh power bank with 22.5W super fast charge, dual USB outputs and LED battery indicator.",
    specs: { Capacity: "20000mAh", Output: "22.5W + 12W", Ports: "USB-C + 2x USB-A", Input: "18W USB-C / Micro", Warranty: "12 Months" },
    added: "2026-11-02"
  },
  {
    id: "ac-008",
    name: "Anker 10000mAh Compact Power Bank",
    brand: "Anker",
    category: "mobile-accessories",
    subcategory: "power-banks",
    price: 3150,
    oldPrice: 3690,
    rating: 4.9,
    reviews: 72,
    stock: 16,
    badge: "",
    image: "images/powerbank.svg",
    description: "Pocket-sized 10000mAh backup with 20W USB-C Power Delivery and pass-through charging.",
    specs: { Capacity: "10000mAh", Output: "20W USB-C PD", Ports: "USB-C + USB-A", Feature: "Pass-through", Warranty: "18 Months" },
    added: "2026-09-18"
  },

  // ---------- Data Cables ----------
  {
    id: "ac-009",
    name: "Baseus 3A USB-C Fast Charging Cable (1m)",
    brand: "Baseus",
    category: "mobile-accessories",
    subcategory: "data-cables",
    price: 390,
    oldPrice: 520,
    rating: 4.7,
    reviews: 186,
    stock: 90,
    badge: "Popular",
    image: "images/data-cable.svg",
    description: "Braided nylon USB-C cable supporting 3A fast charging and 480Mbps data transfer with reinforced connectors.",
    specs: { Current: "3A Max", Length: "1 Meter", Material: "Nylon Braided", "Data Speed": "480Mbps", Warranty: "6 Months" },
    added: "2026-08-11"
  },
  {
    id: "ac-010",
    name: "Anker PowerLine II Lightning Cable (1.5m)",
    brand: "Anker",
    category: "mobile-accessories",
    subcategory: "data-cables",
    price: 890,
    oldPrice: 1150,
    rating: 4.8,
    reviews: 101,
    stock: 38,
    badge: "",
    image: "images/data-cable.svg",
    description: "MFi-certified Lightning cable built to withstand 12,000+ bends for iPhone and iPad.",
    specs: { Connector: "USB-A to Lightning", Length: "1.5 Meter", Certification: "Apple MFi", Durability: "12,000+ bends", Warranty: "18 Months" },
    added: "2026-10-01"
  },

  // ---------- Mobile Covers ----------
  {
    id: "ac-011",
    name: "Samsung Galaxy A15 Shockproof Silicon Cover",
    brand: "Hridoy Select",
    category: "mobile-accessories",
    subcategory: "mobile-covers",
    price: 320,
    oldPrice: 450,
    rating: 4.4,
    reviews: 67,
    stock: 55,
    badge: "",
    image: "images/mobile-cover.svg",
    description: "Soft matte TPU cover with raised camera and screen lips, anti-slip grip and precise button cutouts.",
    specs: { Material: "Soft TPU Silicone", Fit: "Galaxy A15 5G", Feature: "Shockproof, Matte", Color: "Midnight Black", Warranty: "7 Days Replacement" },
    added: "2026-11-15"
  },
  {
    id: "ac-012",
    name: "Redmi Note 13 Premium Back Case",
    brand: "Hridoy Select",
    category: "mobile-accessories",
    subcategory: "mobile-covers",
    price: 380,
    oldPrice: 500,
    rating: 4.5,
    reviews: 52,
    stock: 42,
    badge: "New",
    image: "images/mobile-cover.svg",
    description: "Slim hard polycarbonate case with a stylish textured finish and full camera protection.",
    specs: { Material: "Hard PC", Fit: "Redmi Note 13", Feature: "Scratch Resistant", Color: "Navy Blue", Warranty: "7 Days Replacement" },
    added: "2026-12-15"
  },

  // ---------- Screen Protectors ----------
  {
    id: "ac-013",
    name: "9D Tempered Glass Screen Protector (Universal)",
    brand: "Hridoy Select",
    category: "mobile-accessories",
    subcategory: "screen-protectors",
    price: 250,
    oldPrice: 350,
    rating: 4.3,
    reviews: 142,
    stock: 80,
    badge: "Offer",
    image: "images/screen-protector.svg",
    description: "9H hardness tempered glass with full-edge coverage, oleophobic coating and bubble-free installation kit.",
    specs: { Hardness: "9H", Thickness: "0.33mm", Coverage: "Full Glue 9D", Includes: "Wipe & Dust Stickers", Warranty: "7 Days Replacement" },
    added: "2026-11-28"
  },

  // ---------- Electric Wires and Cables ----------
  {
    id: "ew-001",
    name: "BRB 2.5 sqmm Copper House Wire (30m Roll)",
    brand: "BRB",
    category: "electrical-wiring",
    subcategory: "electric-wires-cables",
    price: 1650,
    oldPrice: 1890,
    rating: 4.8,
    reviews: 74,
    stock: 25,
    badge: "Featured",
    image: "images/electric-wire.svg",
    description: "BIS/BSTI standard flame-retardant PVC insulated multi-strand pure copper wire for safe home wiring.",
    specs: { Size: "2.5 sqmm", Length: "30 Meters", Conductor: "Pure Copper", Insulation: "FR PVC, 1100V", Warranty: "BSTI Certified" },
    added: "2026-10-19"
  },
  {
    id: "ew-002",
    name: "Partex 4 sqmm Copper Wire (30m Roll)",
    brand: "Partex",
    category: "electrical-wiring",
    subcategory: "electric-wires-cables",
    price: 2650,
    oldPrice: 2950,
    rating: 4.7,
    reviews: 49,
    stock: 17,
    badge: "",
    image: "images/electric-wire.svg",
    description: "Heavy-duty 4 sqmm copper cable suitable for AC, geyser and main distribution lines.",
    specs: { Size: "4 sqmm", Length: "30 Meters", Conductor: "Pure Copper", Insulation: "FR PVC, 1100V", Warranty: "BSTI Certified" },
    added: "2026-09-25"
  },
  {
    id: "ew-003",
    name: "3-Core Flexible Rubber Cable (10m)",
    brand: "Hridoy Select",
    category: "electrical-wiring",
    subcategory: "electric-wires-cables",
    price: 1180,
    oldPrice: 1400,
    rating: 4.5,
    reviews: 38,
    stock: 20,
    badge: "",
    image: "images/electric-wire.svg",
    description: "Durable 3-core flexible cable for appliances, extension boards and temporary power connections.",
    specs: { Core: "3 Core", Length: "10 Meters", Jacket: "Flexible PVC", Rating: "6A / 1100V", Warranty: "6 Months" },
    added: "2026-11-05"
  },

  // ---------- Switches and Sockets ----------
  {
    id: "ew-004",
    name: "Schneider Zencelo 6A Switch (Pack of 10)",
    brand: "Schneider",
    category: "electrical-wiring",
    subcategory: "switches-sockets",
    price: 1380,
    oldPrice: 1600,
    rating: 4.9,
    reviews: 63,
    stock: 30,
    badge: "Popular",
    image: "images/switch-socket.svg",
    description: "Slim modular 6A switches with silver contacts and 100,000-click mechanical life for modern interiors.",
    specs: { Rating: "6A / 240V", Pack: "10 Pieces", Finish: "Matte White", Life: "100,000 Operations", Warranty: "2 Years" },
    added: "2026-10-08"
  },
  {
    id: "ew-005",
    name: "Schneider 16A Universal Socket with Switch",
    brand: "Schneider",
    category: "electrical-wiring",
    subcategory: "switches-sockets",
    price: 540,
    oldPrice: 650,
    rating: 4.8,
    reviews: 91,
    stock: 48,
    badge: "",
    image: "images/switch-socket.svg",
    description: "Universal 3-pin heavy-duty socket with individual switch and child-safe shutter for AC and appliances.",
    specs: { Rating: "16A / 240V", Type: "Universal 3-Pin", Safety: "Shuttered", Finish: "White", Warranty: "2 Years" },
    added: "2026-09-03"
  },
  {
    id: "ew-006",
    name: "OPAL Bell Push Switch with Indicator",
    brand: "OPAL",
    category: "electrical-wiring",
    subcategory: "switches-sockets",
    price: 210,
    oldPrice: 260,
    rating: 4.4,
    reviews: 44,
    stock: 65,
    badge: "",
    image: "images/switch-socket.svg",
    description: "Modular bell push switch with a soft glow indicator, ideal for home and office entrances.",
    specs: { Rating: "6A / 240V", Type: "Bell Push", Feature: "LED Indicator", Finish: "White", Warranty: "1 Year" },
    added: "2026-08-29"
  },

  // ---------- LED Lights ----------
  {
    id: "ew-007",
    name: "Philips 15W LED Bulb (Cool Daylight, Pack of 4)",
    brand: "Philips",
    category: "electrical-wiring",
    subcategory: "led-lights",
    price: 920,
    oldPrice: 1150,
    rating: 4.8,
    reviews: 156,
    stock: 50,
    badge: "Offer",
    image: "images/led-light.svg",
    description: "Energy-saving 15W LED bulbs delivering bright 6500K daylight with up to 25,000 hours of life.",
    specs: { Power: "15W", Brightness: "1500 Lumens", Color: "6500K Daylight", Pack: "4 Bulbs", Warranty: "2 Years" },
    added: "2026-11-11"
  },
  {
    id: "ew-008",
    name: "OPAL 18W LED Panel Light (Square)",
    brand: "OPAL",
    category: "electrical-wiring",
    subcategory: "led-lights",
    price: 690,
    oldPrice: 850,
    rating: 4.6,
    reviews: 68,
    stock: 34,
    badge: "New",
    image: "images/led-light.svg",
    description: "Slim recessed square LED panel with even, flicker-free illumination for ceilings, offices and shops.",
    specs: { Power: "18W", Size: "225 x 225mm", Color: "6500K / 3000K", Mount: "Recessed", Warranty: "1 Year" },
    added: "2026-12-08"
  },
  {
    id: "ew-009",
    name: "MR16 5W LED Spot Light (Pack of 3)",
    brand: "Hridoy Select",
    category: "electrical-wiring",
    subcategory: "led-lights",
    price: 780,
    oldPrice: 990,
    rating: 4.3,
    reviews: 31,
    stock: 27,
    badge: "",
    image: "images/led-light.svg",
    description: "Focused LED spot lamps for display shelves, ceilings and accent lighting.",
    specs: { Power: "5W", Base: "MR16 / GU5.3", Beam: "30°", Pack: "3 Pieces", Warranty: "1 Year" },
    added: "2026-10-22"
  },

  // ---------- Circuit Breakers ----------
  {
    id: "ew-010",
    name: "Schneider Easy9 32A Double Pole MCB",
    brand: "Schneider",
    category: "electrical-wiring",
    subcategory: "circuit-breakers",
    price: 890,
    oldPrice: 1050,
    rating: 4.9,
    reviews: 82,
    stock: 36,
    badge: "Featured",
    image: "images/circuit-breaker.svg",
    description: "32A C-curve double pole miniature circuit breaker with reliable overload and short-circuit protection.",
    specs: { Rating: "32A", Poles: "Double Pole (DP)", Curve: "C Curve", "Breaking Capacity": "6kA", Warranty: "2 Years" },
    added: "2026-10-30"
  },
  {
    id: "ew-011",
    name: "Chint 63A Double Pole MCB",
    brand: "Chint",
    category: "electrical-wiring",
    subcategory: "circuit-breakers",
    price: 1150,
    oldPrice: 1350,
    rating: 4.7,
    reviews: 55,
    stock: 21,
    badge: "",
    image: "images/circuit-breaker.svg",
    description: "Main isolator 63A DP MCB built for residential and small commercial distribution boards.",
    specs: { Rating: "63A", Poles: "Double Pole (DP)", Curve: "C Curve", "Breaking Capacity": "6kA", Warranty: "1 Year" },
    added: "2026-09-09"
  },
  {
    id: "ew-012",
    name: "Schneider 40A RCCB / Earth Leakage Breaker",
    brand: "Schneider",
    category: "electrical-wiring",
    subcategory: "circuit-breakers",
    price: 2450,
    oldPrice: 2800,
    rating: 4.8,
    reviews: 37,
    stock: 12,
    badge: "New",
    image: "images/circuit-breaker.svg",
    description: "30mA sensitivity residual current circuit breaker for protection against electric shock and leakage.",
    specs: { Rating: "40A", Poles: "Double Pole", Sensitivity: "30mA", Type: "AC / A", Warranty: "2 Years" },
    added: "2026-12-14"
  },

  // ---------- Electrical Accessories ----------
  {
    id: "ew-013",
    name: "Hellermann Tyton 3-Way Electrical Junction Box",
    brand: "Hellermann Tyton",
    category: "electrical-wiring",
    subcategory: "electrical-accessories",
    price: 140,
    oldPrice: 180,
    rating: 4.5,
    reviews: 59,
    stock: 85,
    badge: "",
    image: "images/electrical-accessories.svg",
    description: "Fire-retardant PVC junction box with screw terminals for clean, safe wire joints.",
    specs: { Type: "3-Way Junction", Material: "FR PVC", Voltage: "1100V", Mount: "Surface / Concealed", Warranty: "6 Months" },
    added: "2026-11-01"
  },
  {
    id: "ew-014",
    name: "Heavy Duty 5m Extension Board (4 Sockets)",
    brand: "OPAL",
    category: "electrical-wiring",
    subcategory: "electrical-accessories",
    price: 790,
    oldPrice: 980,
    rating: 4.6,
    reviews: 96,
    stock: 28,
    badge: "Popular",
    image: "images/electrical-accessories.svg",
    description: "4 universal sockets with individual switches, master indicator and 5m copper cable for home and workshop use.",
    specs: { Sockets: "4 Universal", Cable: "5m Copper", Rating: "10A / 240V", Safety: "Fuse Protected", Warranty: "1 Year" },
    added: "2026-10-12"
  },
  {
    id: "ew-015",
    name: "PVC Insulation Tape (Pack of 3)",
    brand: "Partex",
    category: "electrical-wiring",
    subcategory: "electrical-accessories",
    price: 150,
    oldPrice: 195,
    rating: 4.4,
    reviews: 73,
    stock: 100,
    badge: "",
    image: "images/electrical-accessories.svg",
    description: "High-adhesion flame-retardant electrical insulation tape for safe wire wrapping and repairs.",
    specs: { Width: "18mm", Length: "10m each", Pack: "3 Rolls", Color: "Black / Red", Voltage: "600V" },
    added: "2026-08-17"
  },

  // ---------- Other Home Wiring Materials ----------
  {
    id: "ew-016",
    name: "PVC Conduit Pipe 1 inch (3m, Pack of 5)",
    brand: "Hridoy Select",
    category: "electrical-wiring",
    subcategory: "home-wiring-materials",
    price: 480,
    oldPrice: 600,
    rating: 4.3,
    reviews: 42,
    stock: 45,
    badge: "",
    image: "images/wiring-materials.svg",
    description: "Heavy-duty Impact-resistant PVC conduit pipe to neatly conceal and protect home wiring.",
    specs: { Size: "1 Inch", Length: "3m per pipe", Pack: "5 Pipes", Material: "Heavy PVC", Color: "White / Grey" },
    added: "2026-11-19"
  },
  {
    id: "ew-017",
    name: "Modular Switch Box & Gang Plate Combo (4 Gang)",
    brand: "OPAL",
    category: "electrical-wiring",
    subcategory: "home-wiring-materials",
    price: 360,
    oldPrice: 450,
    rating: 4.5,
    reviews: 51,
    stock: 40,
    badge: "New",
    image: "images/wiring-materials.svg",
    description: "Concealed 4-gang metal back box with matching modular faceplate for a neat wall finish.",
    specs: { Gang: "4 Gang", Box: "Galvanized Steel", Plate: "Modular ABS", Mount: "Concealed", Warranty: "1 Year" },
    added: "2026-12-16"
  },
  {
    id: "ew-018",
    name: "Copper Wire Connector / Wago Style Clamp (Pack of 20)",
    brand: "Hridoy Select",
    category: "electrical-wiring",
    subcategory: "home-wiring-materials",
    price: 290,
    oldPrice: 380,
    rating: 4.6,
    reviews: 34,
    stock: 70,
    badge: "",
    image: "images/wiring-materials.svg",
    description: "Tool-free lever wire connectors for quick, secure and reusable electrical joints.",
    specs: { Pack: "20 Pieces", Type: "3-Way Lever", "Wire Range": "0.2–4 sqmm", Rating: "32A / 400V", Material: "FR Nylon" },
    added: "2026-12-01"
  }
];

/** Helper: find a category by its id. */
function getCategory(categoryId) {
  return CATEGORIES.find((cat) => cat.id === categoryId) || null;
}

/** Helper: find a subcategory by its id. */
function getSubcategory(categoryId, subcategoryId) {
  const category = getCategory(categoryId);
  if (!category) return null;
  return category.subcategories.find((sub) => sub.id === subcategoryId) || null;
}

/** Helper: find a product by its id. */
function getProductById(id) {
  return PRODUCTS.find((product) => product.id === id) || null;
}

/** Helper: return products filtered by a badge (Featured, New, Popular, Offer). */
function getProductsByBadge(badge) {
  return PRODUCTS.filter((product) => product.badge === badge);
}

/** Helper: return all subcategories flattened with their parent category. */
function getAllSubcategories() {
  return CATEGORIES.flatMap((category) =>
    category.subcategories.map((sub) => ({
      ...sub,
      categoryId: category.id,
      categoryName: category.name
    }))
  );
}
