export type ProductCategory = 'all' | 'skincare' | 'makeup';

export interface ProductVariant {
  id: string;
  label: string;
  swatch?: string;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  subtitle: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  volume: string;
  note?: string;
  inStock: boolean;
  image?: string;
  bundleImages?: string[];
  ingredients: string[];
  howToUse: string;
  variants: ProductVariant[];
}

export const HERO_IMAGE = '/src/assets/images/hero_cosmetics_campaign_1797949381882.jpg';

export const FREE_SHIPPING_THRESHOLD = 250;
export const STANDARD_SHIPPING_FEE = 25;

export const WHATSAPP_NUMBER = '966114002890';
export const WHATSAPP_DISPLAY_NUMBER = '+966 11 400 2890';
export function getWhatsAppUrl(message = 'مرحباً، أود الاستفسار عن منتجات سَنا.') {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const PRODUCTS: Product[] = [
  {
    id: 'radiance-serum',
    name: 'سيروم الإشراقة النباتي',
    category: 'skincare',
    categoryLabel: 'العناية بالبشرة',
    subtitle: 'فيتامين سي مستقر مع مستخلص الورد الدمشقي',
    description:
      'تركيبة مركزة سريعة الامتصاص توحّد لون البشرة وتمنحها إشراقة متوازنة دون أن تترك أثراً دهنياً. خُلطت بزيت التين الشوكي المعصور على البارد لدعم مرونة الجلد ومقاومة علامات الإجهاد اليومي.',
    price: 220,
    volume: '30 مل',
    note: 'الأكثر طلباً',
    inStock: true,
    image: '/src/assets/images/product_radiance_serum_1797949385956.jpg',
    ingredients: [
      'فيتامين سي مستقر 12%',
      'ماء الورد الدمشقي المقطّر',
      'زيت بذور التين الشوكي',
      'حمض الهيالورونيك النباتي',
    ],
    howToUse: 'ضعي 3 إلى 4 قطرات صباحاً ومساءً على بشرة نظيفة ورطبة قليلاً قبل المرطب.',
    variants: [
      {id: '30ml', label: '30 مل — قياسي'},
      {id: '50ml', label: '50 مل — حجم اقتصادي'},
    ],
  },
  {
    id: 'barrier-cream',
    name: 'كريم الترميم المخملي',
    category: 'skincare',
    categoryLabel: 'العناية بالبشرة',
    subtitle: 'سيراميد نباتي وزبدة الشيا البيضاء المخفوقة',
    description:
      'مرطب غني وخفيف الوزن في آن واحد، صُمّم لتقوية الحاجز الطبيعي للبشرة الجافة والحساسة. يذوب فوراً عند ملامسة الجلد ليمنح ترطيباً متواصلاً وراحة ملموسة طوال اليوم.',
    price: 195,
    volume: '50 مل',
    inStock: true,
    image: '/src/assets/images/product_barrier_cream_1797949385668.jpg',
    ingredients: [
      'مركب السيراميد النباتي',
      'زبدة الشيا غير المكررة',
      'السكوالين المشتق من الزيتون',
      'مستخلص الشوفان المهدئ',
    ],
    howToUse: 'وزّعي كمية بحجم حبة اللوز بلطف على الوجه والرقبة كخطوة أخيرة في روتينكِ.',
    variants: [
      {id: '50ml', label: '50 مل — عبوة خزفية'},
      {id: 'refill', label: '50 مل — عبوة إعادة تعبئة'},
    ],
  },
  {
    id: 'skin-tint',
    name: 'تينت البشرة الحريري',
    category: 'makeup',
    categoryLabel: 'المكياج',
    subtitle: 'تغطية خفيفة متجانسة بلمسة مضيئة طبيعية',
    description:
      'كريم أساس سائل بقوام مصل ناعم يتكيّف مع ملمس البشرة ليخفي الاحمرار والبهتان دون تكتّل أو إغلاق للمسام. مثالي للإطلالة اليومية النظيفة والمنعشة.',
    price: 185,
    volume: '30 مل',
    inStock: true,
    image: '/src/assets/images/product_skin_tint_1797949384111.jpg',
    ingredients: [
      'نياسيناميد 2%',
      'أصباغ معدنية نقية',
      'مستخلص البابونج الأزرق',
      'جلسرين نباتي مرطب',
    ],
    howToUse: 'رجّي العبوة جيداً ثم ادمجي بضع قطرات بأطراف الأصابع أو بإسفنجة رطبة.',
    variants: [
      {id: 'sand-01', label: 'رملي فاتح 01', swatch: '#E5CBB0'},
      {id: 'wheat-02', label: 'حنطي دافئ 02', swatch: '#D6B18F'},
      {id: 'honey-03', label: 'عسلي متوازن 03', swatch: '#BC8E6A'},
      {id: 'amber-04', label: 'كهرماني غني 04', swatch: '#926748'},
    ],
  },
  {
    id: 'rose-blush',
    name: 'أحمر الخدود المعدني',
    category: 'makeup',
    categoryLabel: 'المكياج',
    subtitle: 'بودرة ساتانية ناعمة قابلة للتدريج والدمج',
    description:
      'مسحوق معدني مطحون بدقة فائقة يمنح الخدود دفئاً صحياً طبيعياً يدوم ساعات طويلة دون بهتان أو إبراز لمسام البشرة. عبوة مدمجة مزوّدة بمرآة داخلية.',
    price: 145,
    volume: '6 جم',
    inStock: true,
    image: '/src/assets/images/product_rose_blush_1797949383863.jpg',
    ingredients: [
      'معادن طبيعية خالية من التلك',
      'زيت الجوجوبا للتماسك الحريري',
      'فيتامين هـ المضاد للأكسدة',
    ],
    howToUse: 'ربّتي بالفرشاة على وجنتيكِ واسحبي اللون بخفة نحو الصدغين.',
    variants: [
      {id: 'dusty-rose', label: 'ورد خافت', swatch: '#C98A8B'},
      {id: 'fig-petal', label: 'بتلات التين', swatch: '#A8626E'},
      {id: 'warm-apricot', label: 'مشمشي هادئ', swatch: '#CE8C72'},
    ],
  },
  {
    id: 'velvet-lipstick',
    name: 'أحمر الشفاه المخملي',
    category: 'makeup',
    categoryLabel: 'المكياج',
    subtitle: 'لون غني غير لامع بترطيب زيت الأرغان',
    description:
      'صباغ مركّز يمنح تغطية كاملة من التمريرة الأولى مع إحساس خفيف كالحرير لا يجفف الشفاه. يأتي في عبوة معدنية أنيقة قابلة لإعادة الاستخدام.',
    price: 160,
    volume: '3.5 جم',
    note: 'إصدار محدود',
    inStock: true,
    image: '/src/assets/images/product_velvet_lipstick_1797949383567.jpg',
    ingredients: [
      'زيت الأرغان العضوي',
      'شمع الكانديليا النباتي',
      'زبدة الكاكاو المرطبة',
      'أصباغ أكاسيد معدنية نقية',
    ],
    howToUse: 'مرّريه مباشرة على شفاه مرطبة، أو ربّتي بطبقة خفيفة لإطلالة طبيعية مموّهة.',
    variants: [
      {id: 'deep-plum', label: 'توت عميق', swatch: '#5C2235'},
      {id: 'rosewood', label: 'خشب الورد', swatch: '#8D4952'},
      {id: 'soft-nude', label: 'نود دافئ', swatch: '#A66F66'},
    ],
  },
  {
    id: 'daily-ritual-set',
    name: 'مجموعة الروتين اليومي',
    category: 'skincare',
    categoryLabel: 'العناية بالبشرة',
    subtitle: 'سيروم الإشراقة وكريم الترميم وأحمر الشفاه',
    description:
      'ثلاث قطع أساسية متكاملة تغنيكِ عن تعقيد الطبقات المتعددة: سيروم يجدّد الإشراقة، وكريم يحمي الحاجز الجلدي، وأحمر شفاه مخملي بلمسة فورية أنيقة. مثالية كهدية أو لبداية متوازنة مع سَنا.',
    price: 490,
    compareAtPrice: 575,
    volume: '3 قطع',
    note: 'توفير 15%',
    inStock: true,
    bundleImages: [
      '/src/assets/images/product_radiance_serum_1797949385956.jpg',
      '/src/assets/images/product_barrier_cream_1797949385668.jpg',
      '/src/assets/images/product_velvet_lipstick_1797949383567.jpg',
    ],
    ingredients: [
      'سيروم الإشراقة النباتي (30 مل)',
      'كريم الترميم المخملي (50 مل)',
      'أحمر الشفاه المخملي (توت عميق)',
    ],
    howToUse: 'ابدئي بالسيروم صباحاً ومساءً، ثبّتيه بكريم الترميم، وأكملي إطلالتكِ بأحمر الشفاه.',
    variants: [
      {id: 'set-plum', label: 'مع درجة توت عميق', swatch: '#5C2235'},
      {id: 'set-rosewood', label: 'مع درجة خشب الورد', swatch: '#8D4952'},
      {id: 'set-nude', label: 'مع درجة نود دافئ', swatch: '#A66F66'},
    ],
  },
];

export const FORMULATION_PILLARS = [
  {
    number: '01.',
    title: 'خلاصات نباتية نقية بلا حشو',
    detail:
      'نستبدل الماء المكرّر والسيليكون الثقيل بمقطّر الورد الدمشقي والسكوالين النباتي، مع تركيز فعّال ومُعلن لكل مكون نشط على العبوة.',
  },
  {
    number: '02.',
    title: 'اختبارات أمان للبشرة الحساسة',
    detail:
      'تخضع جميع تركيباتنا لفحص أطباء الجلدية وتخلو تماماً من العطور الاصطناعية والبارابين والزيوت المعدنية، لتناسب الاستخدام اليومي طويل الأمد.',
  },
  {
    number: '03.',
    title: 'عبوات زجاجية وخزفية قابلة لإعادة التعبئة',
    detail:
      'صُمّمت عبواتنا لتحفظ استقرار الفيتامينات بعيداً عن الضوء وتقلل استهلاك البلاستيك عبر عبوات إعادة التعبئة المخفضة.',
  },
];

export const CLINICAL_METRICS = [
  {
    value: '98%',
    label: 'مكونات ذات أصل طبيعي موثّق في كامل المجموعة',
  },
  {
    value: '92%',
    label: 'لاحظن تحسناً ملموساً في ترطيب البشرة خلال 14 يوماً',
  },
  {
    value: '28',
    label: 'يوماً مدة اختبار الثبات والأمان لدى عيادة مستقلة',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'كنت أعاني من جفاف وتقشر حول الأنف كل شتاء. بعد أسبوعين من دمج سيروم الإشراقة مع كريم الترميم، اختفى الشد تماماً وأصبحت بشرتي أهدأ قبل وضع المكياج.',
    name: 'ريم العتيبي',
    role: 'مصممة داخلية · الرياض',
  },
  {
    quote:
      'أحمر الشفاه بلون التوت العميق هو أول تركيبة مطفية لا تجفف شفتيّ خلال يوم عمل طويل. لونها متوازن ويناسب النهار كما المساء.',
    name: 'نورة الحسن',
    role: 'مهندسة معمارية · دبي',
  },
  {
    quote:
      'أحببت خفة تينت البشرة؛ يوحّد اللون بشكل طبيعي جداً دون أن يخفي ملامح البشرة أو يتجمع في الخطوط الدقيقة حتى مع الرطوبة.',
    name: 'ليلى المنصور',
    role: 'محررة ثقافية · عمّان',
  },
];
