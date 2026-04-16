// ============================================================
//  OUTFIT KOMBİNASYONLARI — Statik Veri
//  searchUrl: Markanın o ürün kategorisi/arama sayfası (dış link)
//  brandSlug: Sitenin /brand/:slug sayfası (iç link)
// ============================================================

export type StyleProfile = 'sporty' | 'casual' | 'formal' | 'smart';
export type Category = 'budget' | 'mid-range' | 'premium';

export interface OutfitItem {
  type: string;       // "Üst", "Alt", "Ayakkabı", "Dış Giyim", "Aksesuar"
  label: string;      // "Slim-fit Chino Pantolon"
  brand: string;      // marka adı (görüntüleme)
  brandSlug: string;  // /brand/:slug — site içi marka sayfası
  searchUrl: string;  // Dış link: markanın o ürünün olduğu kategori/arama sayfası
}

export interface Outfit {
  id: string;
  styleProfile: StyleProfile;
  category: Category;
  title: string;
  subtitle: string;
  moodTag: string;
  items: OutfitItem[];
}

// ============================================================
//  BUDGET — Ekonomik
// ============================================================
const BUDGET_OUTFITS: Outfit[] = [
  {
    id: 'budget-sporty',
    styleProfile: 'sporty',
    category: 'budget',
    title: 'Dinamik Sokak Kombinleri',
    subtitle: 'Enerjin hep yüksek, stil de öyle olsun.',
    moodTag: 'Sporty & Street',
    items: [
      { type: 'Üst',       label: 'Oversize Kapüşonlu Sweatshirt', brand: 'DeFacto',    brandSlug: 'defacto',    searchUrl: 'https://www.defacto.com/erkek/sweatshirt' },
      { type: 'Alt',       label: 'Slim Jogger Pantolon',           brand: 'LC Waikiki', brandSlug: 'lc-waikiki', searchUrl: 'https://www.lcwaikiki.com/tr-TR/TR/c/Erkek-Alt-Giyim' },
      { type: 'Ayakkabı',  label: 'Chunky Sneaker',                 brand: 'Koton',      brandSlug: 'koton',      searchUrl: 'https://www.koton.com/tr/ayakkabi/spor-ayakkabi/erkek' },
      { type: 'Dış Giyim', label: 'Hafif Rüzgarlık',               brand: 'Bershka',    brandSlug: 'bershka',    searchUrl: 'https://www.bershka.com/tr/erkek/dis-giyim-c1010193127.html' },
      { type: 'Aksesuar',  label: 'Düz Renkli Bere',               brand: 'New Look',   brandSlug: 'new-look',   searchUrl: 'https://www.newlook.com/shop/mens/accessories/hats-and-scarves' },
    ],
  },
  {
    id: 'budget-casual',
    styleProfile: 'casual',
    category: 'budget',
    title: 'Efor Gerektirmeyen Şıklık',
    subtitle: 'Her gün giyilebilir, her ortamda yakışır.',
    moodTag: 'Effortless Casual',
    items: [
      { type: 'Üst',       label: 'Basic Oversize Tişört',      brand: 'Zara',     brandSlug: 'zara',     searchUrl: 'https://www.zara.com/tr/tr/man-t-shirts-l855.html' },
      { type: 'Alt',       label: 'Straight-fit Denim Pantolon',brand: 'DeFacto',  brandSlug: 'defacto',  searchUrl: 'https://www.defacto.com/erkek/jean-pantolon' },
      { type: 'Ayakkabı',  label: 'Beyaz Minimal Sneaker',      brand: 'New Look', brandSlug: 'new-look', searchUrl: 'https://www.newlook.com/shop/mens/shoes/trainers' },
      { type: 'Dış Giyim', label: 'Denim Ceket',                brand: 'Koton',    brandSlug: 'koton',    searchUrl: 'https://www.koton.com/tr/giyim/dis-giyim/ceket/erkek' },
      { type: 'Aksesuar',  label: 'Canvas Tote Çanta',          brand: 'Weekday',  brandSlug: 'weekday',  searchUrl: 'https://www.weekday.com/en_eur/men/accessories/bags.html' },
    ],
  },
  {
    id: 'budget-formal',
    styleProfile: 'formal',
    category: 'budget',
    title: 'Uygun Fiyatlı, Zarif Görünüm',
    subtitle: 'İş hayatında etki bırakan, cüzdan dostu.',
    moodTag: 'Budget Formal',
    items: [
      { type: 'Üst',       label: 'Slim Fit Oxford Gömlek',         brand: 'Kiğılı',     brandSlug: 'kiğili',     searchUrl: 'https://www.kigili.com.tr/erkek-gomlek' },
      { type: 'Alt',       label: 'Düz Kesim Kumaş Pantolon',       brand: 'LC Waikiki', brandSlug: 'lc-waikiki', searchUrl: 'https://www.lcwaikiki.com/tr-TR/TR/c/Erkek-Kumas-Pantolon' },
      { type: 'Ayakkabı',  label: 'Klasik Deri Görünümlü Ayakkabı', brand: 'Kiğılı',     brandSlug: 'kiğili',     searchUrl: 'https://www.kigili.com.tr/erkek-ayakkabi-canta' },
      { type: 'Dış Giyim', label: 'Tek Düğmeli Blazer',             brand: 'Zara',       brandSlug: 'zara',       searchUrl: 'https://www.zara.com/tr/tr/man-blazers-l1181.html' },
      { type: 'Aksesuar',  label: 'Düz Desen Kravat',               brand: 'Kiğılı',     brandSlug: 'kiğili',     searchUrl: 'https://www.kigili.com.tr/erkek-kravat-papyon' },
    ],
  },
];

