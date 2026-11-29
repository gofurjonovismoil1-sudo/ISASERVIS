export type CategoryId = 'robux' | 'stars' | 'accounts';

export interface ProductItem {
  id: string;
  name: string;
  priceText: string;
  priceValue: number;
  category: CategoryId;
  flag?: string;
  meta?: string;
}

export interface CategoryMeta {
  id: CategoryId;
  emoji: string;
  title: string;
  shortLabel: string;
  summary: string;
  countLabel: string;
  imageUrl: string;
  imageAlt: string;
  accent: 'blue-purple' | 'gold' | 'cyan-purple';
}

export const TELEGRAM_ADMIN_URL = 'https://t.me/uzsmo';
export const TELEGRAM_ADMIN_HANDLE = '@uzsmo';
export const TELEGRAM_REVIEWS_URL = 'https://t.me/ISASERVIS';
export const TELEGRAM_REVIEWS_HANDLE = '@ISASERVIS';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'robux',
    emoji: '🎮',
    title: 'ROBLOX ROBUX',
    shortLabel: 'Roblox Robux',
    summary: 'Akkauntingizga tezkor Robux yetkazib berish',
    countLabel: '10 ta paket',
    imageUrl: '/src/assets/images/category_roblox_robux_1795944552524.jpg',
    imageAlt: 'Roblox Robux emblemasi',
    accent: 'blue-purple',
  },
  {
    id: 'stars',
    emoji: '⭐️',
    title: 'TELEGRAM STARS',
    shortLabel: 'Telegram Stars',
    summary: 'Faqat username orqali xavfsiz yulduzchalar',
    countLabel: '11 ta paket',
    imageUrl: '/src/assets/images/category_telegram_stars_1795944552779.jpg',
    imageAlt: 'Telegram Stars oltin yulduz emblemasi',
    accent: 'gold',
  },
  {
    id: 'accounts',
    emoji: '📱',
    title: 'TELEGRAM AKKAUNTLAR',
    shortLabel: 'Akkauntlar',
    summary: '18 ta davlat raqamlariga tayyor akkauntlar',
    countLabel: '18 ta davlat',
    imageUrl: '/src/assets/images/category_telegram_accounts_1795944552484.jpg',
    imageAlt: 'Telegram Akkauntlar xavfsizlik emblemasi',
    accent: 'cyan-purple',
  },
];

export const ROBUX_ITEMS: ProductItem[] = [
  { id: 'robux-40', name: '40 Robux', priceText: "8 999 so'm", priceValue: 8999, category: 'robux', meta: 'Boshlang‘ich paket' },
  { id: 'robux-80', name: '80 Robux', priceText: "17 999 so'm", priceValue: 17999, category: 'robux', meta: 'Tezkor yetkazish' },
  { id: 'robux-120', name: '120 Robux', priceText: "27 999 so'm", priceValue: 27999, category: 'robux', meta: 'Tezkor yetkazish' },
  { id: 'robux-160', name: '160 Robux', priceText: "37 999 so'm", priceValue: 37999, category: 'robux', meta: 'Tezkor yetkazish' },
  { id: 'robux-200', name: '200 Robux', priceText: "48 999 so'm", priceValue: 48999, category: 'robux', meta: 'Ommabop tanlov' },
  { id: 'robux-400', name: '400 Robux', priceText: "82 000 so'm", priceValue: 82000, category: 'robux', meta: 'Qulay narx' },
  { id: 'robux-800', name: '800 Robux', priceText: "160 000 so'm", priceValue: 160000, category: 'robux', meta: 'O‘rta paket' },
  { id: 'robux-1700', name: '1 700 Robux', priceText: "315 000 so'm", priceValue: 315000, category: 'robux', meta: 'Katta paket' },
  { id: 'robux-4500', name: '4 500 Robux', priceText: "782 000 so'm", priceValue: 782000, category: 'robux', meta: 'Pro paket' },
  { id: 'robux-10000', name: '10 000 Robux', priceText: "1 639 000 so'm", priceValue: 1639000, category: 'robux', meta: 'Maksimal paket' },
];

