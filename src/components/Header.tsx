import {useState} from 'react';
import {Menu, X, ShoppingBag} from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  {href: '#collection', label: 'المجموعة'},
  {href: '#formulation', label: 'التركيبة'},
  {href: '#reviews', label: 'آراء العميلات'},
  {href: '#contact', label: 'تواصلي معنا'},
];

export function Header({cartCount, onOpenCart}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F7]/95 backdrop-blur-sm border-b border-[rgba(23,22,20,0.09)]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display text-[1.75rem] leading-none font-bold text-[#171614] whitespace-nowrap shrink-0"
          aria-label="سَنا — الصفحة الرئيسية"
        >
          سَنا
        </a>

        {/* Zone 2: 4 clean single-line text nav links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-8 text-[14px] font-medium text-[#5C5750]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#171614] border-b border-transparent hover:border-[#5C2235] transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] bg-[#5C2235] hover:bg-[#471828] text-[#FAF9F7] text-[13px] font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            aria-label={`فتح حقيبة التسوق، عدد المنتجات ${cartCount}`}
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
            <span>الحقيبة</span>
            <span className="tabular-nums">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#171614] hover:bg-[#F2F0EC] rounded-sm transition-colors cursor-pointer"
            aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="قائمة الجوال"
          className="md:hidden border-t border-[rgba(23,22,20,0.08)] bg-[#FAF9F7] px-5 py-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-3 text-[15px] font-medium text-[#171614] border-b border-[rgba(23,22,20,0.06)] last:border-b-0 whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
