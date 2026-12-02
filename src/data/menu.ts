export type MenuTabId = "coffee" | "cold" | "juice" | "bakery" | "desserts" | "more";

export interface MenuVariant {
  labelEn: string;
  labelAr: string;
  price: number;
}

export interface MenuOption {
  en: string;
  ar: string;
}

export interface MenuItem {
  id: string;
  tab: MenuTabId;
  groupEn: string;
  groupAr: string;
  nameEn: string;
  nameAr: string;
  variants: MenuVariant[];
  options?: MenuOption[];
  noteEn?: string;
  noteAr?: string;
}

export interface MenuTab {
  id: MenuTabId;
  labelEn: string;
  labelAr: string;
}

export const CAFE = {
  brand: "POINT ONE",
  tagline: "COFFEE, BAKERY & MORE",
  phoneDisplay: "011 010 24 002",
  phoneRaw: "01101024002",
  whatsapp: "201101024002",
  addressEn: "Samannoud, next to Mahkamet Samannoud",
  addressAr: "سمنود — بجوار محكمة سمنود",
  hoursEn: "Daily · 8:00 AM – 1:00 AM",
  hoursAr: "يومياً · 8:00 صباحاً – 1:00 صباحاً",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Mahkamet+Samannoud+Gharbia+Egypt",
};

export const MENU_TABS: MenuTab[] = [
  { id: "coffee", labelEn: "Coffee", labelAr: "القهوة" },
  { id: "cold", labelEn: "Frappe & Shakes", labelAr: "فرابيه وشيكس" },
  { id: "juice", labelEn: "Juice & Smoothies", labelAr: "عصائر ومكسات" },
  { id: "bakery", labelEn: "Bakery", labelAr: "مخبوزات" },
  { id: "desserts", labelEn: "Desserts", labelAr: "حلويات" },
  { id: "more", labelEn: "Tea & More", labelAr: "شاي وإضافات" },
];

const s = (price: number): MenuVariant[] => [{ labelEn: "Regular", labelAr: "عادي", price }];
const sd = (single: number, double: number): MenuVariant[] => [
  { labelEn: "Single", labelAr: "سينجل", price: single },
  { labelEn: "Double", labelAr: "دبل", price: double },
];
const hi = (hot: number, iced: number): MenuVariant[] => [
  { labelEn: "Hot", labelAr: "ساخن", price: hot },
  { labelEn: "Iced", labelAr: "مثلج", price: iced },
];
const p1020 = (p10: number, p20: number): MenuVariant[] => [
  { labelEn: "10 pcs", labelAr: "10 قطع", price: p10 },
  { labelEn: "20 pcs", labelAr: "20 قطعة", price: p20 },
];