// ============================================================
//  MID-RANGE — Orta Düzey
// ============================================================
const MID_OUTFITS: Outfit[] = [
  {
    id: 'mid-sporty',
    styleProfile: 'sporty',
    category: 'mid-range',
    title: 'Premium Athleisure Kombin',
    subtitle: 'Spor estetiğini günlük hayatın her anına taşı.',
    moodTag: 'Athleisure',
    items: [
      { type: 'Üst',       label: 'Technical Zip-up Sweatshirt', brand: 'Tommy Hilfiger', brandSlug: 'tommy-hilfiger', searchUrl: 'https://www.tommy.com/tr/tr/men/sport' },
      { type: 'Alt',       label: 'Slim Track Pantolon',          brand: 'Hugo Boss',      brandSlug: 'hugo-boss',      searchUrl: 'https://www.hugoboss.com/tr/erkek/giyim/esofman-pantolon/' },
      { type: 'Ayakkabı',  label: 'Low-profile Fashion Sneaker',  brand: 'Lacoste',        brandSlug: 'lacoste',        searchUrl: 'https://www.lacoste.com/tr/lacoste/erkek/ayakkabi/spor-ayakkabilari/' },
      { type: 'Dış Giyim', label: 'Quilted Bomber Ceket',         brand: 'Diesel',         brandSlug: 'diesel',         searchUrl: 'https://www.diesel.com/tr/erkek/dis-giyim/ceketler/' },
      { type: 'Aksesuar',  label: 'Cap Şapka',                   brand: 'Tommy Hilfiger', brandSlug: 'tommy-hilfiger', searchUrl: 'https://www.tommy.com/tr/tr/men/accessories/hats-caps' },
    ],
  },
  {
    id: 'mid-casual',
    styleProfile: 'casual',
    category: 'mid-range',
    title: 'Smart Casual Hafta Sonu',
    subtitle: 'Kahveden akşam yemeğine her yere uyar.',
    moodTag: 'Smart Casual',
    items: [
      { type: 'Üst',       label: 'PIMA Pamuk Polo', brand: 'Lacoste', brandSlug: 'lacoste', searchUrl: 'https://www.lacoste.com/tr/lacoste/erkek/giyim/polo-gomlek/' },
      { type: 'Alt',       label: 'Slim Chino Pantolon', brand: 'Mango', brandSlug: 'mango', searchUrl: 'https://www.mango.com/tr/erkek/erkek-pantolon/chino_99999999' },
      { type: 'Ayakkabı',  label: 'Suede Loafer', brand: 'Tommy Hilfiger', brandSlug: 'tommy-hilfiger', searchUrl: 'https://www.tommy.com/tr/tr/men/shoes/loafers' },
      { type: 'Dış Giyim', label: 'Hafif Keten Blazer', brand: 'Mango', brandSlug: 'mango', searchUrl: 'https://www.mango.com/tr/erkek/ceketler/blazer_99999999' },
      { type: 'Aksesuar',  label: 'Deri Kemer', brand: 'Lacoste', brandSlug: 'lacoste', searchUrl: 'https://www.lacoste.com/tr/lacoste/erkek/aksesuar/kemerler/' },
    ],
  },
  {
    id: 'mid-formal',
    styleProfile: 'formal',
    category: 'mid-range',
    title: 'Profesyonel İş Kombin',
    subtitle: 'Toplantı odasını hissetir, koridor şıklığını da.',
    moodTag: 'Business Casual',
    items: [
      { type: 'Üst',       label: 'Slim Fit Gömlek',            brand: 'Hugo Boss',      brandSlug: 'hugo-boss',      searchUrl: 'https://www.hugoboss.com/tr/erkek/giyim/gomlekler/' },
      { type: 'Alt',       label: 'Wool Blend Slim Pantolon',   brand: 'Hugo Boss',      brandSlug: 'hugo-boss',      searchUrl: 'https://www.hugoboss.com/tr/erkek/giyim/pantolonlar/' },
      { type: 'Ayakkabı',  label: 'Oxford Deri Ayakkabı',       brand: 'Tommy Hilfiger', brandSlug: 'tommy-hilfiger', searchUrl: 'https://www.tommy.com/tr/tr/men/shoes/oxford' },
      { type: 'Dış Giyim', label: 'Slim Fit Takım Elbise',      brand: 'Hugo Boss',      brandSlug: 'hugo-boss',      searchUrl: 'https://www.hugoboss.com/tr/erkek/takim-elbise/' },
      { type: 'Aksesuar',  label: 'İpek Kravat',                brand: 'Hugo Boss',      brandSlug: 'hugo-boss',      searchUrl: 'https://www.hugoboss.com/tr/erkek/aksesuar/kravatlar/' },
    ],
  },
];

