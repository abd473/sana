import {useEffect, useMemo, useState, type FormEvent} from 'react';
import {ArrowLeft, Plus, Check} from 'lucide-react';
import {
  CLINICAL_METRICS,
  FORMULATION_PILLARS,
  FREE_SHIPPING_THRESHOLD,
  HERO_IMAGE,
  PRODUCTS,
  TESTIMONIALS,
  WHATSAPP_DISPLAY_NUMBER,
  getWhatsAppUrl,
  type Product,
  type ProductCategory,
} from './data/products';
import {Header} from './components/Header';
import {ResilientImage} from './components/ResilientImage';
import {ProductModal} from './components/ProductModal';
import {CartDrawer, type CartItem} from './components/CartDrawer';
import {FloatingWhatsAppButton, WhatsAppIcon} from './components/WhatsAppButton';

const CART_STORAGE_KEY = 'sana_cosmetics_cart_v1';

const CATEGORY_TABS: {id: ProductCategory; label: string}[] = [
  {id: 'all', label: 'الكل'},
  {id: 'skincare', label: 'العناية بالبشرة'},
  {id: 'makeup', label: 'المكياج'},
];

const TRUST_STRIP = [
  {title: 'شحن مجاني', detail: `للطلبات فوق ${FREE_SHIPPING_THRESHOLD} ر.س`},
  {title: '98% مكونات طبيعية', detail: 'تركيبات نباتية موثّقة'},
  {title: 'الدفع عند الاستلام', detail: 'أو عبر بطاقة مدى والائتمان'},
  {title: 'استبدال مرن', detail: 'خلال 14 يوماً من الاستلام'},
];

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Array<{
      productId: string;
      variantId: string;
      quantity: number;
    }>;
    if (!Array.isArray(parsed)) return [];
    const hydrated: CartItem[] = [];
    for (const entry of parsed) {
      const product = PRODUCTS.find((p) => p.id === entry.productId);
      if (!product) continue;
      const variant =
        product.variants.find((v) => v.id === entry.variantId) ?? product.variants[0];
      if (!variant || entry.quantity < 1) continue;
      hydrated.push({
        key: `${product.id}:${variant.id}`,
        product,
        variantId: variant.id,
        variantLabel: variant.label,
        quantity: Math.min(20, Math.floor(entry.quantity)),
      });
    }
    return hydrated;
  } catch {
    return [];
  }
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>(() => loadInitialCart());
  const [cartOpen, setCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'subscribed' | 'error'>('idle');

  useEffect(() => {
    try {
      const serialized = cartItems.map((item) => ({
        productId: item.product.id,
        variantId: item.variantId,
        quantity: item.quantity,
      }));
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(serialized));
    } catch {
      // Ignore storage quota or privacy-mode errors
    }
  }, [cartItems]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const handleAddToCart = (product: Product, variantId: string, quantity = 1) => {
    const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
    const key = `${product.id}:${variant.id}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? {...item, quantity: Math.min(20, item.quantity + quantity)} : item
        );
      }
      return [
        ...prev,
        {
          key,
          product,
          variantId: variant.id,
          variantLabel: variant.label,
          quantity,
        },
      ];
    });
    setToastMessage(`تمت إضافة «${product.name}» إلى الحقيبة`);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.key === key ? {...item, quantity: item.quantity + delta} : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!trimmed || !trimmed.includes('@') || !trimmed.includes('.')) {
      setNewsletterStatus('error');
      return;
    }
    setNewsletterStatus('subscribed');
    setNewsletterEmail('');
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAF9F7] text-[#171614]">
      <Header cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

      <main className="flex-1">
        {/* Section 1: Storefront Hero */}
        <section className="border-b border-[rgba(23,22,20,0.09)]">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-10 sm:py-14 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Editorial Copy Column */}
              <div className="lg:col-span-5 flex flex-col justify-center py-2">
                <p className="text-[13px] text-[#5C2235] font-medium mb-4">
                  مجموعة ربيع 2026 · تركيبات نباتية نقية
                </p>
                <h1 className="font-display text-[clamp(2.5rem,4.4vw,4rem)] leading-[1.18] text-[#171614] mb-5 max-w-[14ch]">
                  إشراقة هادئة تبدأ من نقاء المكونات
                </h1>
                <p className="text-[16px] leading-[1.75] text-[#5C5750] max-w-[42ch] mb-8">
                  مستحضرات تجميل وعناية بالبشرة مصاغة بخلاصات نباتية مختارة وأصباغ معدنية ناعمة، لتمنحكِ روتيناً يومياً متوازناً يظهر جمال بشرتكِ الطبيعي.
                </p>
                <div className="flex flex-wrap items-center gap-6">
                  <a
                    href="#collection"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 min-h-[48px] bg-[#5C2235] hover:bg-[#471828] text-[#FAF9F7] text-[14px] font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <span>تسوقي المجموعة</span>
                    <ArrowLeft className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
                  </a>
                  <a
                    href="#formulation"
                    className="py-2 text-[14px] font-medium text-[#171614] border-b border-[#171614]/35 hover:border-[#5C2235] hover:text-[#5C2235] transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    تعرفي على التركيبة
                  </a>
                </div>
              </div>

              {/* Campaign Image Column */}
              <div className="lg:col-span-7 bg-[#F2F0EC] overflow-hidden">
                <ResilientImage
                  src={HERO_IMAGE}
                  alt="مجموعة مستحضرات سَنا: سيروم الإشراقة وكريم الترميم وأحمر الشفاه المخملي على حجر الترافرتين"
                  loading="eager"
                  className="w-full h-full object-cover aspect-[4/3] lg:aspect-auto lg:min-h-[480px]"
                />
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Trust Strip below Hero Split */}
          <div className="border-t border-[rgba(23,22,20,0.09)]">
            <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
              <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-[rgba(23,22,20,0.09)]">
                {TRUST_STRIP.map((item, idx) => (
                  <div
                    key={item.title}
                    className={`py-5 sm:py-6 flex flex-col gap-0.5 ${
                      idx % 2 === 1 ? 'pr-5 sm:pr-8 lg:pr-8' : 'lg:pr-0'
                    } ${idx > 0 ? 'lg:border-r lg:border-[rgba(23,22,20,0.09)] lg:pr-8' : ''} ${
                      idx < 2 ? 'lg:pl-6' : 'lg:pl-0'
                    }`}
                  >
                    <span className="text-[14px] font-semibold text-[#171614] tabular-nums">
                      {item.title}
                    </span>
                    <span className="text-[13px] text-[#5C5750]">{item.detail}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Featured Collection */}
        <section id="collection" className="scroll-mt-16 py-16 sm:py-20 lg:py-24">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
              <div>
                <h2 className="font-display text-[clamp(2rem,3vw,2.75rem)] leading-tight text-[#171614] mb-2">
                  المجموعة المختارة
                </h2>
                <p className="text-[15px] text-[#5C5750] max-w-[46ch]">
                  ست تركيبات أساسية للعناية بالبشرة والمكياج اليومي، مختبرة بعناية ومصنوعة في دفعات صغيرة.
                </p>
              </div>

              {/* Interactive Segmented Category Filter */}
              <div
                role="tablist"
                aria-label="تصفية المنتجات حسب الفئة"
                className="inline-flex items-center p-1 bg-[#F2F0EC] border border-[rgba(23,22,20,0.08)] rounded-sm self-start sm:self-auto shrink-0"
              >
                {CATEGORY_TABS.map((tab) => {
                  const isActive = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(tab.id)}
                      className={`px-4 py-2 min-h-[38px] text-[13px] font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#FFFFFF] text-[#171614] shadow-xs'
                          : 'text-[#5C5750] hover:text-[#171614]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3-Column Product Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
              {filteredProducts.map((product) => (
                <article key={product.id} className="group flex flex-col">
                  {/* Product Visual */}
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="relative w-full aspect-[4/3] bg-[#F2F0EC] overflow-hidden mb-4 text-right cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5C2235]"
                    aria-label={`عرض تفاصيل ${product.name}`}
                  >
                    {product.bundleImages && product.bundleImages.length === 3 ? (
                      <div className="grid grid-cols-3 gap-1 w-full h-full p-2 transition-transform duration-300 group-hover:scale-[1.02]">
                        {product.bundleImages.map((src, i) => (
                          <div key={src} className="w-full h-full overflow-hidden bg-[#EAE7E1]">
                            <ResilientImage
                              src={src}
                              alt={`${product.name} — قطعة ${i + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <ResilientImage
                        src={product.image ?? ''}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    )}
                  </button>

                  {/* Product Metadata & Actions (Identical field order across all cards) */}
                  <div className="flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-[12px] text-[#5C5750] mb-1.5">
                      <span>{product.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.volume}</span>
                      {product.note && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#5C2235] font-medium">{product.note}</span>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="text-right cursor-pointer"
                    >
                      <h3 className="text-[17px] font-semibold text-[#171614] group-hover:text-[#5C2235] transition-colors duration-150 mb-1">
                        {product.name}
                      </h3>
                    </button>

                    <p className="text-[14px] text-[#5C5750] leading-[1.6] mb-4 line-clamp-2">
                      {product.subtitle}
                    </p>

                    <div className="mt-auto pt-3.5 border-t border-[rgba(23,22,20,0.09)] flex items-center justify-between gap-4">
                      <div className="flex items-baseline gap-2">
                        <span className="text-[16px] font-semibold text-[#171614] tabular-nums">
                          {product.price} ر.س
                        </span>
                        {product.compareAtPrice && (
                          <span className="text-[13px] text-[#6E685F] line-through tabular-nums">
                            {product.compareAtPrice} ر.س
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddToCart(product, product.variants[0].id, 1)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-[13px] font-medium text-[#171614] hover:text-[#FAF9F7] bg-transparent hover:bg-[#5C2235] border border-[rgba(23,22,20,0.2)] hover:border-[#5C2235] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5 stroke-[2]" aria-hidden="true" />
                        <span>أضيفي للحقيبة</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Story, Craftsmanship & Adjacent Social Proof */}
        <section
          id="formulation"
          className="scroll-mt-16 bg-[#F2F0EC] border-y border-[rgba(23,22,20,0.09)] py-16 sm:py-20 lg:py-24"
        >
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              {/* Philosophy Intro + Quantitative Proof */}
              <div className="lg:col-span-5">
                <h2 className="font-display text-[clamp(2rem,3vw,2.75rem)] leading-tight text-[#171614] mb-4">
                  مصممة لصحة بشرتكِ قبل زينتها
                </h2>
                <p className="text-[15px] leading-[1.75] text-[#5C5750] mb-10 max-w-[44ch]">
                  في مختبر سَنا نعمل مع أخصائيي كيمياء تجميلية لتطوير تركيبات قليلة المكونات وعالية الفاعلية. كل منتج يُطلق بعد اختبار فعلي للثبات واللطف على البشرة الحساسة.
                </p>

                <dl className="grid grid-cols-3 gap-5 pt-6 border-t border-[rgba(23,22,20,0.12)]">
                  {CLINICAL_METRICS.map((metric) => (
                    <div key={metric.label}>
                      <dt className="sr-only">{metric.label}</dt>
                      <dd className="font-display text-[2.25rem] leading-none text-[#5C2235] tabular-nums mb-2">
                        {metric.value}
                      </dd>
                      <p className="text-[12px] leading-[1.55] text-[#5C5750]">{metric.label}</p>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Editorial Numbered Formulation Pillars */}
              <div className="lg:col-span-7 divide-y divide-[rgba(23,22,20,0.12)] border-t border-[rgba(23,22,20,0.12)] lg:border-t-0">
                {FORMULATION_PILLARS.map((pillar) => (
                  <div key={pillar.number} className="py-6 first:lg:pt-0 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
                    <span className="sm:col-span-2 font-display text-[1.5rem] leading-tight text-[#5C2235] tabular-nums">
                      {pillar.number}
                    </span>
                    <div className="sm:col-span-10">
                      <h3 className="text-[17px] font-semibold text-[#171614] mb-1.5">
                        {pillar.title}
                      </h3>
                      <p className="text-[14px] leading-[1.75] text-[#5C5750] max-w-[56ch]">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Adjacent Attributable Customer Testimonials */}
            <div
              id="reviews"
              className="scroll-mt-20 mt-16 sm:mt-20 pt-12 sm:pt-14 border-t border-[rgba(23,22,20,0.12)]"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-10">
                <h2 className="font-display text-[clamp(1.75rem,2.6vw,2.25rem)] text-[#171614]">
                  تجارب عميلاتنا
                </h2>
                <p className="text-[13px] text-[#5C5750]">
                  آراء موثقة بعد استخدام لمدة 14 إلى 30 يوماً
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
                {TESTIMONIALS.map((item) => (
                  <figure key={item.name} className="flex flex-col justify-between">
                    <blockquote className="text-[15px] leading-[1.8] text-[#171614] mb-5">
                      «{item.quote}»
                    </blockquote>
                    <figcaption className="text-[13px] text-[#5C5750] pt-3 border-t border-[rgba(23,22,20,0.1)]">
                      <span className="font-semibold text-[#171614]">{item.name}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{item.role}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer & Newsletter */}
      <footer id="contact" className="scroll-mt-16 bg-[#FAF9F7] pt-14 sm:pt-16 pb-10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[rgba(23,22,20,0.09)]">
            <div className="md:col-span-4">
              <a
                href="#top"
                className="font-display text-[2rem] leading-none font-bold text-[#171614] inline-block mb-3"
              >
                سَنا
              </a>
              <p className="text-[14px] leading-[1.7] text-[#5C5750] max-w-[32ch]">
                دار مستقلة لمستحضرات التجميل والعناية اليومية بالبشرة بتركيبات نباتية نقية وتغليف مستدام.
              </p>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-[13px] font-semibold text-[#171614] mb-3.5">تصفّحي</h3>
              <ul className="space-y-2.5 text-[14px] text-[#5C5750]">
                <li>
                  <a href="#collection" className="hover:text-[#171614] transition-colors">
                    المجموعة
                  </a>
                </li>
                <li>
                  <a href="#formulation" className="hover:text-[#171614] transition-colors">
                    التركيبة
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-[#171614] transition-colors">
                    آراء العميلات
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setCartOpen(true)}
                    className="hover:text-[#171614] transition-colors cursor-pointer"
                  >
                    حقيبة التسوق
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-[13px] font-semibold text-[#171614] mb-3.5">التواصل</h3>
              <ul className="space-y-2.5 text-[14px] text-[#5C5750]">
                <li>
                  <a href="mailto:hello@sana-beauty.example" className="hover:text-[#171614] transition-colors">
                    hello@sana-beauty.example
                  </a>
                </li>
                <li>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#1D6B45] transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#1D6B45] shrink-0" />
                    <span dir="ltr" className="tabular-nums">
                      {WHATSAPP_DISPLAY_NUMBER}
                    </span>
                  </a>
                </li>
                <li>الأحد – الخميس، 9ص – 6م</li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-[13px] font-semibold text-[#171614] mb-2">
                النشرة البريدية
              </h3>
              <p className="text-[13px] text-[#5C5750] leading-[1.6] mb-3.5">
                اشتركي ليصلكِ موعد إطلاق التركيبات الجديدة وملاحظات العناية الموسمية.
              </p>
              {newsletterStatus === 'subscribed' ? (
                <div className="inline-flex items-center gap-2 text-[13px] text-[#5C2235] font-medium py-2.5">
                  <Check className="w-4 h-4 stroke-[2]" aria-hidden="true" />
                  <span>شكراً لاشتراككِ، تم تسجيل بريدكِ الإلكتروني بنجاح.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2">
                  <label htmlFor="newsletter-email" className="sr-only">
                    البريد الإلكتروني
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value);
                      if (newsletterStatus === 'error') setNewsletterStatus('idle');
                    }}
                    placeholder="بريدكِ الإلكتروني"
                    className="flex-1 min-w-0 h-11 px-3.5 bg-white border border-[rgba(23,22,20,0.16)] rounded-sm text-[14px] text-[#171614] placeholder:text-[#8E8780]"
                  />
                  <button
                    type="submit"
                    className="h-11 px-5 bg-[#171614] hover:bg-[#5C2235] text-[#FAF9F7] text-[13px] font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    اشتراك
                  </button>
                </form>
              )}
              {newsletterStatus === 'error' && (
                <p role="alert" className="text-[12px] text-[#7A1F2B] mt-2">
                  يرجى إدخال بريد إلكتروني صحيح.
                </p>
              )}
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-[#6E685F]">
            <p>© 2026 سَنا لمستحضرات التجميل. جميع الحقوق محفوظة.</p>
            <p>الرياض · الشحن متاح لجميع مدن المملكة والخليج</p>
          </div>
        </div>
      </footer>

      {/* Toast Notification on Quick Add */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-6 z-50 bg-[#171614] text-[#FAF9F7] px-5 py-3.5 text-[13px] font-medium flex items-center gap-3 shadow-md"
        >
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setCartOpen(true);
            }}
            className="text-[#FAF9F7] underline underline-offset-4 hover:opacity-80 whitespace-nowrap shrink-0 cursor-pointer"
          >
            عرض الحقيبة
          </button>
        </div>
      )}

      {/* Product Detail Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Slide-Over Cart & Checkout Drawer */}
      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
      {/* Floating WhatsApp Messaging Button */}
      {!cartOpen && !selectedProduct && <FloatingWhatsAppButton />}
    </div>
  );
}