export const STARS_ITEMS: ProductItem[] = [
  { id: 'stars-50', name: '50 Stars', priceText: "13 000 so'm", priceValue: 13000, category: 'stars', meta: 'Username orqali' },
  { id: 'stars-75', name: '75 Stars', priceText: "19 000 so'm", priceValue: 19000, category: 'stars', meta: 'Username orqali' },
  { id: 'stars-100', name: '100 Stars', priceText: "26 000 so'm", priceValue: 26000, category: 'stars', meta: 'Username orqali' },
  { id: 'stars-150', name: '150 Stars', priceText: "39 000 so'm", priceValue: 39000, category: 'stars', meta: 'Username orqali' },
  { id: 'stars-200', name: '200 Stars', priceText: "52 000 so'm", priceValue: 52000, category: 'stars', meta: 'Ommabop paket' },
  { id: 'stars-300', name: '300 Stars', priceText: "78 000 so'm", priceValue: 78000, category: 'stars', meta: 'Username orqali' },
  { id: 'stars-400', name: '400 Stars', priceText: "104 000 so'm", priceValue: 104000, category: 'stars', meta: 'Username orqali' },
  { id: 'stars-500', name: '500 Stars', priceText: "130 000 so'm", priceValue: 130000, category: 'stars', meta: 'Tezkor yuborish' },
  { id: 'stars-1000', name: '1 000 Stars', priceText: "260 000 so'm", priceValue: 260000, category: 'stars', meta: 'Katta paket' },
  { id: 'stars-1500', name: '1 500 Stars', priceText: "390 000 so'm", priceValue: 390000, category: 'stars', meta: 'Username orqali' },
  { id: 'stars-2000', name: '2 000 Stars', priceText: "520 000 so'm", priceValue: 520000, category: 'stars', meta: 'Maksimal paket' },
];

export const ACCOUNT_ITEMS: ProductItem[] = [
  { id: 'acc-colombia', flag: '🇨🇴', name: 'Kolumbiya', priceText: "18 000 so'm", priceValue: 18000, category: 'accounts', meta: 'Telefon raqam + kod' },
  { id: 'acc-bangladesh', flag: '🇧🇩', name: 'Bangladesh', priceText: "19 000 so'm", priceValue: 19000, category: 'accounts', meta: 'Telefon raqam + kod' },
  { id: 'acc-india', flag: '🇮🇳', name: 'Hindiston', priceText: "19 000 so'm", priceValue: 19000, category: 'accounts', meta: 'Telefon raqam + kod' },
  { id: 'acc-canada', flag: '🇨🇦', name: 'Kanada', priceText: "20 000 so'm", priceValue: 20000, category: 'accounts', meta: 'Telefon raqam + kod' },
  { id: 'acc-indonesia', flag: '🇮🇩', name: 'Indoneziya', priceText: "22 000 so'm", priceValue: 22000, category: 'accounts', meta: 'Telefon raqam + kod' },
  { id: 'acc-chile', flag: '🇨🇱', name: 'Chili', priceText: "22 000 so'm", priceValue: 22000, category: 'accounts', meta: 'Telefon raqam + kod' },
  { id: 'acc-angola', flag: '🇦🇴', name: 'Angola', priceText: "23 000 so'm", priceValue: 23000, category: 'accounts', meta: 'Telefon raqam + kod' },
  { id: 'acc-afghanistan', flag: '🇦🇫', name: "Afg'oniston", priceText: "23 000 so'm", priceValue: 23000, category: 'accounts', meta: 'Telefon raqam + kod' },
  { id: 'acc-iran', flag: '🇮🇷', name: 'Eron', priceText: "23 000 so'm", priceValue: 23000, category: 'accounts', meta: 'Telefon raqam + kod' },
  { id: 'acc-madagascar', flag: '🇲🇬', name: 'Madagaskar', priceText: "24 000 so'm", priceValue: 24000, category: 'accounts', meta: 'Telefon raqam + kod' },
  { id: 'acc-usa', flag: '🇺🇸', name: 'Amerika (USA)', priceText: "25 000 so'm", priceValue: 25000, category: 'accounts', meta: 'Telefon raqam + kod' },
  { id: 'acc-poland', flag: '🇵🇱', name: 'Polsha', priceText: "25 000 so'm", priceValue: 25000, category: 'accounts', meta: 'Telefon raqam + kod' },
  { id: 'acc-malaysia', flag: '🇲🇾', name: 'Malayziya', priceText: "25 000 so'm", priceValue: 25000, category: 'accounts', meta: 'Telefon raqam + kod' },
  { id: 'acc-argentina', flag: '🇦🇷', name: 'Argentina', priceText: "25 000 so'm", priceValue: 25000, category: 'accounts', meta: 'Telefon raqam + kod' },
  { id: 'acc-mexico', flag: '🇲🇽', name: 'Meksika', priceText: "26 000 so'm", priceValue: 26000, category: 'accounts', meta: 'Telefon raqam + kod' },
  { id: 'acc-morocco', flag: '🇲🇦', name: 'Marokash', priceText: "26 000 so'm", priceValue: 26000, category: 'accounts', meta: 'Telefon raqam + kod' },
  { id: 'acc-tajikistan', flag: '🇹🇯', name: 'Tojikiston', priceText: "27 000 so'm", priceValue: 27000, category: 'accounts', meta: 'Telefon raqam + kod' },
  { id: 'acc-brazil', flag: '🇧🇷', name: 'Braziliya', priceText: "28 000 so'm", priceValue: 28000, category: 'accounts', meta: 'Telefon raqam + kod' },
];
