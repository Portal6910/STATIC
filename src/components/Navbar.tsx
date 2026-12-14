import { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07080B]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-3.5">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#tasarim"
          className="font-display text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-500"
        >
          STATIC
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Ana gezinme"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-400"
        >
          <a
            href="#guc-mimarisi"
            className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Güç Mimarisi
          </a>
          <a
            href="#pad-secenekleri"
            className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Pad Seçenekleri
          </a>
          <a
            href="#muhendislik"
            className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Mühendislik
          </a>
          <a
            href="#test-alani"
            className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Test Alanı
          </a>
          <a
            href="#paketler"
            className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Paketler
          </a>
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={cartCount > 0 ? `Sepeti aç (${cartCount} ürün)` : 'Ön sipariş sepetini aç'}
            className="btn-shimmer inline-flex items-center gap-2 rounded-lg bg-[#EF233C] px-4 py-2 text-xs font-semibold text-white transition-all duration-150 hover:bg-[#D91E36] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{cartCount > 0 ? `Sepet (${cartCount})` : 'Sipariş Ver'}</span>
          </button>
        </div>
      </div>

      {/* Subtle scroll progress hairline */}
      <div aria-hidden="true" className="h-[1px] w-full bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-[#EF233C] to-amber-500 transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </header>
  );
}
