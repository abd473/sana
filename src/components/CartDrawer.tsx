import {useEffect, useState, type FormEvent} from 'react';
import {X, Minus, Plus, Trash2, CheckCircle2, ArrowRight} from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  type Product,
} from '../data/products';
import {ResilientImage} from './ResilientImage';

export interface CartItem {
  key: string;
  product: Product;
  variantId: string;
  variantLabel: string;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

type DrawerStep = 'bag' | 'checkout' | 'confirmed';
type PaymentMethod = 'cod' | 'card';

interface OrderReceipt {
  orderNumber: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  paymentMethod: PaymentMethod;
  total: number;
  itemCount: number;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [formError, setFormError] = useState('');
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open && step === 'confirmed') {
      const timer = window.setTimeout(() => {
        setStep('bag');
        setReceipt(null);
      }, 200);
      return () => window.clearTimeout(timer);
    }
    if (open && items.length === 0 && step === 'checkout') {
      setStep('bag');
    }
  }, [open, items.length, step]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingFee = subtotal === 0 || remainingForFreeShipping === 0 ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shippingFee;
  const shippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !city.trim() || !address.trim()) {
      setFormError('يرجى تعبئة جميع الحقول المطلوبة لإتمام الطلب.');
      return;
    }
    setFormError('');
    const orderNumber = `SN-${Math.floor(1000 + Math.random() * 9000)}`;
    setReceipt({
      orderNumber,
      customerName: fullName.trim(),
      phone: phone.trim(),
      city: city.trim(),
      address: address.trim(),
      paymentMethod,
      total,
      itemCount: totalCount,
    });
    onClearCart();
    setStep('confirmed');
    setFullName('');
    setPhone('');
    setCity('');
    setAddress('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#171614]/50"
      role="dialog"
      aria-modal="true"
      aria-label="حقيبة التسوق"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-[440px] h-full bg-[#FAF9F7] border-r border-[rgba(23,22,20,0.1)] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="h-16 px-6 flex items-center justify-between border-b border-[rgba(23,22,20,0.09)] shrink-0">
          <div className="flex items-center gap-3">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="العودة إلى الحقيبة"
                className="w-9 h-9 inline-flex items-center justify-center hover:bg-[#F2F0EC] text-[#171614] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              </button>
            )}
            <h2 className="font-display text-[1.5rem] text-[#171614]">
              {step === 'bag' && `الحقيبة (${totalCount})`}
              {step === 'checkout' && 'تأكيد التوصيل'}
              {step === 'confirmed' && 'تم استلام طلبكِ'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق الحقيبة"
            className="w-10 h-10 inline-flex items-center justify-center hover:bg-[#F2F0EC] text-[#171614] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
          </button>
        </div>

        {/* Step 1: Bag Items */}
        {step === 'bag' && (
          <>
            {items.length > 0 && (
              <div className="px-6 py-3.5 bg-[#F2F0EC] border-b border-[rgba(23,22,20,0.08)]">
                <p className="text-[13px] text-[#3B3732] mb-2 tabular-nums">
                  {remainingForFreeShipping === 0
                    ? 'حصلتِ على شحن مجاني لهذا الطلب.'
                    : `أضيفي ${remainingForFreeShipping} ر.س إضافية للحصول على شحن مجاني.`}
                </p>
                <div className="w-full h-1 bg-[rgba(23,22,20,0.1)] overflow-hidden">
                  <div
                    className="h-full bg-[#5C2235] transition-transform duration-300 origin-right"
                    style={{transform: `scaleX(${shippingProgress / 100})`}}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <p className="font-display text-[1.5rem] text-[#171614] mb-2">
                    حقيبتكِ فارغة حالياً
                  </p>
                  <p className="text-[14px] text-[#5C5750] max-w-[260px] mb-6 leading-[1.6]">
                    اختاري مستحضراتكِ المفضلة من المجموعة لبدء روتينكِ اليومي.
                  </p>
                  <a
                    href="#collection"
                    onClick={onClose}
                    className="px-6 py-3 bg-[#171614] hover:bg-[#32302C] text-[#FAF9F7] text-[13px] font-medium transition-colors whitespace-nowrap"
                  >
                    تصفّحي المجموعة
                  </a>
                </div>
              ) : (
                <ul className="divide-y divide-[rgba(23,22,20,0.09)]">
                  {items.map((item) => {
                    const thumb =
                      item.product.image ?? item.product.bundleImages?.[0] ?? '';
                    return (
                      <li key={item.key} className="py-4 first:pt-0 flex gap-4">
                        <div className="w-20 h-20 bg-[#F2F0EC] shrink-0 overflow-hidden">
                          <ResilientImage
                            src={thumb}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h3 className="text-[14px] font-semibold text-[#171614] truncate">
                                {item.product.name}
                              </h3>
                              <p className="text-[12px] text-[#5C5750] mt-0.5 truncate">
                                {item.variantLabel}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.key)}
                              aria-label={`إزالة ${item.product.name}`}
                              className="p-1.5 text-[#6E685F] hover:text-[#5C2235] transition-colors cursor-pointer shrink-0"
                            >
                              <Trash2 className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between mt-3">
                            <div className="inline-flex items-center border border-[rgba(23,22,20,0.14)]">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.key, -1)}
                                aria-label="تقليل الكمية"
                                className="w-8 h-8 inline-flex items-center justify-center hover:bg-[#F2F0EC] cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
                              </button>
                              <span className="w-8 text-center text-[13px] tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.key, 1)}
                                aria-label="زيادة الكمية"
                                className="w-8 h-8 inline-flex items-center justify-center hover:bg-[#F2F0EC] cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
                              </button>
                            </div>
                            <span className="text-[14px] font-semibold text-[#171614] tabular-nums">
                              {item.product.price * item.quantity} ر.س
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-[rgba(23,22,20,0.09)] bg-[#FAF9F7] space-y-3 shrink-0">
                <div className="flex items-center justify-between text-[14px] text-[#5C5750]">
                  <span>المجموع الفرعي</span>
                  <span className="tabular-nums text-[#171614]">{subtotal} ر.س</span>
                </div>
                <div className="flex items-center justify-between text-[14px] text-[#5C5750]">
                  <span>رسوم التوصيل</span>
                  <span className="tabular-nums text-[#171614]">
                    {shippingFee === 0 ? 'مجاني' : `${shippingFee} ر.س`}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[16px] font-semibold text-[#171614] pt-3 border-t border-[rgba(23,22,20,0.09)]">
                  <span>الإجمالي</span>
                  <span className="tabular-nums">{total} ر.س</span>
                </div>
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full min-h-[48px] mt-2 bg-[#5C2235] hover:bg-[#471828] text-[#FAF9F7] text-[14px] font-medium transition-colors duration-150 cursor-pointer"
                >
                  متابعة إتمام الطلب
                </button>
              </div>
            )}
          </>
        )}

        {/* Step 2: Delivery & Payment Confirmation */}
        {step === 'checkout' && (
          <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              <div className="p-4 bg-[#F2F0EC] flex items-center justify-between text-[14px]">
                <span className="text-[#5C5750]">
                  الإجمالي ({totalCount} {totalCount === 1 ? 'منتج' : 'منتجات'})
                </span>
                <span className="font-semibold text-[#171614] tabular-nums">{total} ر.س</span>
              </div>

              <div className="space-y-4">
                <div>
                  <label htmlFor="checkout-name" className="block text-[13px] font-medium text-[#171614] mb-1.5">
                    الاسم الكامل
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="مثال: سارة الأحمد"
                    className="w-full h-11 px-3.5 bg-white border border-[rgba(23,22,20,0.16)] text-[14px] text-[#171614] placeholder:text-[#8E8780]"
                  />
                </div>

                <div>
                  <label htmlFor="checkout-phone" className="block text-[13px] font-medium text-[#171614] mb-1.5">
                    رقم الجوال
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+966 5X XXX XXXX"
                    className="w-full h-11 px-3.5 bg-white border border-[rgba(23,22,20,0.16)] text-[14px] text-[#171614] text-right placeholder:text-[#8E8780] tabular-nums"
                  />
                </div>

                <div>
                  <label htmlFor="checkout-city" className="block text-[13px] font-medium text-[#171614] mb-1.5">
                    المدينة
                  </label>
                  <input
                    id="checkout-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="مثال: الرياض"
                    className="w-full h-11 px-3.5 bg-white border border-[rgba(23,22,20,0.16)] text-[14px] text-[#171614] placeholder:text-[#8E8780]"
                  />
                </div>

                <div>
                  <label htmlFor="checkout-address" className="block text-[13px] font-medium text-[#171614] mb-1.5">
                    الحي والشارع
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="اسم الحي، الشارع، رقم المبنى"
                    className="w-full h-11 px-3.5 bg-white border border-[rgba(23,22,20,0.16)] text-[14px] text-[#171614] placeholder:text-[#8E8780]"
                  />
                </div>
              </div>

              <div className="pt-2">
                <span className="block text-[13px] font-medium text-[#171614] mb-2.5">
                  طريقة الدفع
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    aria-pressed={paymentMethod === 'cod'}
                    className={`min-h-[44px] px-3 py-2 text-[13px] border transition-colors cursor-pointer whitespace-nowrap ${
                      paymentMethod === 'cod'
                        ? 'border-[#5C2235] bg-[#F6EEF1] text-[#171614] font-medium'
                        : 'border-[rgba(23,22,20,0.16)] text-[#5C5750] hover:border-[#171614]'
                    }`}
                  >
                    الدفع عند الاستلام
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    aria-pressed={paymentMethod === 'card'}
                    className={`min-h-[44px] px-3 py-2 text-[13px] border transition-colors cursor-pointer whitespace-nowrap ${
                      paymentMethod === 'card'
                        ? 'border-[#5C2235] bg-[#F6EEF1] text-[#171614] font-medium'
                        : 'border-[rgba(23,22,20,0.16)] text-[#5C5750] hover:border-[#171614]'
                    }`}
                  >
                    بطاقة مدى / ائتمان
                  </button>
                </div>
                <p className="text-[12px] text-[#5C5750] mt-2 leading-[1.6]">
                  {paymentMethod === 'cod'
                    ? 'ادفعي نقداً أو عبر الشبكة لمندوب التوصيل عند استلام الشحنة.'
                    : 'نموذج طلب تجريبي: سيصلكِ رابط الدفع الآمن عبر رسالة نصية عند التأكيد.'}
                </p>
              </div>

              {formError && (
                <p role="alert" className="text-[13px] text-[#7A1F2B] bg-[#FAF0F1] px-3.5 py-2.5 border border-[#7A1F2B]/20">
                  {formError}
                </p>
              )}
            </div>

            <div className="p-6 border-t border-[rgba(23,22,20,0.09)] shrink-0">
              <button
                type="submit"
                className="w-full min-h-[48px] bg-[#5C2235] hover:bg-[#471828] text-[#FAF9F7] text-[14px] font-medium transition-colors duration-150 cursor-pointer tabular-nums"
              >
                تأكيد الطلب — {total} ر.س
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Confirmation Receipt */}
        {step === 'confirmed' && receipt && (
          <div className="flex-1 overflow-y-auto px-6 py-10 flex flex-col justify-between">
            <div>
              <CheckCircle2
                className="w-9 h-9 text-[#5C2235] stroke-[1.5] mb-5"
                aria-hidden="true"
              />
              <p className="text-[13px] text-[#5C5750] mb-1 tabular-nums">
                رقم الطلب {receipt.orderNumber}
              </p>
              <h3 className="font-display text-[1.85rem] leading-tight text-[#171614] mb-3">
                شكراً لكِ، {receipt.customerName}
              </h3>
              <p className="text-[14px] leading-[1.7] text-[#5C5750] mb-6">
                تم تسجيل طلبكِ بنجاح وهو الآن قيد التجهيز. سيتواصل معكِ فريق التوصيل خلال 24 ساعة لتأكيد الموعد.
              </p>

              <dl className="divide-y divide-[rgba(23,22,20,0.09)] border-y border-[rgba(23,22,20,0.09)] text-[14px]">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#5C5750]">عدد المنتجات</dt>
                  <dd className="text-[#171614] tabular-nums">{receipt.itemCount}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#5C5750]">طريقة الدفع</dt>
                  <dd className="text-[#171614]">
                    {receipt.paymentMethod === 'cod'
                      ? 'الدفع عند الاستلام'
                      : 'بطاقة مدى / ائتمان'}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-[#5C5750]">عنوان التوصيل</dt>
                  <dd className="text-[#171614] text-left">
                    {receipt.city} — {receipt.address}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4 font-semibold">
                  <dt className="text-[#171614]">الإجمالي</dt>
                  <dd className="text-[#171614] tabular-nums">{receipt.total} ر.س</dd>
                </div>
              </dl>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full min-h-[48px] mt-8 bg-[#171614] hover:bg-[#32302C] text-[#FAF9F7] text-[14px] font-medium transition-colors cursor-pointer"
            >
              العودة إلى المتجر
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