// ============================================================
//  PREMIUM — Üst Düzey
// ============================================================
const PREMIUM_OUTFITS: Outfit[] = [
  {
    id: 'premium-sporty',
    styleProfile: 'sporty',
    category: 'premium',
    title: 'Lüks Spor Estetiği',
    subtitle: 'Performans ve prestij bir arada.',
    moodTag: 'Luxury Sport',
    items: [
      { type: 'Üst',       label: 'Technical Fleece Zip-up', brand: 'Stone Island', brandSlug: 'stone-island', searchUrl: 'https://www.stoneisland.com/en-tr/sweatshirts-hoodies' },
      { type: 'Alt',       label: 'Nylon Track Pantolon',    brand: 'Stone Island', brandSlug: 'stone-island', searchUrl: 'https://www.stoneisland.com/en-tr/trousers' },
      { type: 'Ayakkabı',  label: 'Leather Luxury Sneaker',  brand: 'Berluti',      brandSlug: 'berluti',      searchUrl: 'https://www.berluti.com/en-tr/c/men-sneakers' },
      { type: 'Dış Giyim', label: 'Down Jacket',             brand: 'Stone Island', brandSlug: 'stone-island', searchUrl: 'https://www.stoneisland.com/en-tr/outerwear' },
      { type: 'Aksesuar',  label: 'Bere',                    brand: 'Stone Island', brandSlug: 'stone-island', searchUrl: 'https://www.stoneisland.com/en-tr/accessories' },
    ],
  },
  {
    id: 'premium-casual',
    styleProfile: 'casual',
    category: 'premium',
    title: 'Sessiz Lüks Hafta Sonu',
    subtitle: 'Logosu yok, kalitesi her şeyi söylüyor.',
    moodTag: 'Quiet Luxury',
    items: [
      { type: 'Üst',       label: 'Kaşmir Crewneck Kazak',    brand: 'Loro Piana',        brandSlug: 'loro-piana',        searchUrl: 'https://www.loropiana.com/en/catalogue/men/knitwear' },
      { type: 'Alt',       label: 'Slim Flannel Pantolon',    brand: 'Brunello Cucinelli', brandSlug: 'brunello-cucinelli', searchUrl: 'https://www.brunellocucinelli.com/en/men/trousers' },
      { type: 'Ayakkabı',  label: 'Suede Derby',              brand: 'Berluti',            brandSlug: 'berluti',            searchUrl: 'https://www.berluti.com/en-tr/c/men-oxford-shoes' },
      { type: 'Dış Giyim', label: 'Camel Coat',               brand: 'Loro Piana',         brandSlug: 'loro-piana',        searchUrl: 'https://www.loropiana.com/en/catalogue/men/coats' },
      { type: 'Aksesuar',  label: 'Cashmere Scarf',           brand: 'Loro Piana',         brandSlug: 'loro-piana',        searchUrl: 'https://www.loropiana.com/en/catalogue/men/scarves' },
    ],
  },
  {
    id: 'premium-formal',
    styleProfile: 'formal',
    category: 'premium',
    title: 'Milanese Power Dressing',
    subtitle: 'Zirveye giyinmek böyle görünür.',
    moodTag: 'Sartorial Luxury',
    items: [
      { type: 'Üst',       label: 'Poplin Gömlek',             brand: 'Tom Ford', brandSlug: 'tom-ford', searchUrl: 'https://www.tomford.com/men/clothing/shirts/' },
      { type: 'Alt',       label: 'Wool Suit Pantolon',         brand: 'Brioni',   brandSlug: 'brioni',   searchUrl: 'https://www.brioni.com/en-tr/mens/trousers' },
      { type: 'Ayakkabı',  label: 'Balmoral Oxford',            brand: 'Berluti',  brandSlug: 'berluti',  searchUrl: 'https://www.berluti.com/en-tr/c/men-shoes' },
      { type: 'Dış Giyim', label: 'Bespoke Wool Takım Elbise',  brand: 'Brioni',   brandSlug: 'brioni',   searchUrl: 'https://www.brioni.com/en-tr/mens/suits' },
      { type: 'Aksesuar',  label: 'Jacquard İpek Kravat',       brand: 'Tom Ford', brandSlug: 'tom-ford', searchUrl: 'https://www.tomford.com/men/accessories/ties/' },
    ],
  },
];

