export type JewelleryCategory = 'all' | 'rings' | 'necklaces' | 'earrings' | 'bracelets';

export type MetalFinish = 'champagne' | 'rose' | 'platinum';

export type HeroMood = 'pearl' | 'dusk' | 'nocturne';

export interface JewelleryPiece {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  collection: string;
  category: Exclude<JewelleryCategory, 'all'>;
  price: number;
  image: string;
  alt: string;
  tone: 'light' | 'dark';
  defaultMetal: MetalFinish;
  availableMetals: MetalFinish[];
  specs: {
    carat: string;
    clarity: string;
    cut: string;
    origin: string;
    hours: string;
  };
  story: string;
  isHighJewellery?: boolean;
  badge?: string;
}

export interface BagItem {
  piece: JewelleryPiece;
  metal: MetalFinish;
  size: string;
  engraving: string;
  quantity: number;
}

export interface LookbookHotspot {
  id: string;
  pieceId: string;
  x: number; // percentage
  y: number; // percentage
  label: string;
}

export interface AtelierStage {
  number: string;
  title: string;
  french: string;
  duration: string;
  description: string;
  detail: string;
  metricLabel: string;
  metricValue: string;
}

export interface PressQuote {
  id: string;
  publication: string;
  quote: string;
  issue: string;
}
