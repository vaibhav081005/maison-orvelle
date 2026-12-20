import heroRingImg from '../assets/hero-ring.jpg';
import heroPendantImg from '../assets/hero-pendant.jpg';
import prodEarringsImg from '../assets/prod-earrings.jpg';
import prodAmethystRingImg from '../assets/prod-amethyst-ring.jpg';
import prodBraceletImg from '../assets/prod-bracelet.jpg';
import prodPearlChokerImg from '../assets/prod-pearl-choker.jpg';
import prodBangleImg from '../assets/prod-bangle.jpg';
import nocturneNecklaceImg from '../assets/nocturne-necklace.jpg';
import nocturneRingImg from '../assets/nocturne-ring.jpg';
import nocturneEarringsImg from '../assets/nocturne-earrings.jpg';
import atelierCraftImg from '../assets/atelier-craft.jpg';
import lookbookImg from '../assets/lookbook-editorial.jpg';
import type { AtelierStage, JewelleryPiece, PressQuote } from '../types';

export const CAMPAIGN_MEDIA = {
  atelier: atelierCraftImg,
  lookbook: lookbookImg,
};

export const JEWELLERY_PIECES: JewelleryPiece[] = [
  {
    id: 'solitaire-celeste',
    code: 'ORV-01',
    name: 'Solitaire Céleste',
    subtitle: 'Round brilliant diamond pavé cathedral ring',
    collection: 'Lumière Bridal',
    category: 'rings',
    price: 8900,
    image: heroRingImg,
    alt: 'Solitaire Céleste champagne-gold diamond ring in an open lilac velvet box',
    tone: 'light',
    defaultMetal: 'champagne',
    availableMetals: ['champagne', 'rose', 'platinum'],
    badge: 'Icon',
    specs: {
      carat: '2.15 ct · D Colour',
      clarity: 'VVS1 · Internally Clean',
      cut: 'Ideal Hearts & Arrows',
      origin: 'Place Vendôme, Paris',
      hours: '64 hrs hand-setting',
    },
    story:
      'Elevated on six razor-slender cathedral talons so morning light floods the pavilion from every horizon, balanced over a ribbon of graduated micro-pavé diamonds.',
  },
  {
    id: 'goutte-aurore',
    code: 'ORV-02',
    name: 'Goutte d’Aurore',
    subtitle: 'Pear-cut diamond halo pendant on station chain',
    collection: 'Aurore',
    category: 'necklaces',
    price: 7450,
    image: heroPendantImg,
    alt: 'Pear-cut diamond halo pendant suspended on a delicate gold station chain',
    tone: 'light',
    defaultMetal: 'rose',
    availableMetals: ['rose', 'champagne', 'platinum'],
    badge: 'New Season',
    specs: {
      carat: '1.82 ct · E Colour',
      clarity: 'IF · Exceptional Fire',
      cut: 'Signature Pear Drop',
      origin: 'Place Vendôme, Paris',
      hours: '58 hrs craftsmanship',
    },
    story:
      'A weightless teardrop diamond suspended beneath a halo of twenty-four whisper-set brilliants, swaying at the hollow of the throat like dew held against warm silk.',
  },
  {
    id: 'larmes-lumiere',
    code: 'ORV-03',
    name: 'Larmes de Lumière',
    subtitle: 'Matched pear-cut diamond halo drop earrings',
    collection: 'Aurore',
    category: 'earrings',
    price: 6800,
    image: prodEarringsImg,
    alt: 'Pair of pear-cut diamond halo drop earrings on a white marble plinth',
    tone: 'light',
    defaultMetal: 'champagne',
    availableMetals: ['champagne', 'rose', 'platinum'],
    badge: 'Signature',
    specs: {
      carat: '2.40 ctw · D–E Colour',
      clarity: 'VVS1 · Matched Pair',
      cut: 'Symmetrical Pear Halo',
      origin: 'Place Vendôme, Paris',
      hours: '72 hrs stone matching',
    },
    story:
      'Paired across fourteen months to achieve identical fire and silhouette, each drop hinges softly to catch candlelight at the slightest turn of the head.',
  },
  {
    id: 'bague-violette',
    code: 'ORV-04',
    name: 'Éclat de Violette',
    subtitle: 'Lavender amethyst & marquise diamond cocktail ring',
    collection: 'Jardin Lilas',
    category: 'rings',
    price: 5950,
    image: prodAmethystRingImg,
    alt: 'Oval lavender amethyst cocktail ring encircled by marquise diamonds',
    tone: 'light',
    defaultMetal: 'rose',
    availableMetals: ['rose', 'champagne', 'platinum'],
    badge: 'Limited Edition',
    specs: {
      carat: '4.60 ct Amethyst + 0.95 ct',
      clarity: 'Loupe Clean · Eye Bright',
      cut: 'Cushion-Oval Silk Cut',
      origin: 'Uruguayan Reserve',
      hours: '86 hrs sculpted gallery',
    },
    story:
      'Inspired by twilight wisteria draped across Parisian iron balconies, this rare pastel violet stone floats inside a wreath of marquise petals cast in warm rose gold.',
  },
  {
    id: 'riviere-soie',
    code: 'ORV-05',
    name: 'Rivière de Soie',
    subtitle: 'Graduated white diamond silk-articulated tennis bracelet',
    collection: 'Lumière',
    category: 'bracelets',
    price: 12400,
    image: prodBraceletImg,
    alt: 'Graduated white diamond tennis bracelet draped across a marble plinth',
    tone: 'light',
    defaultMetal: 'champagne',
    availableMetals: ['champagne', 'platinum', 'rose'],
    badge: 'Atelier Pick',
    specs: {
      carat: '5.80 ctw · E–F Colour',
      clarity: 'VVS2 · Fluid Links',
      cut: '54 Graduated Brilliants',
      origin: 'Place Vendôme, Paris',
      hours: '110 hrs link articulation',
    },
    story:
      'Engineered with concealed double-knuckle hinges so the bracelet pours like liquid gold over the wrist, never flipping, never snagging fine silk.',
  },
  {
    id: 'lariat-nacre',
    code: 'ORV-06',
    name: 'Lariat de Nacre',
    subtitle: 'South Sea rose-pearl & diamond drop lariat necklace',
    collection: 'Jardin Lilas',
    category: 'necklaces',
    price: 8200,
    image: prodPearlChokerImg,
    alt: 'South Sea pearl and champagne gold diamond lariat necklace on marble',
    tone: 'light',
    defaultMetal: 'champagne',
    availableMetals: ['champagne', 'rose'],
    specs: {
      carat: '11–13mm Rose Pearls + 0.78 ct',
      clarity: 'AAA Mirror Luster',
      cut: 'Natural Baroque & Pear',
      origin: 'Australian South Seas',
      hours: '48 hrs hand-knotted',
    },
    story:
      'Luminous blushed pearls selected solely for their soft violet-rose overtone, finished with asymmetrical pear-cut diamond droplets that trace the collarbone.',
  },
  {
    id: 'torsade-or',
    code: 'ORV-07',
    name: 'Torsade d’Or',
    subtitle: 'Sculptural twisted diamond micro-pavé hinged bangle',
    collection: 'Sculpture',
    category: 'bracelets',
    price: 9650,
    image: prodBangleImg,
    alt: 'Sculptural twisted champagne gold cuff bangle set with pavé diamonds',
    tone: 'light',
    defaultMetal: 'champagne',
    availableMetals: ['champagne', 'rose', 'platinum'],
    specs: {
      carat: '2.10 ctw · E Colour',
      clarity: 'VVS1 Micro-Pavé',
      cut: '148 Round Brilliants',
      origin: 'Place Vendôme, Paris',
      hours: '94 hrs hand engraving',
    },
    story:
      'Cast from a hand-carved ribbon of beeswax twisting along a golden spiral, uniting warm mirror-burnished curves with an unbroken ridge of icy brilliance.',
  },

  /* HIGH JEWELLERY — NOCTURNE SALON */
  {
    id: 'collier-nocturne',
    code: 'HJ-01',
    name: 'Collier Nocturne',
    subtitle: 'Tanzanite & marquise diamond high-jewellery collar',
    collection: 'Haute Joaillerie · Nocturne',
    category: 'necklaces',
    price: 68500,
    image: nocturneNecklaceImg,
    alt: 'High jewellery diamond and violet tanzanite collar necklace on dark velvet bust',
    tone: 'dark',
    defaultMetal: 'platinum',
    availableMetals: ['platinum', 'champagne'],
    isHighJewellery: true,
    badge: 'Pièce Unique',
    specs: {
      carat: '18.40 ctw · D Colour & Violet',
      clarity: 'IF / Unheated Tanzanite',
      cut: 'Marquise & Pear Cascade',
      origin: 'Paris · One of One',
      hours: '340 hrs haute joaillerie',
    },
    story:
      'An astronomical collar conceived to capture the exact blue-violet hush twenty minutes after sunset over the Seine — seventy-two articulated marquise rays framing twilight tanzanite.',
  },
  {
    id: 'seraphine-emerald',
    code: 'HJ-02',
    name: 'Séraphine Émeraude',
    subtitle: 'Emerald-cut diamond & royal amethyst high ring',
    collection: 'Haute Joaillerie · Nocturne',
    category: 'rings',
    price: 42000,
    image: nocturneRingImg,
    alt: 'Emerald-cut white diamond high jewellery ring with baguette and amethyst accents',
    tone: 'dark',
    defaultMetal: 'platinum',
    availableMetals: ['platinum', 'champagne'],
    isHighJewellery: true,
    badge: 'Archive Piece',
    specs: {
      carat: '4.12 ct Center · D Colour',
      clarity: 'FL · Type IIa Diamond',
      cut: 'Hall-of-Mirrors Step Cut',
      origin: 'Paris · Numbered Edition',
      hours: '215 hrs platinum forging',
    },
    story:
      'A crisp hall-of-mirrors emerald cut suspended between stepped baguettes and deep velvet-violet shoulder accents, hiding a warm champagne-gold secret gallery beneath.',
  },
  {
    id: 'chandeliers-minuit',
    code: 'HJ-03',
    name: 'Chandeliers de Minuit',
    subtitle: 'Cascading diamond & twilight amethyst drop earrings',
    collection: 'Haute Joaillerie · Nocturne',
    category: 'earrings',
    price: 29800,
    image: nocturneEarringsImg,
    alt: 'Cascading diamond and twilight violet amethyst chandelier earrings on dark velvet',
    tone: 'dark',
    defaultMetal: 'platinum',
    availableMetals: ['platinum', 'rose'],
    isHighJewellery: true,
    badge: 'Salon Reserve',
    specs: {
      carat: '11.20 ctw · Combined',
      clarity: 'VVS1 · Matched Violet Pair',
      cut: 'Articulated Pear Drops',
      origin: 'Paris · Private Viewing',
      hours: '260 hrs micro-articulation',
    },
    story:
      'Inspired by the crystal chandeliers of the Palais Garnier seen through evening rain, each drop moves independently to scatter silver-violet starlight across the skin.',
  },
];