// ============================================================
//  Smart style — çok yönlü hybrid
// ============================================================
const SMART_UPGRADES: Record<Category, Outfit> = {
  budget: {
    id: 'budget-smart',
    styleProfile: 'smart',
    category: 'budget',
    title: 'Çok Yönlü Günlük Kombin',
    subtitle: 'Kahveden işe, sokaktan heryere.',
    moodTag: 'Versatile',
    items: [
      { type: 'Üst',       label: 'Polo Yaka T-Shirt',     brand: 'Zara',       brandSlug: 'zara',       searchUrl: 'https://www.zara.com/tr/tr/man-polo-shirts-l4403.html' },
      { type: 'Alt',       label: 'Chino Slim Pantolon',   brand: 'Koton',      brandSlug: 'koton',      searchUrl: 'https://www.koton.com/tr/erkek/kumas-pantolon' },
      { type: 'Ayakkabı',  label: 'Chelsea Boot',          brand: 'LC Waikiki', brandSlug: 'lc-waikiki', searchUrl: 'https://www.lcwaikiki.com/tr-TR/TR/c/Erkek-Bot' },
      { type: 'Dış Giyim', label: 'Tech Harrington Ceket', brand: 'Bershka',    brandSlug: 'bershka',    searchUrl: 'https://www.bershka.com/tr/erkek/dis-giyim-c1010193127.html' },
      { type: 'Aksesuar',  label: 'Minimalist Bileklik',   brand: 'New Look',   brandSlug: 'new-look',   searchUrl: 'https://www.newlook.com/shop/mens/accessories/jewellery' },
    ],
  },
  'mid-range': {
    id: 'mid-smart',
    styleProfile: 'smart',
    category: 'mid-range',
    title: 'Şehir İçi Stil Kombin',
    subtitle: 'Hem şık hem rahat, gün boyu mükemmel.',
    moodTag: 'Urban Chic',
    items: [
      { type: 'Üst',       label: 'Merino Wool Rollneck',  brand: 'Mango',          brandSlug: 'mango',          searchUrl: 'https://www.mango.com/tr/erkek/erkek-kazak-hırka/triko_99999999' },
      { type: 'Alt',       label: 'Slim Twill Chino',      brand: 'Lacoste',        brandSlug: 'lacoste',        searchUrl: 'https://www.lacoste.com/tr/lacoste/erkek/giyim/pantolonlar/' },
      { type: 'Ayakkabı',  label: 'Leather Derby',         brand: 'Tommy Hilfiger', brandSlug: 'tommy-hilfiger', searchUrl: 'https://www.tommy.com/tr/tr/men/shoes/oxford' },
      { type: 'Dış Giyim', label: 'Wool Overshirt',        brand: 'Diesel',         brandSlug: 'diesel',         searchUrl: 'https://www.diesel.com/tr/erkek/gomlekler/' },
      { type: 'Aksesuar',  label: 'Deri Cüzdan',           brand: 'Tommy Hilfiger', brandSlug: 'tommy-hilfiger', searchUrl: 'https://www.tommy.com/tr/tr/men/accessories/wallets' },
    ],
  },
  premium: {
    id: 'premium-smart',
    styleProfile: 'smart',
    category: 'premium',
    title: 'Old Money Günlük Şıklık',
    subtitle: 'Zamansız zarafet, logosu olmayan güç.',
    moodTag: 'Old Money',
    items: [
      { type: 'Üst',       label: 'Merino Turtleneck',       brand: 'Brunello Cucinelli', brandSlug: 'brunello-cucinelli', searchUrl: 'https://www.brunellocucinelli.com/en/men/knitwear' },
      { type: 'Alt',       label: 'Tailored Flannel Trouser', brand: 'Kiton',             brandSlug: 'kiton',             searchUrl: 'https://www.kiton.it/en/men/trousers' },
      { type: 'Ayakkabı',  label: 'Suede Penny Loafer',       brand: 'Berluti',           brandSlug: 'berluti',           searchUrl: 'https://www.berluti.com/en-tr/c/men-loafers' },
      { type: 'Dış Giyim', label: 'Cashmere Sports Jacket',   brand: 'Brunello Cucinelli', brandSlug: 'brunello-cucinelli', searchUrl: 'https://www.brunellocucinelli.com/en/men/jackets' },
      { type: 'Aksesuar',  label: 'Timepiece (Otomatik)',      brand: 'Patek Philippe',    brandSlug: 'patek-philippe',    searchUrl: 'https://www.patek.com/en/collection/men' },
    ],
  },
};