export const MENU_ITEMS: MenuItem[] = [
  // ==================== COFFEE ====================
  { id: "espresso", tab: "coffee", groupEn: "Espresso", groupAr: "إسبريسو", nameEn: "Espresso", nameAr: "اسبرسو", variants: sd(40, 50) },
  { id: "macchiato", tab: "coffee", groupEn: "Espresso", groupAr: "إسبريسو", nameEn: "Macchiato", nameAr: "ميكاتو", variants: sd(45, 55) },
  { id: "affogato", tab: "coffee", groupEn: "Espresso", groupAr: "إسبريسو", nameEn: "Affogato", nameAr: "أفوجاتو", variants: [{ labelEn: "Iced", labelAr: "مثلج", price: 60 }] },
  { id: "tiramisu-affogato", tab: "coffee", groupEn: "Espresso", groupAr: "إسبريسو", nameEn: "Tiramisu Affogato", nameAr: "أفوجاتو تيراميسو", variants: [{ labelEn: "Iced", labelAr: "مثلج", price: 95 }] },
  { id: "americano", tab: "coffee", groupEn: "Espresso", groupAr: "إسبريسو", nameEn: "Americano", nameAr: "أمريكانو", variants: s(65) },

  { id: "turkish-plain", tab: "coffee", groupEn: "Turkish Coffee", groupAr: "قهوة تركي", nameEn: "Turkish Coffee Plain", nameAr: "قهوة تركي سادة", variants: sd(35, 45) },
  { id: "turkish-hail", tab: "coffee", groupEn: "Turkish Coffee", groupAr: "قهوة تركي", nameEn: "Turkish Coffee Hail", nameAr: "قهوة تركي محوج", variants: sd(40, 50) },
  { id: "french-coffee", tab: "coffee", groupEn: "Turkish Coffee", groupAr: "قهوة تركي", nameEn: "French Coffee", nameAr: "قهوة فرنساوي", variants: sd(55, 65) },
  { id: "hazelnut-coffee", tab: "coffee", groupEn: "Turkish Coffee", groupAr: "قهوة تركي", nameEn: "Hazelnut Coffee", nameAr: "قهوة بندق", variants: sd(60, 70) },
  { id: "nescafe", tab: "coffee", groupEn: "Turkish Coffee", groupAr: "قهوة تركي", nameEn: "Nescafe", nameAr: "نسكافيه", variants: s(70) },

  { id: "cappuccino", tab: "coffee", groupEn: "Hot & Iced Coffee", groupAr: "قهوة ساخنة ومثلجة", nameEn: "Cappuccino", nameAr: "كابتشينو", variants: hi(90, 95) },
  { id: "latte", tab: "coffee", groupEn: "Hot & Iced Coffee", groupAr: "قهوة ساخنة ومثلجة", nameEn: "Latte", nameAr: "لاتيه", variants: hi(85, 90) },
  { id: "lotus-latte", tab: "coffee", groupEn: "Hot & Iced Coffee", groupAr: "قهوة ساخنة ومثلجة", nameEn: "Lotus Latte", nameAr: "لوتس لاتيه", variants: hi(95, 100) },
  { id: "pistachio-latte", tab: "coffee", groupEn: "Hot & Iced Coffee", groupAr: "قهوة ساخنة ومثلجة", nameEn: "Pistachio Latte", nameAr: "لاتيه فسدق", variants: hi(105, 115) },
  { id: "caramel-latte", tab: "coffee", groupEn: "Hot & Iced Coffee", groupAr: "قهوة ساخنة ومثلجة", nameEn: "Caramel Latte", nameAr: "كراميل لاتيه", variants: hi(95, 100) },
  { id: "nutella-mocha", tab: "coffee", groupEn: "Hot & Iced Coffee", groupAr: "قهوة ساخنة ومثلجة", nameEn: "Nutella Mocha", nameAr: "موكا نوتيلا", variants: hi(95, 100) },
  {
    id: "mocha",
    tab: "coffee",
    groupEn: "Hot & Iced Coffee",
    groupAr: "قهوة ساخنة ومثلجة",
    nameEn: "Mocha",
    nameAr: "موكا",
    variants: hi(90, 95),
    options: [
      { en: "Dark", ar: "دارك" },
      { en: "White", ar: "وايت" },
    ],
  },
  { id: "cortado", tab: "coffee", groupEn: "Hot & Iced Coffee", groupAr: "قهوة ساخنة ومثلجة", nameEn: "Cortado", nameAr: "كورتادو", variants: hi(90, 95) },
  { id: "flat-white", tab: "coffee", groupEn: "Hot & Iced Coffee", groupAr: "قهوة ساخنة ومثلجة", nameEn: "Flat White", nameAr: "فلات وايت", variants: hi(95, 100) },
  { id: "caramel-macchiato", tab: "coffee", groupEn: "Hot & Iced Coffee", groupAr: "قهوة ساخنة ومثلجة", nameEn: "Caramel Macchiato", nameAr: "كراميل مكياتو", variants: hi(95, 100) },
  { id: "spanish-latte", tab: "coffee", groupEn: "Hot & Iced Coffee", groupAr: "قهوة ساخنة ومثلجة", nameEn: "Spanish Latte", nameAr: "لاتيه اسباني", variants: hi(115, 120) },

  {
    id: "hot-chocolate",
    tab: "coffee",
    groupEn: "Chocolate",
    groupAr: "شوكولاتة",
    nameEn: "Hot Chocolate",
    nameAr: "هوت شوكليت",
    variants: [{ labelEn: "Hot", labelAr: "ساخن", price: 95 }],
    options: [
      { en: "Dark", ar: "دارك" },
      { en: "White", ar: "وايت" },
    ],
  },
  { id: "nutella-hot-chocolate", tab: "coffee", groupEn: "Chocolate", groupAr: "شوكولاتة", nameEn: "Nutella Hot Chocolate", nameAr: "نوتيلا هوت شوكليت", variants: [{ labelEn: "Hot", labelAr: "ساخن", price: 95 }] },
  {
    id: "iced-chocolate",
    tab: "coffee",
    groupEn: "Chocolate",
    groupAr: "شوكولاتة",
    nameEn: "Iced Chocolate",
    nameAr: "ايس شوكليت",
    variants: [{ labelEn: "Iced", labelAr: "مثلج", price: 95 }],
    options: [
      { en: "Dark", ar: "دارك" },
      { en: "White", ar: "وايت" },
    ],
  },
  { id: "iced-nutella-chocolate", tab: "coffee", groupEn: "Chocolate", groupAr: "شوكولاتة", nameEn: "Iced Nutella Chocolate", nameAr: "ايس نوتيلا شوكليت", variants: [{ labelEn: "Iced", labelAr: "مثلج", price: 95 }] },

  // ==================== FRAPPE & MILKSHAKES ====================
  { id: "frappe-mocha", tab: "cold", groupEn: "Frappe", groupAr: "فرابيه", nameEn: "Mocha Frappe", nameAr: "موكا فرابيه", variants: s(105) },
  { id: "frappe-vanilla", tab: "cold", groupEn: "Frappe", groupAr: "فرابيه", nameEn: "Vanilla Frappe", nameAr: "فانيليا فرابيه", variants: s(95) },
  { id: "frappe-caramel", tab: "cold", groupEn: "Frappe", groupAr: "فرابيه", nameEn: "Caramel Frappe", nameAr: "كراميل فرابيه", variants: s(95) },
  { id: "frappuccino", tab: "cold", groupEn: "Frappe", groupAr: "فرابيه", nameEn: "Frappuccino", nameAr: "فرابتشينو", variants: s(105) },
  { id: "frappe-cookies", tab: "cold", groupEn: "Frappe", groupAr: "فرابيه", nameEn: "Cookies Frappé", nameAr: "فرابيه كوكيز", variants: s(125) },
  { id: "frappe-pistachio", tab: "cold", groupEn: "Frappe", groupAr: "فرابيه", nameEn: "Pistachio Frappé", nameAr: "فرابيه فسدق", variants: s(125) },

  { id: "shake-vanilla", tab: "cold", groupEn: "Milkshake", groupAr: "ميلك شيك", nameEn: "Vanilla Milkshake", nameAr: "ميلك شيك فانيليا", variants: s(90) },
  { id: "shake-caramel", tab: "cold", groupEn: "Milkshake", groupAr: "ميلك شيك", nameEn: "Caramel Milkshake", nameAr: "ميلك شيك كراميل", variants: s(90) },
  { id: "shake-chocolate", tab: "cold", groupEn: "Milkshake", groupAr: "ميلك شيك", nameEn: "Chocolate Milkshake", nameAr: "ميلك شيك شيكولاتة", variants: s(90) },
  { id: "shake-strawberry", tab: "cold", groupEn: "Milkshake", groupAr: "ميلك شيك", nameEn: "Strawberry Milkshake", nameAr: "ميلك شيك فراولة", variants: s(90) },
  { id: "shake-blueberry", tab: "cold", groupEn: "Milkshake", groupAr: "ميلك شيك", nameEn: "Blueberry Milkshake", nameAr: "ميلك شيك توت", variants: s(90) },
  { id: "shake-mixberry", tab: "cold", groupEn: "Milkshake", groupAr: "ميلك شيك", nameEn: "Mixberry Milkshake", nameAr: "ميلك شيك ميكس بيري", variants: s(90) },
  { id: "shake-oreo", tab: "cold", groupEn: "Milkshake", groupAr: "ميلك شيك", nameEn: "Oreo Milkshake", nameAr: "ميلك شيك أوريو", variants: s(100) },
  { id: "shake-lotus", tab: "cold", groupEn: "Milkshake", groupAr: "ميلك شيك", nameEn: "Lotus Milkshake", nameAr: "ميلك شيك لوتس", variants: s(100) },
  { id: "shake-kinder", tab: "cold", groupEn: "Milkshake", groupAr: "ميلك شيك", nameEn: "Kinder Milkshake", nameAr: "ميلك شيك كيندر", variants: s(100) },
  { id: "shake-pistachio", tab: "cold", groupEn: "Milkshake", groupAr: "ميلك شيك", nameEn: "Pistachio Milkshake", nameAr: "ميلك شيك بيستاشيو", variants: s(120) },
  { id: "shake-cookies", tab: "cold", groupEn: "Milkshake", groupAr: "ميلك شيك", nameEn: "Cookies Milkshake", nameAr: "ميلك شيك كوكيز", variants: s(100) },
  { id: "shake-brownies", tab: "cold", groupEn: "Milkshake", groupAr: "ميلك شيك", nameEn: "Brownies Milkshake", nameAr: "ميلك شيك براونيز", variants: s(100) },
  { id: "shake-espresso", tab: "cold", groupEn: "Milkshake", groupAr: "ميلك شيك", nameEn: "Espresso Milkshake", nameAr: "ميلك شيك اسبريسو", variants: s(100) },

  // ==================== JUICE, MIXES & SMOOTHIES ====================
  { id: "juice-mango", tab: "juice", groupEn: "Fresh Juice", groupAr: "عصائر طازجة", nameEn: "Mango", nameAr: "مانجو", variants: s(85) },
  { id: "juice-strawberry", tab: "juice", groupEn: "Fresh Juice", groupAr: "عصائر طازجة", nameEn: "Strawberry", nameAr: "فراولة", variants: s(85) },
  { id: "juice-guava", tab: "juice", groupEn: "Fresh Juice", groupAr: "عصائر طازجة", nameEn: "Guava", nameAr: "جوافة", variants: s(85) },
  { id: "juice-orange", tab: "juice", groupEn: "Fresh Juice", groupAr: "عصائر طازجة", nameEn: "Orange", nameAr: "برتقال", variants: s(85) },
  { id: "juice-lemon", tab: "juice", groupEn: "Fresh Juice", groupAr: "عصائر طازجة", nameEn: "Lemon", nameAr: "ليمون", variants: s(75) },
  { id: "juice-date", tab: "juice", groupEn: "Fresh Juice", groupAr: "عصائر طازجة", nameEn: "Date", nameAr: "بلح", variants: s(90) },
  { id: "juice-avocado", tab: "juice", groupEn: "Fresh Juice", groupAr: "عصائر طازجة", nameEn: "Avocado", nameAr: "أفوكادو", variants: s(120) },

  { id: "mix-florida", tab: "juice", groupEn: "Mixes", groupAr: "مكسات", nameEn: "Florida", nameAr: "فلوريدا", variants: s(90) },
  { id: "mix-pina-colada", tab: "juice", groupEn: "Mixes", groupAr: "مكسات", nameEn: "Piña Colada", nameAr: "بينا كولادا", variants: s(85) },
  { id: "mix-mojito", tab: "juice", groupEn: "Mixes", groupAr: "مكسات", nameEn: "Mojito", nameAr: "موهيتو", variants: s(85) },
  { id: "mix-blue-ocean", tab: "juice", groupEn: "Mixes", groupAr: "مكسات", nameEn: "Blue Ocean", nameAr: "بلو أوشن", variants: s(85) },
  { id: "mix-sunshine", tab: "juice", groupEn: "Mixes", groupAr: "مكسات", nameEn: "Sunshine", nameAr: "صن شاين", variants: s(85) },
  { id: "mix-sunrise", tab: "juice", groupEn: "Mixes", groupAr: "مكسات", nameEn: "Sunrise", nameAr: "صن رايز", variants: s(85) },
  { id: "mix-cherry-cola", tab: "juice", groupEn: "Mixes", groupAr: "مكسات", nameEn: "Cherry Cola", nameAr: "شيري كولا", variants: s(85) },
  { id: "mix-pomegranate-soda", tab: "juice", groupEn: "Mixes", groupAr: "مكسات", nameEn: "Pomegranate Soda", nameAr: "صودا رمان", variants: s(85) },
  { id: "mix-lemon-kiwi", tab: "juice", groupEn: "Mixes", groupAr: "مكسات", nameEn: "Lemon Kiwi Soda", nameAr: "كيوي ليمون صودا", variants: s(85) },
  { id: "mix-mango-peach", tab: "juice", groupEn: "Mixes", groupAr: "مكسات", nameEn: "Mango Peach", nameAr: "مانجو خوخ", variants: s(90) },
  { id: "mix-caramel-banana", tab: "juice", groupEn: "Mixes", groupAr: "مكسات", nameEn: "Caramel Banana", nameAr: "موز كراميل", variants: s(90) },
  { id: "mix-banana-strawberry", tab: "juice", groupEn: "Mixes", groupAr: "مكسات", nameEn: "Banana Strawberry", nameAr: "موز فراولة", variants: s(90) },

  { id: "smoothie-mango", tab: "juice", groupEn: "Smoothies", groupAr: "سموذي", nameEn: "Mango Smoothie", nameAr: "سموذي مانجو", variants: s(90) },
  { id: "smoothie-strawberry", tab: "juice", groupEn: "Smoothies", groupAr: "سموذي", nameEn: "Strawberry Smoothie", nameAr: "سموذي فراولة", variants: s(90) },
  { id: "smoothie-peach", tab: "juice", groupEn: "Smoothies", groupAr: "سموذي", nameEn: "Peach Smoothie", nameAr: "سموذي خوخ", variants: s(90) },
  { id: "smoothie-lemon-mint", tab: "juice", groupEn: "Smoothies", groupAr: "سموذي", nameEn: "Lemon Mint Smoothie", nameAr: "سموذي ليمون نعناع", variants: s(90) },
  { id: "smoothie-blueberry", tab: "juice", groupEn: "Smoothies", groupAr: "سموذي", nameEn: "Blueberry Smoothie", nameAr: "سموذي بلوبيري", variants: s(90) },
  { id: "smoothie-mixberry", tab: "juice", groupEn: "Smoothies", groupAr: "سموذي", nameEn: "Mix Berry Smoothie", nameAr: "سموذي مكس بيري", variants: s(90) },
  { id: "smoothie-watermelon", tab: "juice", groupEn: "Smoothies", groupAr: "سموذي", nameEn: "Watermelon Smoothie", nameAr: "سموذي بطيخ", variants: s(90) },
  { id: "smoothie-kiwi", tab: "juice", groupEn: "Smoothies", groupAr: "سموذي", nameEn: "Kiwi Smoothie", nameAr: "سموذي كيوي", variants: s(90) },
  { id: "smoothie-pineapple", tab: "juice", groupEn: "Smoothies", groupAr: "سموذي", nameEn: "Pineapple Smoothie", nameAr: "سموذي أناناس", variants: s(90) },

  // ==================== BAKERY ====================
  { id: "croissant-plain", tab: "bakery", groupEn: "Croissants", groupAr: "كرواسون طازج", nameEn: "Croissant Plain", nameAr: "كرواسون سادة", variants: s(70) },
  { id: "croissant-mix-cheese", tab: "bakery", groupEn: "Croissants", groupAr: "كرواسون طازج", nameEn: "Croissant Mix Cheese", nameAr: "كرواسون ميكس جبن", variants: s(120) },
  { id: "croissant-turkey", tab: "bakery", groupEn: "Croissants", groupAr: "كرواسون طازج", nameEn: "Croissant Turkey", nameAr: "كرواسون تركي", variants: s(120) },
  { id: "croissant-beef-bacon", tab: "bakery", groupEn: "Croissants", groupAr: "كرواسون طازج", nameEn: "Croissant Beef Bacon", nameAr: "كرواسون بيف بيكون", variants: s(120) },
  { id: "croissant-smoked-mix", tab: "bakery", groupEn: "Croissants", groupAr: "كرواسون طازج", nameEn: "Croissant Smoked Mix", nameAr: "كرواسون مكس سموكد", variants: s(130) },
  { id: "croissant-mix-special", tab: "bakery", groupEn: "Croissants", groupAr: "كرواسون طازج", nameEn: "Croissant Mix Special", nameAr: "كرواسون مكس سبيشيال", variants: s(160) },
  {
    id: "croissant-sweet",
    tab: "bakery",
    groupEn: "Sweet Croissants",
    groupAr: "كرواسون حلو",
    nameEn: "Sweet Croissant",
    nameAr: "كرواسون حلو",
    variants: s(95),
    options: [
      { en: "Nutella", ar: "نوتيلا" },
      { en: "Kinder", ar: "كيندر" },
      { en: "Lotus", ar: "لوتس" },
      { en: "Oreo", ar: "أوريو" },
    ],
  },
  { id: "croissant-pistachio", tab: "bakery", groupEn: "Sweet Croissants", groupAr: "كرواسون حلو", nameEn: "Pistachio Croissant", nameAr: "كرواسون فسدق", variants: s(110) },

  // ==================== DESSERTS ====================
  {
    id: "mini-cake-classic",
    tab: "desserts",
    groupEn: "Delights",
    groupAr: "حلويات",
    nameEn: "Mini Cake (Classic)",
    nameAr: "ميني كيك",
    variants: s(105),
    options: [
      { en: "Chocolate", ar: "شوكليت" },
      { en: "Nutella", ar: "نوتيلا" },
      { en: "Flutes", ar: "فلوتس" },
      { en: "Rocher", ar: "روشيه" },
    ],
  },
  {
    id: "mini-cake-signature",
    tab: "desserts",
    groupEn: "Delights",
    groupAr: "حلويات",
    nameEn: "Mini Cake (Signature)",
    nameAr: "ميني كيك سبيشيال",
    variants: s(105),
    options: [
      { en: "Red Velvet", ar: "ريد فيلفت" },
      { en: "Kinder", ar: "كيندر" },
      { en: "Carrot", ar: "كاروت" },
      { en: "Berry", ar: "بيري" },
    ],
  },
  {
    id: "cheesecake",
    tab: "desserts",
    groupEn: "Delights",
    groupAr: "حلويات",
    nameEn: "Cheesecake",
    nameAr: "تشيز كيك",
    variants: s(100),
    options: [
      { en: "Strawberry", ar: "فراولة" },
      { en: "Blueberry", ar: "بلوبيري" },
      { en: "Oreo", ar: "أوريو" },
      { en: "Lotus", ar: "لوتس" },
      { en: "Caramel", ar: "كراميل" },
    ],
  },
  { id: "cheesecake-pistachio", tab: "desserts", groupEn: "Delights", groupAr: "حلويات", nameEn: "Cheesecake Pistachio", nameAr: "تشيز كيك فسدق", variants: s(120) },
  { id: "chocolate-fudge", tab: "desserts", groupEn: "Delights", groupAr: "حلويات", nameEn: "Chocolate Fudge", nameAr: "شوكليت فدج كيك", variants: s(100) },
  { id: "american-cake", tab: "desserts", groupEn: "Delights", groupAr: "حلويات", nameEn: "American Cake", nameAr: "أمريكان كيك", variants: s(100) },
  { id: "cookie-pie", tab: "desserts", groupEn: "Delights", groupAr: "حلويات", nameEn: "Cookie Pie", nameAr: "كوكي باي", variants: s(105) },
  { id: "san-sebastian", tab: "desserts", groupEn: "Delights", groupAr: "حلويات", nameEn: "San Sebastian", nameAr: "سان سباستيان", variants: s(105) },
  { id: "tiramisu", tab: "desserts", groupEn: "Delights", groupAr: "حلويات", nameEn: "Tiramisu", nameAr: "تراميسو", variants: s(105) },
  { id: "tiramisu-premium", tab: "desserts", groupEn: "Delights", groupAr: "حلويات", nameEn: "Tiramisu Premium", nameAr: "تراميسو بريميم", variants: s(120) },
  { id: "molten-dark", tab: "desserts", groupEn: "Delights", groupAr: "حلويات", nameEn: "Molten Dark", nameAr: "مولتن دارك", variants: s(105) },
  { id: "molten-nutella", tab: "desserts", groupEn: "Delights", groupAr: "حلويات", nameEn: "Molten Nutella", nameAr: "مولتن نوتيلا", variants: s(125) },
  { id: "dubai-cake", tab: "desserts", groupEn: "Delights", groupAr: "حلويات", nameEn: "Dubai Cake", nameAr: "دبي كيك", variants: s(125) },
  { id: "crunchy-cake", tab: "desserts", groupEn: "Delights", groupAr: "حلويات", nameEn: "Crunchy Cake", nameAr: "كرانشي كيك", variants: s(120) },
  { id: "cinnabon", tab: "desserts", groupEn: "Delights", groupAr: "حلويات", nameEn: "Cinnabon", nameAr: "سينابون", variants: s(100) },
  { id: "brownies-nutella", tab: "desserts", groupEn: "Delights", groupAr: "حلويات", nameEn: "Brownies Nutella", nameAr: "براوني نوتيلا", variants: s(105) },
  { id: "profiterole", tab: "desserts", groupEn: "Delights", groupAr: "حلويات", nameEn: "Profiterole", nameAr: "بروفيترول", variants: s(95) },
  {
    id: "donut",
    tab: "desserts",
    groupEn: "Delights",
    groupAr: "حلويات",
    nameEn: "Donut",
    nameAr: "دوناتس",
    variants: s(80),
    options: [
      { en: "Nutella", ar: "نوتيلا" },
      { en: "Kinder", ar: "كيندر" },
      { en: "Lotus", ar: "لوتس" },
      { en: "Oreo", ar: "أوريو" },
    ],
  },
  { id: "donut-pistachio", tab: "desserts", groupEn: "Delights", groupAr: "حلويات", nameEn: "Donut Pistachio", nameAr: "دونات بستايشو", variants: s(90) },

  {
    id: "pancake-chocolate",
    tab: "desserts",
    groupEn: "Mini Pancake",
    groupAr: "ميني بان كيك",
    nameEn: "Chocolate Mini Pancake",
    nameAr: "ميني بان كيك شوكليت",
    variants: p1020(80, 120),
    options: [
      { en: "Dark", ar: "دارك" },
      { en: "White", ar: "وايت" },
      { en: "Caramel", ar: "كراميل" },
    ],
  },
  { id: "pancake-nutella", tab: "desserts", groupEn: "Mini Pancake", groupAr: "ميني بان كيك", nameEn: "Nutella Mini Pancake", nameAr: "ميني بان كيك نوتيلا", variants: p1020(90, 130) },
  { id: "pancake-kinder", tab: "desserts", groupEn: "Mini Pancake", groupAr: "ميني بان كيك", nameEn: "Kinder Mini Pancake", nameAr: "ميني بان كيك كيندر", variants: p1020(90, 130) },
  { id: "pancake-lotus", tab: "desserts", groupEn: "Mini Pancake", groupAr: "ميني بان كيك", nameEn: "Lotus Mini Pancake", nameAr: "ميني بان كيك لوتس", variants: p1020(90, 130) },
  { id: "pancake-oreo", tab: "desserts", groupEn: "Mini Pancake", groupAr: "ميني بان كيك", nameEn: "Oreo Mini Pancake", nameAr: "ميني بان كيك أوريو", variants: p1020(90, 130) },
  { id: "pancake-pistachio", tab: "desserts", groupEn: "Mini Pancake", groupAr: "ميني بان كيك", nameEn: "Pistachio Mini Pancake", nameAr: "ميني بان كيك فسدق", variants: p1020(105, 175) },
  { id: "pancake-mix", tab: "desserts", groupEn: "Mini Pancake", groupAr: "ميني بان كيك", nameEn: "Mix Mini Pancake", nameAr: "ميني بان كيك ميكس", variants: p1020(100, 155) },

  {
    id: "waffle-chocolate",
    tab: "desserts",
    groupEn: "Waffle",
    groupAr: "وافل",
    nameEn: "Chocolate Waffle",
    nameAr: "وافل شوكليت",
    variants: s(120),
    options: [
      { en: "Dark", ar: "دارك" },
      { en: "White", ar: "وايت" },
      { en: "Caramel", ar: "كراميل" },
    ],
  },
  { id: "waffle-nutella", tab: "desserts", groupEn: "Waffle", groupAr: "وافل", nameEn: "Nutella Waffle", nameAr: "وافل نوتيلا", variants: s(130) },
  { id: "waffle-kinder", tab: "desserts", groupEn: "Waffle", groupAr: "وافل", nameEn: "Kinder Waffle", nameAr: "وافل كيندر", variants: s(130) },
  { id: "waffle-lotus", tab: "desserts", groupEn: "Waffle", groupAr: "وافل", nameEn: "Lotus Waffle", nameAr: "وافل لوتس", variants: s(130) },
  { id: "waffle-oreo", tab: "desserts", groupEn: "Waffle", groupAr: "وافل", nameEn: "Oreo Waffle", nameAr: "وافل أوريو", variants: s(130) },
  { id: "waffle-pistachio", tab: "desserts", groupEn: "Waffle", groupAr: "وافل", nameEn: "Pistachio Waffle", nameAr: "وافل فسدق", variants: s(175) },
  { id: "waffle-mix", tab: "desserts", groupEn: "Waffle", groupAr: "وافل", nameEn: "Mix Waffle", nameAr: "وافل ميكس", variants: s(155) },

  // ==================== TEA, SOFT DRINKS & ADD-ONS ====================
  { id: "tea", tab: "more", groupEn: "Uncoffee Drinks", groupAr: "مشروبات بدون قهوة", nameEn: "Tea", nameAr: "شاي عادي", variants: s(20) },
  { id: "flavor-tea", tab: "more", groupEn: "Uncoffee Drinks", groupAr: "مشروبات بدون قهوة", nameEn: "Flavor Tea", nameAr: "شاي فليفر", variants: s(30) },
  { id: "ice-tea", tab: "more", groupEn: "Uncoffee Drinks", groupAr: "مشروبات بدون قهوة", nameEn: "Ice Tea", nameAr: "شاي بارد", variants: s(80) },
  { id: "herbs", tab: "more", groupEn: "Uncoffee Drinks", groupAr: "مشروبات بدون قهوة", nameEn: "Herbs", nameAr: "أعشاب", variants: s(30) },
  { id: "mix-herbs", tab: "more", groupEn: "Uncoffee Drinks", groupAr: "مشروبات بدون قهوة", nameEn: "Mix Herbs", nameAr: "ميكس أعشاب", variants: s(40) },
  { id: "hot-cider", tab: "more", groupEn: "Uncoffee Drinks", groupAr: "مشروبات بدون قهوة", nameEn: "Hot Cider", nameAr: "هوت سيدر", variants: s(65) },
  { id: "hot-lotus", tab: "more", groupEn: "Uncoffee Drinks", groupAr: "مشروبات بدون قهوة", nameEn: "Hot Lotus", nameAr: "هوت لوتس", variants: s(80) },

  {
    id: "soda",
    tab: "more",
    groupEn: "Soft Drinks",
    groupAr: "مشروبات غازية",
    nameEn: "Soda",
    nameAr: "صودا",
    variants: s(50),
    options: [
      { en: "Pepsi", ar: "بيبسي" },
      { en: "Mirinda", ar: "ميرندا" },
      { en: "7Up", ar: "سفن" },
      { en: "Schweppes", ar: "شويبس" },
    ],
  },
  { id: "redbull", tab: "more", groupEn: "Soft Drinks", groupAr: "مشروبات غازية", nameEn: "Redbull", nameAr: "ريدبول", variants: s(95) },
  { id: "monster", tab: "more", groupEn: "Soft Drinks", groupAr: "مشروبات غازية", nameEn: "Monster", nameAr: "مونستر", variants: s(90) },
  { id: "water", tab: "more", groupEn: "Soft Drinks", groupAr: "مشروبات غازية", nameEn: "Water", nameAr: "مياه", variants: s(15) },

  { id: "addon-espresso", tab: "more", groupEn: "Add-ons", groupAr: "إضافات", nameEn: "Espresso Shot", nameAr: "شوت إسبريسو", variants: s(35) },
  { id: "addon-sauce", tab: "more", groupEn: "Add-ons", groupAr: "إضافات", nameEn: "Extra Sauce", nameAr: "صوص إضافي", variants: s(30) },
  { id: "addon-milk", tab: "more", groupEn: "Add-ons", groupAr: "إضافات", nameEn: "Extra Milk", nameAr: "حليب إضافي", variants: s(30) },
  { id: "addon-cream", tab: "more", groupEn: "Add-ons", groupAr: "إضافات", nameEn: "Whipped Cream", nameAr: "كريمة مخفوقة", variants: s(30) },
];
