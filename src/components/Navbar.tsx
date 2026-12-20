import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Search, ShoppingBag, Menu, X } from 'lucide-react';
import { DiamondCrest } from './BrandMark';
import type { HeroMood } from '../types';

const NAV_LINKS = [
  { label: 'Collection', href: '#collection' },
  { label: 'Day Dial', href: '#hours' },
  { label: '3D Prism', href: '#nocturne' },
  { label: 'Swipe Edit', href: '#discover' },
  { label: 'Atelier', href: '#atelier' },
];

export function Navbar({
  mood,
  bagCount,
  wishlistCount,
  onOpenSearch,
  onOpenWishlist,
  onOpenBag,
  onCursor,
}: {
  mood: HeroMood;
  bagCount: number;
  wishlistCount: number;
  onOpenSearch: () => void;
  onOpenWishlist: () => void;
  onOpenBag: () => void;
  onCursor: (label: string | null) => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isDarkHero = !scrolled && mood === 'nocturne';

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        className={`fixed top-0 right-0 left-0 z-[80] flex justify-center transition-all duration-500 ${
          scrolled ? 'px-4 pt-3 md:pt-4' : 'px-5 pt-5 md:px-10 md:pt-6'
        }`}
      >
        <div
          className={`flex w-full items-center justify-between transition-all duration-500 ${
            scrolled
              ? 'max-w-5xl rounded-full px-5 py-2.5 glass-pearl'
              : 'max-w-[1440px] rounded-full border border-transparent bg-transparent px-2 py-2'
          }`}
        >
          {/* Left Navigation */}
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {NAV_LINKS.slice(0, 3).map((link) => (
              <a
                key={link.href}
                href={link.href}
                onMouseEnter={() => onCursor('VISIT')}
                onMouseLeave={() => onCursor(null)}
                className={`group relative text-[11px] font-medium tracking-[0.2em] uppercase transition-colors ${
                  isDarkHero
                    ? 'text-[#ede5f7]/90 hover:text-[#f5e2b5]'
                    : 'text-[#341a55]/85 hover:text-[#1b0d2e]'
                }`}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-[#c9a46b] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className={`flex h-9 w-9 items-center justify-center rounded-full border lg:hidden ${
              isDarkHero
                ? 'border-white/20 text-[#f5e2b5]'
                : 'border-[#341a55]/15 text-[#1b0d2e]'
            }`}
          >
            <Menu className="h-4 w-4" strokeWidth={1.5} />
          </button>

          {/* Center Brand Crest */}
          <a
            href="#top"
            onMouseEnter={() => onCursor('HOME')}
            onMouseLeave={() => onCursor(null)}
            className="group flex items-center gap-2.5"
          >
            <DiamondCrest
              className={`h-5 w-5 transition-transform duration-500 group-hover:scale-110 ${
                isDarkHero ? 'text-[#f5e2b5]' : 'text-[#c9a46b]'
              }`}
            />
            <div className="flex flex-col items-center leading-none">
              <span
                className={`font-display text-xl font-medium tracking-[0.14em] uppercase transition-colors md:text-2xl ${
                  isDarkHero ? 'text-white' : 'text-[#1b0d2e]'
                }`}
              >
                Orvélle
              </span>
              {!scrolled && (
                <span
                  className={`mt-0.5 text-[7.5px] tracking-[0.38em] uppercase transition-colors ${
                    isDarkHero ? 'text-[#e8dff4]/70' : 'text-[#614b78]'
                  }`}
                >
                  Paris · 1928
                </span>
              )}
            </div>
          </a>

          {/* Right Links + Action Icons */}
          <div className="flex items-center gap-2 md:gap-5">
            <nav className="hidden items-center gap-7 lg:flex" aria-label="Secondary">
              {NAV_LINKS.slice(3).map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => onCursor('VISIT')}
                  onMouseLeave={() => onCursor(null)}
                  className={`group relative text-[11px] font-medium tracking-[0.2em] uppercase transition-colors ${
                    isDarkHero
                      ? 'text-[#ede5f7]/90 hover:text-[#f5e2b5]'
                      : 'text-[#341a55]/85 hover:text-[#1b0d2e]'
                  }`}
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-[#c9a46b] transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            <div className="hidden h-4 w-[1px] bg-[#947ead]/30 lg:block" />

            <div className="flex items-center gap-1.5 md:gap-2">
              <button
                onClick={onOpenSearch}
                onMouseEnter={() => onCursor('SEARCH')}
                onMouseLeave={() => onCursor(null)}
                aria-label="Search creations"
                className={`flex h-9 w-9 items-center justify-center rounded-full transition-all ${
                  isDarkHero
                    ? 'text-[#ede5f7] hover:bg-white/10'
                    : 'text-[#341a55] hover:bg-[#341a55]/8'
                }`}
              >
                <Search className="h-[17px] w-[17px]" strokeWidth={1.45} />
              </button>

              <button
                onClick={onOpenWishlist}
                onMouseEnter={() => onCursor('SAVED')}
                onMouseLeave={() => onCursor(null)}
                aria-label="Open wishlist"
                className={`relative flex h-9 w-9 items-center justify-center rounded-full transition-all ${
                  isDarkHero
                    ? 'text-[#ede5f7] hover:bg-white/10'
                    : 'text-[#341a55] hover:bg-[#341a55]/8'
                }`}
              >
                <Heart className="h-[17px] w-[17px]" strokeWidth={1.45} />
                {wishlistCount > 0 && (
                  <motion.span
                    key={wishlistCount}
                    initial={{ scale: 0.4 }}
                    animate={{ scale: 1 }}
                    className="absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#c9a46b] px-1 text-[9px] font-semibold text-[#1b0d2e]"
                  >
                    {wishlistCount}
                  </motion.span>
                )}
              </button>

              <button
                onClick={onOpenBag}
                onMouseEnter={() => onCursor('BAG')}
                onMouseLeave={() => onCursor(null)}
                aria-label="Open shopping bag"
                className={`relative flex h-9 items-center gap-2 rounded-full border px-3 transition-all ${
                  isDarkHero
                    ? 'border-[#f5e2b5]/40 bg-white/10 text-[#f5e2b5] hover:bg-white/20'
                    : 'border-[#341a55]/20 bg-[#1b0d2e] text-[#fbf9fd] hover:bg-[#341a55]'
                }`}
              >
                <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span className="text-[10px] font-medium tracking-[0.16em] tabular-nums">
                  {bagCount}
                </span>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Navigation Veil */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150] flex flex-col bg-[#160a27]/95 px-8 py-8 backdrop-blur-xl lg:hidden"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <DiamondCrest className="h-5 w-5 text-[#f5e2b5]" />
                <span className="font-display text-xl tracking-[0.18em] text-white uppercase">
                  Orvélle
                </span>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="mt-16 flex flex-col gap-6">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.06 }}
                  className="font-display border-b border-white/10 pb-4 text-4xl font-light italic text-[#fbf9fd] transition-colors hover:text-[#f5e2b5]"
                >
                  <span className="mr-4 font-sans text-[11px] not-italic tracking-[0.26em] text-[#c9a46b]">
                    0{idx + 1}
                  </span>
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="mt-auto text-[11px] tracking-[0.24em] text-[#d4c4ec]/70 uppercase">
              24 Place Vendôme · 75001 Paris
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
