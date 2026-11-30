export type MenuCategory =
  | 'Sadya Feasts'
  | 'Malabar Classics'
  | 'Pothichoru & Tiffins'
  | 'Payasam & Sides';

export type DietaryType = 'Pure Veg' | 'Non-Veg';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  dietary: DietaryType;
  price: number;
  unit: string;
  minQty: number;
  description: string;
  courses?: string[];
  image?: string;
  imageAlt?: string;
  vesselNote: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'Sadya Spreads' | 'Live Banquets' | 'Regional Specialties';
  image: string;
  alt: string;
  caption: string;
  eventScale: string;
  linkedCategory: MenuCategory;
}

export const BUSINESS_INFO = {
  name: 'Theyyans Kitchen',
  city: 'Bengaluru',
  tagline: 'Kerala Sadya & Event Catering',
  serviceMode: 'Delivery, Takeaway & Bulk Catering · No Dine-In',
  phoneDisplay: '+91 89216 04760',
  whatsappNumber: '918921604760',
  addressLine1: '1st Floor, BBMP South, No: 1819, Parappana Agrahara Main Road',
  addressLine2: 'AECS Layout – A Block, Singasandra, Bengaluru, Karnataka 560100',
  mapsShortUrl: 'https://maps.app.goo.gl/EXQafzzfZeQJVqM96',
  mapsCoordinates: '12.8783° N, 77.6548° E',
  hours: 'Daily, 7:30 AM – 10:00 PM',
  leadTimeNote: 'Bulk Sadya enquiries recommended 48 hours ahead',
  serviceZones: [
    'Singasandra & Kudlu',
    'HSR Layout',
    'Electronic City',
    'Koramangala',
    'Bellandur & Sarjapur',
    'Jayanagar & JP Nagar',
    'Indiranagar',
    'Whitefield',
  ],
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'grand-onam-sadya',
    name: '24-Course Grand Kerala Sadya',
    category: 'Sadya Feasts',
    dietary: 'Pure Veg',
    price: 490,
    unit: 'plate',
    minQty: 20,
    description:
      'Complete ceremonial banana-leaf feast prepared in pure coconut oil and cow ghee, featuring two signature payasams.',
    courses: [
      'Matta Rice & Parippu with Ghee',
      'Sambar, Rasam & Pulissery',
      'Avial, Olan, Kalan & Kootucurry',
      'Cabbage Thoran, Erissery & Pachadi',
      'Inji Puli, Manga Achar & Naranga Curry',
      'Sharkara Upperi, Banana Chips & Pappadam',
      'Palada Pradhaman & Parippu Payasam',
    ],
    image: '/src/assets/images/hero_kerala_sadya_1796034951089.jpg',
    imageAlt:
      'Traditional 24-course Kerala Sadya served on a fresh green banana leaf with matta rice, avial, sambar, and brass payasam bowl',
    vesselNote: 'Includes fresh plantain leaves & hot-box dispatch',
  },
  {
    id: 'thalassery-chicken-biriyani',
    name: 'Thalassery Chicken Dum Biriyani',
    category: 'Malabar Classics',
    dietary: 'Non-Veg',
    price: 360,
    unit: 'plate',
    minQty: 15,
    description:
      'Short-grain Jeerakasala kaima rice slow-cooked on dum with coastal Malabar spices, caramelized shallots, cashews, and raisins.',
    courses: [
      'Jeerakasala Dum Chicken Biriyani',
      'Roasted Date & Lime Pickle',
      'Onion Cucumber Raita',
      'Kerala Pappadam & Boiled Egg',
    ],
    image: '/src/assets/images/dish_malabar_biriyani_1796034951398.jpg',
    imageAlt:
      'Thalassery Malabar chicken dum biriyani in a hammered brass vessel with caramelized onions, cashews, date pickle, and raita',
    vesselNote: 'Delivered in sealed thermal chafing degchis',
  },
  {
    id: 'malabar-fish-pothichoru',
    name: 'Signature Fish Fry Pothichoru',
    category: 'Pothichoru & Tiffins',
    dietary: 'Non-Veg',
    price: 295,
    unit: 'parcel',
    minQty: 10,
    description:
      'Steamed red matta rice wrapped tightly in wilted plantain leaf with seer fish fry, omelette, roasted coconut chammanthi, and pickle.',
    courses: [
      'Red Matta Rice',
      'Tawa-Seared Masala Fish Fry',
      'Shallot & Green Chilli Omelette',
      'Thenga Chammanthi, Thoran & Mango Pickle',
    ],
    image: '/src/assets/images/dish_pothichoru_pack_1796034952223.jpg',
    imageAlt:
      'Unwrapped Kerala Pothichoru parcel on steamed banana leaf showing red matta rice, fried fish, omelette, chammanthi, and pickle',
    vesselNote: 'Individually tied in fresh banana leaf & craft wrap',
  },
  {
    id: 'karimeen-pollichathu-feast',
    name: 'Karimeen Pollichathu & Appam Tray',
    category: 'Malabar Classics',
    dietary: 'Non-Veg',
    price: 540,
    unit: 'plate',
    minQty: 10,
    description:
      'Whole pearl spot fish marinated in crushed black pepper, shallots, and thick coconut milk seared inside banana leaf, paired with lacy appam.',
    courses: [
      'Whole Karimeen Pollichathu',
      'Kottayam Clay-Pot Meen Curry',
      '3 Fermented Palappam per guest',
      'Spiced Pickled Pearl Onions',
    ],
    image: '/src/assets/images/dish_karimeen_seafood_1796034954480.jpg',
    imageAlt:
      'Kerala Karimeen Pollichathu fish in seared banana leaf served with earthenware clay pot fish curry and white lacy appams',
    vesselNote: 'Packed hot in lined trays; live counter optional',
  },
  {
    id: 'palada-pradhaman-uruli',
    name: 'Palada Pradhaman Bulk Uruli',
    category: 'Payasam & Sides',
    dietary: 'Pure Veg',
    price: 780,
    unit: 'kg',
    minQty: 3,
    description:
      'Slow-simmered rose-caramelized milk payasam with tender rice ada flakes, cardamom, and ghee-toasted cashews and raisins.',
    courses: [
      '1 kg serves approx. 7–8 dessert portions',
      'Ghee-roasted cashew & kismis garnish packed separately',
    ],
    image: '/src/assets/images/dish_palada_payasam_1796034953507.jpg',
    imageAlt:
      'Creamy Kerala Palada Pradhaman payasam in a traditional bronze uruli garnished with cashews, golden raisins, and cardamom',
    vesselNote: 'Available in 3 kg, 5 kg, and 10 kg food-grade cambros',
  },
  {
    id: 'wedding-leaf-service',
    name: '16-Course Grihapravesham Sadya',
    category: 'Sadya Feasts',
    dietary: 'Pure Veg',
    price: 380,
    unit: 'plate',
    minQty: 25,
    description:
      'Balanced traditional feast tailored for housewarmings, naming ceremonies, and intimate family gatherings across Bengaluru.',
    courses: [
      'Matta Rice, Parippu & Ghee',
      'Sambar, Moru Curry & Rasam',
      'Avial, Beans Thoran & Beetroot Pachadi',
      'Inji Puli, Pickle, Banana Chips & Pappadam',
      'Ada Pradhaman Payasam',
    ],
    image: '/src/assets/images/gallery_event_banquet_1796034953891.jpg',
    imageAlt:
      'Traditional banana-leaf Sadya setup on wooden banquet tables with brass lamps and marigold garlands',
    vesselNote: 'Optional traditional crew setup available on enquiry',
  },
  {
    id: 'malabar-mutton-biriyani',
    name: 'Malabar Mutton Dum Biriyani',
    category: 'Malabar Classics',
    dietary: 'Non-Veg',
    price: 460,
    unit: 'plate',
    minQty: 15,
    description:
      'Tender bone-in mutton layered with fragrant kaima rice, hand-ground garam masala, ghee, and saffron milk on slow dum.',
    courses: [
      'Jeerakasala Mutton Dum Biriyani',
      'Date & Tamarind Pickle',
      'Cooling Coconut-Mint Raita',
    ],
    image: '/src/assets/images/dish_mutton_biriyani_1796037620792.jpg',
    imageAlt:
      'Malabar mutton dum biriyani in an earthenware handi garnished with saffron rice, cashews, fried shallots, and mint raita',
    vesselNote: 'Minimum 15 portions · Delivered piping hot',
  },
  {
    id: 'veg-pothichoru-corporate',
    name: 'Classic Vegetarian Pothichoru Box',
    category: 'Pothichoru & Tiffins',
    dietary: 'Pure Veg',
    price: 210,
    unit: 'parcel',
    minQty: 15,
    description:
      'Homestyle Kerala office lunch wrapped in steamed plantain leaf with matta rice, sambar, avial, thoran, chammanthi, and pappadam.',
    courses: [
      'Kerala Red Matta Rice',
      'Avial & Cabbage Thoran',
      'Roasted Coconut Chammanthi & Pickle',
      'Side Container of Hot Sambar & Moru',
    ],
    image: '/src/assets/images/dish_veg_pothichoru_1796037622256.jpg',
    imageAlt:
      'Vegetarian Kerala Pothichoru meal opened on steamed banana leaf with red matta rice, avial, thoran, chammanthi, pickle, and pappadam',
    vesselNote: 'Ideal for tech park team lunches & studio shoots',
  },
  {
    id: 'appam-stew-breakfast',
    name: 'Palappam & Vegetable Stew Tray',
    category: 'Pothichoru & Tiffins',
    dietary: 'Pure Veg',
    price: 220,
    unit: 'plate',
    minQty: 20,
    description:
      'Soft lacy fermented rice-and-coconut appams paired with mild, aromatic Kerala vegetable stew simmered in first-press coconut milk.',
    courses: [
      '3 Fresh Palappam per guest',
      'Creamy Cashew & Coconut Milk Veg Stew',
      'Green Chilli Shallot Dip',
    ],
    image: '/src/assets/images/dish_appam_stew_1796037622051.jpg',
    imageAlt:
      'Stack of lacy white Kerala palappam on banana leaf paired with a ceramic bowl of creamy coconut vegetable stew',
    vesselNote: 'Morning dispatch from 7:30 AM onwards',
  },
  {
    id: 'kerala-chicken-roast-tray',
    name: 'Nadan Chicken Perattu & Porotta',
    category: 'Malabar Classics',
    dietary: 'Non-Veg',
    price: 320,
    unit: 'plate',
    minQty: 15,
    description:
      'Slow-roasted dark-masala Kerala chicken with curry leaves and crushed peppercorns, paired with two flaky layered Malabar porottas.',
    courses: [
      'Nadan Chicken Perattu Roast',
      '2 Flaky Malabar Porottas per guest',
      'Salna Gravy & Sliced Onion Salad',
    ],
    image: '/src/assets/images/dish_chicken_porotta_1796037621730.jpg',
    imageAlt:
      'Spicy dark Kerala Nadan Chicken Perattu roast with curry leaves alongside flaky layered Malabar porottas on banana leaf',
    vesselNote: 'Packed in insulated foil-lined gastro trays',
  },
  {
    id: 'ada-pradhaman-jaggery',
    name: 'Chakka & Ada Pradhaman (Jaggery)',
    category: 'Payasam & Sides',
    dietary: 'Pure Veg',
    price: 720,
    unit: 'kg',
    minQty: 3,
    description:
      'Traditional dark palm-jaggery pradhaman cooked in three pressings of fresh coconut milk with crisp fried coconut bits.',
    courses: [
      '1 kg serves approx. 7–8 guests',
      '100% dairy-free coconut milk & marayoor jaggery',
    ],
    image: '/src/assets/images/dish_ada_pradhaman_1796037623535.jpg',
    imageAlt:
      'Dark palm-jaggery Kerala Ada Pradhaman payasam in a traditional brass vessel topped with fried coconut bits and cashews',
    vesselNote: 'Slow-cooked in brass urulis at Singasandra kitchen',
  },
  {
    id: 'sadya-chips-pickle-combo',
    name: 'Sadya Crunch & Pickle Add-On Pack',
    category: 'Payasam & Sides',
    dietary: 'Pure Veg',
    price: 650,
    unit: 'kg',
    minQty: 2,
    description:
      'Freshly fried Nendran banana chips, jaggery-coated sharkara varatti, and house-cured Inji Puli to round out custom feast menus.',
    courses: [
      'Nendran Upperi (Salt & Pepper)',
      'Sharkara Varatti with Ginger Powder',
      'House Inji Puli & Vadukapuli Naranga',
    ],
    image: '/src/assets/images/dish_banana_chips_pickle_1796037623850.jpg',
    imageAlt:
      'Brass and ceramic bowls of crisp Nendran banana chips, sharkara varatti, inji puli, and mango pickle on a banana leaf',
    vesselNote: 'Airtight food-grade tins for crispness',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-banquet',
    title: 'Garden Wedding Banana-Leaf Banquet',
    category: 'Live Banquets',
    image: '/src/assets/images/gallery_event_banquet_1796034953891.jpg',
    alt: 'Outdoor South Indian wedding banquet tables lined with green banana leaves, brass lamps, and fresh flower garlands',
    caption:
      'Full-service Sadya seating for 350 guests in Sarjapur Road with brass nilavilakku and traditional crew service.',
    eventScale: '350 Guests · Wedding Sadya',
    linkedCategory: 'Sadya Feasts',
  },
  {
    id: 'gal-sadya-hero',
    title: '24-Course Ceremonial Onam Spread',
    category: 'Sadya Spreads',
    image: '/src/assets/images/hero_kerala_sadya_1796034951089.jpg',
    alt: 'Authentic 24-course Kerala Sadya on fresh green banana leaf with matta rice, sambar, avial, and brass payasam bowl',
    caption:
      'Every element from parippu and inji puli to palada payasam laid in strict traditional leaf order.',
    eventScale: '24 Courses · Pure Veg',
    linkedCategory: 'Sadya Feasts',
  },
  {
    id: 'gal-biriyani',
    title: 'Thalassery Brass Lagan Dum Service',
    category: 'Regional Specialties',
    image: '/src/assets/images/dish_malabar_biriyani_1796034951398.jpg',
    alt: 'Malabar chicken dum biriyani in hammered brass vessel with caramelized onions, cashews, date pickle, and raita',
    caption:
      'Handi-sealed Jeerakasala dum biriyani opened fresh at corporate milestone dinners across HSR and Bellandur.',
    eventScale: '120 Guests · Evening Reception',
    linkedCategory: 'Malabar Classics',
  },
  {
    id: 'gal-pothichoru',
    title: 'Wrapped Banana-Leaf Pothichoru Dispatch',
    category: 'Regional Specialties',
    image: '/src/assets/images/dish_pothichoru_pack_1796034952223.jpg',
    alt: 'Steamed banana leaf Pothichoru parcel open with matta rice, masala fish fry, omelette, and roasted coconut chammanthi',
    caption:
      'Morning-packed Pothichoru parcels tied with cotton twine for office teams, film crews, and family get-togethers.',
    eventScale: '60 Parcels · Corporate Lunch',
    linkedCategory: 'Pothichoru & Tiffins',
  },
  {
    id: 'gal-karimeen',
    title: 'Kottayam Karimeen & Clay-Pot Curry',
    category: 'Regional Specialties',
    image: '/src/assets/images/dish_karimeen_seafood_1796034954480.jpg',
    alt: 'Pearl spot fish roasted in charred banana leaf alongside earthenware clay pot fish curry and lacy appams',
    caption:
      'Coastal backwater seafood menu featuring seared Karimeen Pollichathu, clay-pot meen curry, and fermented palappam.',
    eventScale: '45 Guests · Private Dinner',
    linkedCategory: 'Malabar Classics',
  },
  {
    id: 'gal-payasam',
    title: 'Bronze Uruli Palada Pradhaman',
    category: 'Sadya Spreads',
    image: '/src/assets/images/dish_palada_payasam_1796034953507.jpg',
    alt: 'Creamy pink-tinted Palada Pradhaman payasam in traditional bronze uruli garnished with roasted cashews and raisins',
    caption:
      'Slow-reduced milk and rice ada pradhaman finished with roasted Malabar cashews and green cardamom.',
    eventScale: 'Bulk Uruli · 3 kg to 25 kg',
    linkedCategory: 'Payasam & Sides',
  },
];
