import {useEffect, useState} from 'react';
import {X, Minus, Plus, Check} from 'lucide-react';
import type {Product} from '../data/products';
import {ResilientImage} from './ResilientImage';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, variantId: string, quantity: number) => void;
}

export function ProductModal({product, onClose, onAddToCart}: ProductModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0]?.id ?? '');
      setQuantity(1);
      setAddedFeedback(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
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
  }, [product, onClose]);

  if (!product) return null;

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const handleAdd = () => {
    onAddToCart(product, selectedVariant.id, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => {
      setAddedFeedback(false);
      onClose();
    }, 350);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#171614]/55 p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[960px] bg-[#FAF9F7] border border-[rgba(23,22,20,0.12)] grid grid-cols-1 md:grid-cols-2 overflow-hidden my-auto max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق تفاصيل المنتج"
          className="absolute top-4 left-4 z-10 inline-flex items-center justify-center w-10 h-10 bg-[#FAF9F7]/90 hover:bg-[#F2F0EC] text-[#171614] border border-[rgba(23,22,20,0.12)] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
        </button>

        {/* Gallery Column */}
        <div className="bg-[#F2F0EC] flex items-center justify-center min-h-[260px] md:min-h-[520px]">
          {product.bundleImages && product.bundleImages.length === 3 ? (
            <div className="grid grid-cols-2 grid-rows-2 gap-1.5 w-full h-full p-2">
              <div className="col-span-2 overflow-hidden bg-[#EAE7E1]">
                <ResilientImage
                  src={product.bundleImages[0]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="overflow-hidden bg-[#EAE7E1]">
                <ResilientImage
                  src={product.bundleImages[1]}
                  alt="كريم الترميم المخملي"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="overflow-hidden bg-[#EAE7E1]">
                <ResilientImage
                  src={product.bundleImages[2]}
                  alt="أحمر الشفاه المخملي"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ) : (
            <ResilientImage
              src={product.image ?? ''}
              alt={product.name}
              className="w-full h-full object-cover aspect-[4/3] md:aspect-auto"
            />
          )}
        </div>

        {/* Contiguous Purchase Module */}
        <div className="p-6 sm:p-8 flex flex-col overflow-y-auto">
          <div className="flex items-center gap-2 text-[12px] text-[#5C5750] mb-3">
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

          <h2
            id="product-modal-title"
            className="font-display text-[2rem] leading-tight text-[#171614] mb-2"
          >
            {product.name}
          </h2>

          <div className="flex items-baseline gap-3 mb-5 pb-5 border-b border-[rgba(23,22,20,0.09)]">
            <span className="text-[20px] font-semibold text-[#171614] tabular-nums">
              {product.price} ر.س
            </span>
            {product.compareAtPrice && (
              <span className="text-[14px] text-[#6E685F] line-through tabular-nums">
                {product.compareAtPrice} ر.س
              </span>
            )}
            <span className="mr-auto text-[12px] text-[#5C5750]">
              {product.inStock ? 'متوفر للشحن الفوري' : 'غير متوفر حالياً'}
            </span>
          </div>

          <p className="text-[15px] leading-[1.7] text-[#3B3732] mb-6">
            {product.description}
          </p>

          {/* Variant Selector */}
          <div className="mb-6">
            <div className="text-[13px] font-medium text-[#171614] mb-3">
              الاختيار: <span className="text-[#5C5750] font-normal">{selectedVariant.label}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((variant) => {
                const isSelected = variant.id === selectedVariant.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantId(variant.id)}
                    aria-pressed={isSelected}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] text-[13px] border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'border-[#5C2235] bg-[#F6EEF1] text-[#171614] font-medium'
                        : 'border-[rgba(23,22,20,0.16)] bg-transparent text-[#5C5750] hover:border-[#171614] hover:text-[#171614]'
                    }`}
                  >
                    {variant.swatch && (
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                        style={{backgroundColor: variant.swatch}}
                        aria-hidden="true"
                      />
                    )}
                    <span>{variant.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity + Primary CTA */}
          <div className="flex items-stretch gap-3 mb-7">
            <div className="inline-flex items-center border border-[rgba(23,22,20,0.16)] bg-[#FAF9F7] shrink-0">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="تقليل الكمية"
                className="w-11 h-12 inline-flex items-center justify-center text-[#171614] hover:bg-[#F2F0EC] transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
              </button>
              <span className="w-10 text-center text-[14px] font-medium tabular-nums select-none">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                aria-label="زيادة الكمية"
                className="w-11 h-12 inline-flex items-center justify-center text-[#171614] hover:bg-[#F2F0EC] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              disabled={!product.inStock}
              className="flex-1 min-h-[48px] px-6 bg-[#5C2235] hover:bg-[#471828] disabled:bg-[#8E8780] text-[#FAF9F7] text-[14px] font-medium inline-flex items-center justify-center gap-2 transition-colors duration-150 whitespace-nowrap cursor-pointer"
            >
              {addedFeedback ? (
                <>
                  <Check className="w-4 h-4 stroke-[2]" aria-hidden="true" />
                  <span>تمت الإضافة</span>
                </>
              ) : (
                <span className="tabular-nums">
                  أضيفي إلى الحقيبة — {product.price * quantity} ر.س
                </span>
              )}
            </button>
          </div>

          {/* Key Ingredients & Usage */}
          <div className="pt-5 border-t border-[rgba(23,22,20,0.09)] space-y-4 text-[13px] text-[#5C5750]">
            <div>
              <h3 className="text-[13px] font-semibold text-[#171614] mb-1.5">أبرز المكونات</h3>
              <p className="leading-[1.7]">{product.ingredients.join(' · ')}</p>
            </div>
            <div>
              <h3 className="text-[13px] font-semibold text-[#171614] mb-1.5">طريقة الاستخدام</h3>
              <p className="leading-[1.7]">{product.howToUse}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