// ============================================================
//  Tüm outfit'leri birleştir
// ============================================================
export const ALL_OUTFITS: Outfit[] = [
  ...BUDGET_OUTFITS,
  ...MID_OUTFITS,
  ...PREMIUM_OUTFITS,
  SMART_UPGRADES.budget,
  SMART_UPGRADES['mid-range'],
  SMART_UPGRADES.premium,
];

export function getOutfits(category: Category, styleProfile: StyleProfile): Outfit[] {
  const primary = ALL_OUTFITS.find(o => o.category === category && o.styleProfile === styleProfile);
  const smart   = ALL_OUTFITS.find(o => o.category === category && o.styleProfile === 'smart');
  const results: Outfit[] = [];
  if (primary) results.push(primary);
  if (smart && smart.id !== primary?.id) results.push(smart);
  return results;
}

export function detectStyleProfile(selectedLabels: string[]): StyleProfile {
  const joined = selectedLabels.join(' ').toLowerCase();
  const sportySignals = ['sportif','eşofman','sneaker','dinamik','renkli','spor','sokak','kapüşonlu','jogger','athleisure','streetwear','tokyo','berlin'];
  const formalSignals = ['klasik','formal','takım','kumaş pantolon','blazer','kravat','oxford','ütü','ciddi','dress-code','yöneticilik','sartorial','bespoke','ömürlük','milano','londra'];
  const casualSignals = ['casual','denim','smart casual','rahat','günlük','tişört','minimalist','new york','hafif','keten','chino','polo'];
  let sportyScore = 0, formalScore = 0, casualScore = 0;
  for (const s of sportySignals) if (joined.includes(s)) sportyScore++;
  for (const s of formalSignals) if (joined.includes(s)) formalScore++;
  for (const s of casualSignals) if (joined.includes(s)) casualScore++;
  const max = Math.max(sportyScore, formalScore, casualScore);
  if (max === 0) return 'casual';
  if (sportyScore === max) return 'sporty';
  if (formalScore === max) return 'formal';
  return 'casual';
}