export const LOOKBOOK_HOTSPOTS = [
  {
    id: 'hs-earrings',
    pieceId: 'larmes-lumiere',
    x: 56.5,
    y: 13.5,
    label: 'Larmes de Lumière',
  },
  {
    id: 'hs-pendant',
    pieceId: 'goutte-aurore',
    x: 49.2,
    y: 70.5,
    label: 'Goutte d’Aurore',
  },
  {
    id: 'hs-ring',
    pieceId: 'solitaire-celeste',
    x: 29.8,
    y: 52.5,
    label: 'Solitaire Céleste',
  },
];

export const ATELIER_STAGES: AtelierStage[] = [
  {
    number: '01',
    title: 'Stone Selection',
    french: 'Sélection des Pierres',
    duration: 'Weeks 1 – 6',
    description:
      'Our gemologists examine fewer than one in eight hundred natural diamonds under northern Paris daylight — selecting solely for poetic fire, life, and inner serenity.',
    detail: 'Every stone is certified conflict-free, laser-mapped, and paired by human eye rather than grading sheets alone.',
    metricLabel: 'Rejection Ratio',
    metricValue: '99.8%',
  },
  {
    number: '02',
    title: 'Gouache Alchemy',
    french: 'Le Dessin à la Gouache',
    duration: 'Week 7',
    description:
      'Painted at true 1:1 scale on tinted vellum paper, translucent layers of mineral gouache capture how gold curves, casts lilac shadow, and releases diamond fire.',
    detail: 'Original signed gouache plates are permanently archived inside the Place Vendôme maison ledger.',
    metricLabel: 'Render Scale',
    metricValue: '1 : 1 True',
  },
  {
    number: '03',
    title: 'Lost-Wax Sculpting',
    french: 'Fonte à la Cire Perdue',
    duration: 'Weeks 8 – 11',
    description:
      'Master sculptors carve each hollow cathedral gallery by hand so the finished jewel weighs half as much as expected while resisting generations of daily wear.',
    detail: '18K Fairmined gold and 950 platinum alloys are hand-forged and annealed repeatedly for luminous grain density.',
    metricLabel: 'Setting Tolerance',
    metricValue: '0.02 mm',
  },
  {
    number: '04',
    title: 'Pavé & High Polish',
    french: 'Sertissage & Polissage',
    duration: 'Weeks 12 – 16',
    description:
      'Under 40x binocular magnification, tiny claws are sculpted into invisible beads of silk-bright gold — followed by linen-thread polishing inside every hidden aperture.',
    detail: 'Signed by its individual goldsmith and presented in a hand-dressed lilac silk velvet cofret.',
    metricLabel: 'Craft Hours',
    metricValue: '240+ hrs',
  },
];

export const PRESS_QUOTES: PressQuote[] = [
  {
    id: 'vogue',
    publication: 'VOGUE PARIS',
    quote:
      '“Orvélle replaces loud opulence with luminous stillness — a rare jewellery house where lilac velvet and diamond fire feel effortlessly contemporary.”',
    issue: 'December High Jewellery Issue',
  },
  {
    id: 'bazaar',
    publication: 'HARPER’S BAZAAR',
    quote:
      '“Their Nocturne collar catches violet twilight in a way no photograph quite prepares you for. Pure architectural poetry sculpted in platinum.”',
    issue: 'The Collectors’ Edit',
  },
  {
    id: 'ad',
    publication: 'ARCHITECTURAL DIGEST',
    quote:
      '“From the sculptural marble plinths to the featherweight hinged galleries, Maison Orvélle designs jewellery like intimate miniature monuments.”',
    issue: 'Objects of Permanence',
  },
  {
    id: 'vanity',
    publication: 'VANITY FAIR',
    quote:
      '“Quietly becoming Place Vendôme’s most whispered-about address for modern heirlooms.”',
    issue: 'Style List · Paris',
  },
];
