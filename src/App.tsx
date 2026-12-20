import { useState, useCallback, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { DiamondDustTrail } from './components/DiamondDustTrail';
import { ChapterRail } from './components/ChapterRail';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeBand } from './components/MarqueeBand';
import { Manifesto } from './components/Manifesto';
import { HourDial } from './components/HourDial';
import { CollectionGallery } from './components/CollectionGallery';
import { NocturneSalon } from './components/NocturneSalon';
import { HorizontalRunway } from './components/HorizontalRunway';
import { SwipeDeck } from './components/SwipeDeck';
import { HallmarkSeal } from './components/HallmarkSeal';
import { AtelierTimeline } from './components/AtelierTimeline';
import { FannedShowcase } from './components/FannedShowcase';
import { LookbookHotspots } from './components/LookbookHotspots';
import { VelvetBoxReveal } from './components/VelvetBoxReveal';
import { KineticWordmark } from './components/KineticWordmark';
import { PressAndFooter } from './components/PressAndFooter';
import { QuickViewModal } from './components/QuickViewModal';
import { BagDrawer, WishlistDrawer, SearchOverlay } from './components/Drawers';
import { crystalAudio } from './utils/crystalAudio';
import { JEWELLERY_PIECES } from './data/catalogue';
import type { BagItem, HeroMood, JewelleryPiece, MetalFinish } from './types';

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [mood, setMood] = useState<HeroMood>('pearl');
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [soundOn, setSoundOn] = useState(false);

  const [wishlistIds, setWishlistIds] = useState<string[]>(['larmes-lumiere']);
  const [bag, setBag] = useState<BagItem[]>([]);

  const [inspectTarget, setInspectTarget] = useState<{
    piece: JewelleryPiece;
    metal: MetalFinish;
  } | null>(null);

  const [bagOpen, setBagOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setInspectTarget(null);
        setBagOpen(false);
        setWishlistOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  }, []);

  const handleToggleSound = useCallback(() => {
    const enabled = crystalAudio.toggle();
    setSoundOn(enabled);
    showToast(enabled ? 'Crystal soundscape enabled' : 'Audio muted');
  }, [showToast]);

  const handleToggleWishlist = useCallback(
    (id: string) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(id);
        const piece = JEWELLERY_PIECES.find((p) => p.id === id);
        if (piece) {
          showToast(
            exists ? `Removed ${piece.name} from wishlist` : `Saved ${piece.name} to wishlist`
          );
        }
        return exists ? prev.filter((item) => item !== id) : [...prev, id];
      });
    },
    [showToast]
  );

  const handleAddToBag = useCallback(
    (piece: JewelleryPiece, metal: MetalFinish, size = '52', engraving = '') => {
      crystalAudio.addToBag();
      setBag((prev) => {
        const idx = prev.findIndex(
          (i) =>
            i.piece.id === piece.id &&
            i.metal === metal &&
            i.size === size &&
            i.engraving === engraving
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
          return next;
        }
        return [...prev, { piece, metal, size, engraving, quantity: 1 }];
      });
      showToast(`Added ${piece.name} to your velvet bag`);
    },
    [showToast]
  );

  const handleUpdateQty = useCallback((idx: number, delta: number) => {
    setBag((prev) =>
      prev
        .map((item, i) =>
          i === idx ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveBagItem = useCallback((idx: number) => {
    setBag((prev) => prev.filter((_, i) => i !== idx));
  }, []);

  const totalBagCount = bag.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="silk-noise relative min-h-screen bg-[#fbf9fd] text-[#1b0d2e]">
      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}

      <DiamondDustTrail />
      <CustomCursor label={cursorLabel} />

      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
        className="fixed top-0 right-0 left-0 z-[130] h-[2px] bg-gradient-to-r from-[#b69edc] via-[#c9a46b] to-[#f5e2b5]"
      />

      <ChapterRail
        soundOn={soundOn}
        onToggleSound={handleToggleSound}
        onCursor={setCursorLabel}
      />

      <Navbar
        mood={mood}
        bagCount={totalBagCount}
        wishlistCount={wishlistIds.length}
        onOpenSearch={() => {
          crystalAudio.clickFacet();
          setSearchOpen(true);
        }}
        onOpenWishlist={() => {
          crystalAudio.clickFacet();
          setWishlistOpen(true);
        }}
        onOpenBag={() => {
          crystalAudio.clickFacet();
          setBagOpen(true);
        }}
        onCursor={setCursorLabel}
      />

      <main>
        {/* 00 Full-Bleed Sculptural Campaign Cover */}
        <Hero
          mood={mood}
          onMoodChange={setMood}
          onExplore={() => {
            document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
          }}
          onCursor={setCursorLabel}
          onOpenFeatured={() =>
            setInspectTarget({
              piece: JEWELLERY_PIECES[0],
              metal: JEWELLERY_PIECES[0].defaultMetal,
            })
          }
        />

        <MarqueeBand />

        {/* 01 Scroll-Illuminated Manifesto */}
        <Manifesto />

        {/* 02 Interactive 12-Hour Parisian Light Dial */}
        <HourDial
          pieces={JEWELLERY_PIECES}
          onInspect={(piece, metal) => setInspectTarget({ piece, metal })}
          onAddToBag={(piece, metal) => handleAddToBag(piece, metal)}
          onCursor={setCursorLabel}
        />

        {/* 03 Arched Glass Collection Vitrines */}
        <CollectionGallery
          pieces={JEWELLERY_PIECES}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onInspect={(piece, metal) => setInspectTarget({ piece, metal })}
          onAddToBag={(piece, metal) => handleAddToBag(piece, metal)}
          onCursor={setCursorLabel}
        />

        <MarqueeBand dark />

        {/* 04 Nocturne 3D Light Chamber + Blueprint X-Ray Comparator */}
        <NocturneSalon
          pieces={JEWELLERY_PIECES}
          onInspect={(piece, metal) => setInspectTarget({ piece, metal })}
          onAddToBag={(piece, metal) => handleAddToBag(piece, metal)}
          onCursor={setCursorLabel}
        />

        {/* 05 Pinned Vertical-to-Horizontal Grand Runway */}
        <HorizontalRunway
          pieces={JEWELLERY_PIECES}
          onInspect={(piece, metal) => setInspectTarget({ piece, metal })}
          onCursor={setCursorLabel}
        />

        {/* 06 Swipeable Physics Card Deck ("Find Your Obsession") */}
        <SwipeDeck
          pieces={JEWELLERY_PIECES}
          wishlistIds={wishlistIds}
          onOpenWishlist={() => setWishlistOpen(true)}
          onInspect={(piece, metal) => setInspectTarget({ piece, metal })}
          onAddToBag={(piece, metal) => handleAddToBag(piece, metal)}
          onToggleWishlist={handleToggleWishlist}
          onCursor={setCursorLabel}
        />

        {/* 07 Interactive Engraved Hallmark & Provenance Medallion */}
        <HallmarkSeal />

        {/* 08 Interactive Place Vendôme Atelier Timeline */}
        <AtelierTimeline onCursor={setCursorLabel} />

        {/* 09 Fanned Solstice Edit Carousel */}
        <FannedShowcase
          pieces={JEWELLERY_PIECES}
          onInspect={(piece, metal) => setInspectTarget({ piece, metal })}
          onCursor={setCursorLabel}
        />

        {/* 10 Editorial Lookbook Silhouette Hotspots */}
        <LookbookHotspots
          pieces={JEWELLERY_PIECES}
          onInspect={(piece, metal) => setInspectTarget({ piece, metal })}
          onAddToBag={(piece, metal) => handleAddToBag(piece, metal)}
          onCursor={setCursorLabel}
        />

        {/* 11 Interactive 3D Hinged Velvet Coffret Reveal */}
        <VelvetBoxReveal pieces={JEWELLERY_PIECES} onCursor={setCursorLabel} />

        {/* 12 Kinetic Liquid-Wave Serif Signature */}
        <KineticWordmark />
      </main>

      {/* Press + Physically Debossed Marble & Molten Gold-Amethyst Footer */}
      <PressAndFooter onCursor={setCursorLabel} />

      {/* Interactive Modals & Drawers */}
      <QuickViewModal
        piece={inspectTarget?.piece ?? null}
        initialMetal={inspectTarget?.metal ?? 'champagne'}
        isWishlisted={inspectTarget ? wishlistIds.includes(inspectTarget.piece.id) : false}
        onClose={() => setInspectTarget(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToBag={handleAddToBag}
      />

      <BagDrawer
        open={bagOpen}
        items={bag}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveBagItem}
        onClear={() => setBag([])}
      />

      <WishlistDrawer
        open={wishlistOpen}
        pieces={JEWELLERY_PIECES}
        wishlistIds={wishlistIds}
        onClose={() => setWishlistOpen(false)}
        onToggleWishlist={handleToggleWishlist}
        onMoveToBag={(piece, metal) => {
          handleAddToBag(piece, metal);
          setWishlistOpen(false);
          setBagOpen(true);
        }}
      />

      <SearchOverlay
        open={searchOpen}
        pieces={JEWELLERY_PIECES}
        onClose={() => setSearchOpen(false)}
        onInspect={(piece, metal) => setInspectTarget({ piece, metal })}
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            className="fixed right-6 bottom-6 z-[160] flex items-center gap-2.5 rounded-full border border-[#f5e2b5]/35 bg-[#1b0d2e]/92 px-5 py-3 text-[11.5px] font-medium text-[#f5e2b5] shadow-[0_20px_50px_-14px_rgba(12,4,24,0.6)] backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#c9a46b]" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
