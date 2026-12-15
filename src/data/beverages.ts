export type DrinkCategory = 'Matcha' | 'Coffee' | 'Frappés' | 'Fruit Refreshers';

export type CupSizeId = 'small' | 'regular' | 'large';
export type IceLevelId = 'no-ice' | 'light' | 'regular' | 'extra';
export type SweetnessLevelId = '0' | '25' | '50' | '75' | '100';

export type IngredientKind =
  | 'tea-leaf'
  | 'matcha-dust'
  | 'milk-drop'
  | 'ice-cube'
  | 'coffee-bean'
  | 'caramel-cube'
  | 'caramel-ribbon'
  | 'cream-swirl'
  | 'strawberry'
  | 'strawberry-leaf'
  | 'pink-splash'
  | 'mango-slice'
  | 'passionfruit'
  | 'tropical-leaf'
  | 'golden-drop'
  | 'blueberry'
  | 'lavender-sprig'
  | 'petal'
  | 'purple-drop'
  | 'chocolate-chunk'
  | 'cocoa-dust'
  | 'molten-ribbon';

export type ParticleDepthLayer = 'background' | 'midground' | 'foreground';

export interface IngredientParticleSpec {
  id: string;
  kind: IngredientKind;
  layer: ParticleDepthLayer;
  /** Percentage offsets relative to stage center (-50 to +50) */
  xPct: number;
  yPct: number;
  scale: number;
  rotation: number;
  /** Floating cycle duration in seconds */
  floatDuration: number;
  floatAmpY: number;
  floatAmpX: number;
  floatRot: number;
  /** Pointer parallax multiplier */
  parallax: number;
  /** Mobile visibility flag so mobile reduces particle count smoothly */
  mobileVisible: boolean;
}

export interface FlavourPalette {
  deep: string;
  mid: string;
  light: string;
  spotlight: string;
  textPrimary: string;
  textMuted: string;
  headlineColor: string;
  ctaBg: string;
  ctaText: string;
  surfaceTint: string;
  borderTint: string;
  isLightStage: boolean;
}

export interface FlavourUniverse {
  id: string;
  index: number;
  name: string;
  heroWord: string;
  category: DrinkCategory;
  tagline: string;
  description: string;
  ingredientSummary: string;
  cupImagePath: string;
  basePrice: number;
  palette: FlavourPalette;
  tastingNotes: [string, string, string];
  editorialPrep: string;
  particles: IngredientParticleSpec[];
}

export interface MenuBeverage {
  id: string;
  name: string;
  category: DrinkCategory;
  heroUniverseId: string;
  basePrice: number;
  shortNote: string;
  ingredients: string;
  caffeine: 'Caffeine-Free' | 'Light' | 'Moderate' | 'Bold';
  isSignature: boolean;
  accentHex: string;
  tintHex: string;
}

export interface SizeOption {
  id: CupSizeId;
  label: string;
  volumeOz: number;
  priceDelta: number;
}

export interface MilkOption {
  id: string;
  label: string;
  priceDelta: number;
  categories: DrinkCategory[];
}

export interface ToppingOption {
  id: string;
  label: string;
  priceDelta: number;
}

export const ANIMATION_CONFIG = {
  introRevealDuration: 1.45,
  heroTransitionDuration: 0.78,
  cupFloatDuration: 3.4,
  cupFloatDistance: 12,
  pointerParallaxEase: 0.55,
  swipeThresholdPx: 48,
} as const;

export const SIZE_OPTIONS: SizeOption[] = [
  { id: 'small', label: 'Small', volumeOz: 12, priceDelta: -0.5 },
  { id: 'regular', label: 'Regular', volumeOz: 16, priceDelta: 0 },
  { id: 'large', label: 'Large', volumeOz: 20, priceDelta: 0.85 },
];

export const MILK_OPTIONS: MilkOption[] = [
  {
    id: 'oat-barista',
    label: 'Oat Barista',
    priceDelta: 0.6,
    categories: ['Matcha', 'Coffee', 'Frappés'],
  },
  {
    id: 'whole-dairy',
    label: 'Whole Milk',
    priceDelta: 0,
    categories: ['Matcha', 'Coffee', 'Frappés'],
  },
  {
    id: 'almond',
    label: 'Roasted Almond',
    priceDelta: 0.5,
    categories: ['Matcha', 'Coffee', 'Frappés'],
  },
  {
    id: 'coconut-cream',
    label: 'Coconut Milk',
    priceDelta: 0.55,
    categories: ['Matcha', 'Coffee', 'Frappés', 'Fruit Refreshers'],
  },
  {
    id: 'no-milk',
    label: 'Pure Botanical Water',
    priceDelta: 0,
    categories: ['Fruit Refreshers'],
  },
  {
    id: 'sparkling-mineral',
    label: 'Sparkling Mineral',
    priceDelta: 0.45,
    categories: ['Fruit Refreshers'],
  },
];

export const ICE_OPTIONS: { id: IceLevelId; label: string }[] = [
  { id: 'no-ice', label: 'No Ice' },
  { id: 'light', label: 'Light Ice' },
  { id: 'regular', label: 'Regular Ice' },
  { id: 'extra', label: 'Extra Ice' },
];

export const SWEETNESS_OPTIONS: { id: SweetnessLevelId; label: string }[] = [
  { id: '0', label: '0% Unsweetened' },
  { id: '25', label: '25% Subtle' },
  { id: '50', label: '50% Balanced' },
  { id: '75', label: '75% Classic' },
  { id: '100', label: '100% Full' },
];

export const TOPPING_OPTIONS: ToppingOption[] = [
  { id: 'salted-cold-foam', label: 'Salted Cream Cold Foam', priceDelta: 0.95 },
  { id: 'brown-sugar-boba', label: 'Warm Tapioca Boba', priceDelta: 0.85 },
  { id: 'crystal-agar', label: 'Lychee Crystal Jelly', priceDelta: 0.8 },
  { id: 'espresso-shot', label: 'Extra Espresso Shot', priceDelta: 1.1 },
  { id: 'cocoa-nibs', label: 'Crushed Cacao Nibs', priceDelta: 0.65 },
  { id: 'toasted-coconut', label: 'Toasted Coconut Flakes', priceDelta: 0.6 },
];

export const FLAVOUR_UNIVERSES: FlavourUniverse[] = [
  {
    id: 'matcha-ritual',
    index: 0,
    name: 'Matcha Ritual',
    heroWord: 'MATCHA',
    category: 'Matcha',
    tagline: 'Whisked emerald tea over chilled velvety milk',
    description:
      'Stone-milled green tea whisked to order and poured slowly over crystal ice and creamy oat milk for a clean, earthy finish.',
    ingredientSummary: 'Green tea leaves, matcha powder, milk and ice',
    cupImagePath: '/src/assets/images/cup_matcha_ritual_1797333164125.jpg',
    basePrice: 6.25,
    palette: {
      deep: '#294D32',
      mid: '#8EA85D',
      light: '#E3EBCB',
      spotlight: '#437049',
      textPrimary: '#F7FAF2',
      textMuted: '#D6E4C2',
      headlineColor: '#8EA85D',
      ctaBg: '#E3EBCB',
      ctaText: '#1C3623',
      surfaceTint: 'rgba(227, 235, 203, 0.12)',
      borderTint: 'rgba(227, 235, 203, 0.25)',
      isLightStage: false,
    },
    tastingNotes: ['Umami leaf', 'Sweet cream', 'Crisp ice'],
    editorialPrep:
      'Sifted fine green tea powder is hand-whisked with 75°C spring water until micro-foamed, then layered over cold oat milk so every sip transitions from vibrant bitterness to cool cream.',
    particles: [
      { id: 'm1', kind: 'tea-leaf', layer: 'background', xPct: -34, yPct: -28, scale: 1.15, rotation: -28, floatDuration: 4.8, floatAmpY: 12, floatAmpX: 8, floatRot: 7, parallax: 14, mobileVisible: true },
      { id: 'm2', kind: 'matcha-dust', layer: 'background', xPct: 32, yPct: -26, scale: 1.2, rotation: 14, floatDuration: 5.4, floatAmpY: 10, floatAmpX: -10, floatRot: 5, parallax: 12, mobileVisible: false },
      { id: 'm3', kind: 'ice-cube', layer: 'midground', xPct: -26, yPct: 10, scale: 0.95, rotation: 22, floatDuration: 4.1, floatAmpY: 14, floatAmpX: 6, floatRot: -9, parallax: 26, mobileVisible: true },
      { id: 'm4', kind: 'tea-leaf', layer: 'midground', xPct: 28, yPct: 8, scale: 1.0, rotation: 40, floatDuration: 3.9, floatAmpY: 14, floatAmpX: -7, floatRot: 11, parallax: 28, mobileVisible: true },
      { id: 'm5', kind: 'milk-drop', layer: 'midground', xPct: -32, yPct: -6, scale: 0.9, rotation: -12, floatDuration: 4.5, floatAmpY: 12, floatAmpX: 9, floatRot: 6, parallax: 24, mobileVisible: false },
      { id: 'm6', kind: 'tea-leaf', layer: 'foreground', xPct: 21, yPct: -22, scale: 1.1, rotation: -16, floatDuration: 3.5, floatAmpY: 16, floatAmpX: -10, floatRot: 12, parallax: 42, mobileVisible: true },
      { id: 'm7', kind: 'ice-cube', layer: 'foreground', xPct: 34, yPct: 14, scale: 0.85, rotation: -35, floatDuration: 3.7, floatAmpY: 12, floatAmpX: 8, floatRot: -14, parallax: 46, mobileVisible: false },
      { id: 'm8', kind: 'matcha-dust', layer: 'foreground', xPct: -19, yPct: -20, scale: 0.95, rotation: 24, floatDuration: 4.2, floatAmpY: 10, floatAmpX: -8, floatRot: 8, parallax: 38, mobileVisible: false },
    ],
  },
  {
    id: 'caramel-cloud',
    index: 1,
    name: 'Caramel Cloud',
    heroWord: 'CARAMEL',
    category: 'Coffee',
    tagline: 'Velvet cold foam over golden salted caramel espresso',
    description:
      'Double-pulled espresso folded into slow-cooked amber caramel ribbons, crowned with aerated cream foam and roasted coffee aromatics.',
    ingredientSummary: 'Coffee beans, caramel cubes, cream and ribbons',
    cupImagePath: '/src/assets/images/cup_caramel_cloud_1797333164468.jpg',
    basePrice: 6.45,
    palette: {
      deep: '#57321D',
      mid: '#BC8246',
      light: '#EED4AD',
      spotlight: '#84502B',
      textPrimary: '#FDF7EE',
      textMuted: '#EED4AD',
      headlineColor: '#BC8246',
      ctaBg: '#EED4AD',
      ctaText: '#3A1F10',
      surfaceTint: 'rgba(238, 212, 173, 0.12)',
      borderTint: 'rgba(238, 212, 173, 0.25)',
      isLightStage: false,
    },
    tastingNotes: ['Burnt sugar', 'Dark roast', 'Silky foam'],
    editorialPrep:
      'Amber sugar is caramelized slowly with sea salt before meeting freshly pulled espresso over ice, finished with a cloud of cold-whipped cream that drifts slowly downward.',
    particles: [
      { id: 'c1', kind: 'caramel-ribbon', layer: 'background', xPct: -32, yPct: -22, scale: 1.25, rotation: -18, floatDuration: 5.0, floatAmpY: 12, floatAmpX: 8, floatRot: 5, parallax: 14, mobileVisible: true },
      { id: 'c2', kind: 'cream-swirl', layer: 'background', xPct: 33, yPct: -24, scale: 1.1, rotation: 22, floatDuration: 5.2, floatAmpY: 11, floatAmpX: -9, floatRot: -6, parallax: 12, mobileVisible: false },
      { id: 'c3', kind: 'coffee-bean', layer: 'midground', xPct: -27, yPct: 10, scale: 1.0, rotation: 35, floatDuration: 3.9, floatAmpY: 14, floatAmpX: 6, floatRot: 14, parallax: 26, mobileVisible: true },
      { id: 'c4', kind: 'caramel-cube', layer: 'midground', xPct: 27, yPct: 12, scale: 0.95, rotation: -24, floatDuration: 4.3, floatAmpY: 13, floatAmpX: -7, floatRot: -10, parallax: 28, mobileVisible: true },
      { id: 'c5', kind: 'coffee-bean', layer: 'midground', xPct: 24, yPct: -14, scale: 0.85, rotation: -45, floatDuration: 4.1, floatAmpY: 12, floatAmpX: 8, floatRot: 12, parallax: 24, mobileVisible: false },
      { id: 'c6', kind: 'caramel-cube', layer: 'foreground', xPct: -22, yPct: -24, scale: 1.05, rotation: 18, floatDuration: 3.6, floatAmpY: 16, floatAmpX: -10, floatRot: 10, parallax: 44, mobileVisible: true },
      { id: 'c7', kind: 'coffee-bean', layer: 'foreground', xPct: 36, yPct: 4, scale: 0.95, rotation: 12, floatDuration: 3.8, floatAmpY: 14, floatAmpX: 9, floatRot: -15, parallax: 46, mobileVisible: false },
      { id: 'c8', kind: 'caramel-ribbon', layer: 'foreground', xPct: -34, yPct: 2, scale: 0.9, rotation: -30, floatDuration: 4.4, floatAmpY: 12, floatAmpX: -7, floatRot: 7, parallax: 38, mobileVisible: false },
    ],
  },
  {
    id: 'strawberry-crush',
    index: 2,
    name: 'Strawberry Crush',
    heroWord: 'STRAWBERRY',
    category: 'Frappés',
    tagline: 'Macerated ruby berries swirled with pink sweet cream',
    description:
      'Sun-ripened strawberries crushed with raw cane syrup, layered beneath chilled milk and blush whipped berry cream.',
    ingredientSummary: 'Strawberries, leaves and pink cream splashes',
    cupImagePath: '/src/assets/images/cup_strawberry_crush_1797333164480.jpg',
    basePrice: 6.15,
    palette: {
      deep: '#B72C50',
      mid: '#F19CB3',
      light: '#FFE3E9',
      spotlight: '#D94A70',
      textPrimary: '#FFF7F9',
      textMuted: '#FFD6E0',
      headlineColor: '#F19CB3',
      ctaBg: '#FFE3E9',
      ctaText: '#7D1430',
      surfaceTint: 'rgba(255, 227, 233, 0.14)',
      borderTint: 'rgba(255, 227, 233, 0.28)',
      isLightStage: false,
    },
    tastingNotes: ['Ruby compote', 'Blush cream', 'Crisp leaf'],
    editorialPrep:
      'Halved strawberries are gently crushed with lemon zest to preserve bright fruit texture, then marbled into cold milk and topped with pink cream splashes.',
    particles: [
      { id: 's1', kind: 'pink-splash', layer: 'background', xPct: -33, yPct: -20, scale: 1.2, rotation: -15, floatDuration: 4.9, floatAmpY: 12, floatAmpX: 8, floatRot: 5, parallax: 14, mobileVisible: true },
      { id: 's2', kind: 'strawberry-leaf', layer: 'background', xPct: 33, yPct: -24, scale: 1.1, rotation: 30, floatDuration: 5.1, floatAmpY: 11, floatAmpX: -9, floatRot: 8, parallax: 12, mobileVisible: false },
      { id: 's3', kind: 'strawberry', layer: 'midground', xPct: -26, yPct: 10, scale: 0.95, rotation: -22, floatDuration: 4.0, floatAmpY: 14, floatAmpX: 7, floatRot: -10, parallax: 26, mobileVisible: true },
      { id: 's4', kind: 'pink-splash', layer: 'midground', xPct: 28, yPct: 10, scale: 1.0, rotation: 20, floatDuration: 4.2, floatAmpY: 14, floatAmpX: -8, floatRot: 7, parallax: 28, mobileVisible: true },
      { id: 's5', kind: 'strawberry-leaf', layer: 'midground', xPct: -28, yPct: -10, scale: 0.9, rotation: -40, floatDuration: 4.6, floatAmpY: 12, floatAmpX: 7, floatRot: 12, parallax: 22, mobileVisible: false },
      { id: 's6', kind: 'strawberry', layer: 'foreground', xPct: 22, yPct: -21, scale: 1.05, rotation: 16, floatDuration: 3.5, floatAmpY: 16, floatAmpX: -10, floatRot: 9, parallax: 44, mobileVisible: true },
      { id: 's7', kind: 'strawberry', layer: 'foreground', xPct: -36, yPct: 2, scale: 0.85, rotation: 28, floatDuration: 3.8, floatAmpY: 12, floatAmpX: 8, floatRot: -12, parallax: 46, mobileVisible: false },
      { id: 's8', kind: 'strawberry-leaf', layer: 'foreground', xPct: 35, yPct: -2, scale: 0.9, rotation: -18, floatDuration: 4.1, floatAmpY: 12, floatAmpX: -7, floatRot: 9, parallax: 38, mobileVisible: false },
    ],
  },
  {
    id: 'tropical-escape',
    index: 3,
    name: 'Tropical Escape',
    heroWord: 'MANGO',
    category: 'Fruit Refreshers',
    tagline: 'Golden mango nectar charged with tart passion fruit',
    description:
      'Lush golden mango puree brightened with crisp passion fruit seeds and chilled citrus juice for an instant sunlit refresher.',
    ingredientSummary: 'Mango, passion fruit, tropical leaves and golden juice',
    cupImagePath: '/src/assets/images/cup_tropical_escape_1797333164245.jpg',
    basePrice: 5.95,
    palette: {
      deep: '#E98B13',
      mid: '#FFC443',
      light: '#FFF0AF',
      spotlight: '#FFD36B',
      textPrimary: '#241102',
      textMuted: '#4A2606',
      headlineColor: '#FFF0AF',
      ctaBg: '#241102',
      ctaText: '#FFF0AF',
      surfaceTint: 'rgba(36, 17, 2, 0.08)',
      borderTint: 'rgba(36, 17, 2, 0.22)',
      isLightStage: true,
    },
    tastingNotes: ['Ripe mango', 'Tart passion fruit', 'Golden citrus'],
    editorialPrep:
      'Silky Alphonso-style mango nectar is shaken hard with ice and fresh passion fruit pulp, balancing tropical sweetness with bright natural acidity.',
    particles: [
      { id: 't1', kind: 'tropical-leaf', layer: 'background', xPct: -34, yPct: -24, scale: 1.2, rotation: -24, floatDuration: 4.8, floatAmpY: 12, floatAmpX: 9, floatRot: 6, parallax: 14, mobileVisible: true },
      { id: 't2', kind: 'golden-drop', layer: 'background', xPct: 33, yPct: -22, scale: 1.15, rotation: 18, floatDuration: 5.1, floatAmpY: 11, floatAmpX: -8, floatRot: -5, parallax: 12, mobileVisible: false },
      { id: 't3', kind: 'mango-slice', layer: 'midground', xPct: -26, yPct: 10, scale: 1.0, rotation: 24, floatDuration: 4.1, floatAmpY: 14, floatAmpX: 6, floatRot: -9, parallax: 26, mobileVisible: true },
      { id: 't4', kind: 'passionfruit', layer: 'midground', xPct: 28, yPct: 11, scale: 0.95, rotation: -16, floatDuration: 4.0, floatAmpY: 14, floatAmpX: -7, floatRot: 11, parallax: 28, mobileVisible: true },
      { id: 't5', kind: 'golden-drop', layer: 'midground', xPct: -30, yPct: -8, scale: 0.9, rotation: -20, floatDuration: 4.4, floatAmpY: 13, floatAmpX: 7, floatRot: 8, parallax: 22, mobileVisible: false },
      { id: 't6', kind: 'passionfruit', layer: 'foreground', xPct: 21, yPct: -22, scale: 1.0, rotation: 12, floatDuration: 3.6, floatAmpY: 15, floatAmpX: -10, floatRot: 10, parallax: 44, mobileVisible: true },
      { id: 't7', kind: 'mango-slice', layer: 'foreground', xPct: 35, yPct: -2, scale: 0.9, rotation: -30, floatDuration: 3.8, floatAmpY: 12, floatAmpX: 9, floatRot: -12, parallax: 46, mobileVisible: false },
      { id: 't8', kind: 'tropical-leaf', layer: 'foreground', xPct: -21, yPct: -22, scale: 0.95, rotation: 34, floatDuration: 4.2, floatAmpY: 12, floatAmpX: -8, floatRot: 7, parallax: 38, mobileVisible: false },
    ],
  },
  {
    id: 'berry-dream',
    index: 4,
    name: 'Berry Dream',
    heroWord: 'BERRY',
    category: 'Fruit Refreshers',
    tagline: 'Wild blueberry reduction steeped with culinary lavender',
    description:
      'Crushed wild blueberries infused with aromatic lavender blossoms, swirled through chilled milk over faceted ice.',
    ingredientSummary: 'Blueberries, lavender, petals and purple liquid',
    cupImagePath: '/src/assets/images/cup_berry_dream_1797333165443.jpg',
    basePrice: 6.35,
    palette: {
      deep: '#514079',
      mid: '#A28ACB',
      light: '#E5D9FA',
      spotlight: '#745FA6',
      textPrimary: '#F8F5FF',
      textMuted: '#DFD2F6',
      headlineColor: '#A28ACB',
      ctaBg: '#E5D9FA',
      ctaText: '#2A1E47',
      surfaceTint: 'rgba(229, 217, 250, 0.12)',
      borderTint: 'rgba(229, 217, 250, 0.25)',
      isLightStage: false,
    },
    tastingNotes: ['Wild blueberry', 'Floral lavender', 'Velvet milk'],
    editorialPrep:
      'Slow-steeped lavender petals infuse a cold wild-blueberry compote before cascading through chilled milk, creating deep violet marbling.',
    particles: [
      { id: 'b1', kind: 'purple-drop', layer: 'background', xPct: -33, yPct: -24, scale: 1.2, rotation: -12, floatDuration: 5.0, floatAmpY: 12, floatAmpX: 8, floatRot: 6, parallax: 14, mobileVisible: true },
      { id: 'b2', kind: 'lavender-sprig', layer: 'background', xPct: 33, yPct: -22, scale: 1.15, rotation: 24, floatDuration: 5.2, floatAmpY: 11, floatAmpX: -9, floatRot: 8, parallax: 12, mobileVisible: false },
      { id: 'b3', kind: 'blueberry', layer: 'midground', xPct: -26, yPct: 10, scale: 1.0, rotation: 18, floatDuration: 4.0, floatAmpY: 14, floatAmpX: 7, floatRot: -11, parallax: 26, mobileVisible: true },
      { id: 'b4', kind: 'petal', layer: 'midground', xPct: 28, yPct: 11, scale: 0.95, rotation: -26, floatDuration: 4.2, floatAmpY: 13, floatAmpX: -8, floatRot: 14, parallax: 28, mobileVisible: true },
      { id: 'b5', kind: 'lavender-sprig', layer: 'midground', xPct: -29, yPct: -10, scale: 0.9, rotation: -36, floatDuration: 4.5, floatAmpY: 12, floatAmpX: 6, floatRot: 9, parallax: 22, mobileVisible: false },
      { id: 'b6', kind: 'blueberry', layer: 'foreground', xPct: 21, yPct: -21, scale: 1.05, rotation: 15, floatDuration: 3.6, floatAmpY: 16, floatAmpX: -10, floatRot: 12, parallax: 44, mobileVisible: true },
      { id: 'b7', kind: 'petal', layer: 'foreground', xPct: -20, yPct: -22, scale: 0.9, rotation: 30, floatDuration: 3.8, floatAmpY: 12, floatAmpX: 8, floatRot: -14, parallax: 46, mobileVisible: false },
      { id: 'b8', kind: 'blueberry', layer: 'foreground', xPct: 35, yPct: -2, scale: 0.85, rotation: -22, floatDuration: 4.1, floatAmpY: 12, floatAmpX: -7, floatRot: 10, parallax: 38, mobileVisible: false },
    ],
  },
  {
    id: 'midnight-mocha',
    index: 5,
    name: 'Midnight Mocha',
    heroWord: 'MOCHA',
    category: 'Coffee',
    tagline: 'Molten dark chocolate ribboned into double-shot espresso',
    description:
      '70% dark chocolate ganache drizzled along the inner glass, poured over bold iced espresso and topped with dusted cocoa foam.',
    ingredientSummary: 'Chocolate chunks, cocoa, coffee beans and molten chocolate',
    cupImagePath: '/src/assets/images/cup_midnight_mocha_1797333164551.jpg',
    basePrice: 6.65,
    palette: {
      deep: '#251710',
      mid: '#62402D',
      light: '#B08B70',
      spotlight: '#4B2F20',
      textPrimary: '#F7EFE9',
      textMuted: '#D7BCA7',
      headlineColor: '#8B6247',
      ctaBg: '#E6D2C0',
      ctaText: '#1D110A',
      surfaceTint: 'rgba(176, 139, 112, 0.14)',
      borderTint: 'rgba(176, 139, 112, 0.28)',
      isLightStage: false,
    },
    tastingNotes: ['Dark ganache', 'Roasted cocoa', 'Bold espresso'],
    editorialPrep:
      'Warm dark chocolate ganache coats the chilled cup walls before bold espresso and milk are shaken over ice and crowned with cocoa-dusted foam.',
    particles: [
      { id: 'd1', kind: 'molten-ribbon', layer: 'background', xPct: -33, yPct: -22, scale: 1.2, rotation: -16, floatDuration: 5.0, floatAmpY: 12, floatAmpX: 8, floatRot: 5, parallax: 14, mobileVisible: true },
      { id: 'd2', kind: 'cocoa-dust', layer: 'background', xPct: 32, yPct: -24, scale: 1.15, rotation: 20, floatDuration: 5.2, floatAmpY: 11, floatAmpX: -9, floatRot: 6, parallax: 12, mobileVisible: false },
      { id: 'd3', kind: 'chocolate-chunk', layer: 'midground', xPct: -26, yPct: 10, scale: 1.0, rotation: 28, floatDuration: 4.0, floatAmpY: 14, floatAmpX: 7, floatRot: -10, parallax: 26, mobileVisible: true },
      { id: 'd4', kind: 'coffee-bean', layer: 'midground', xPct: 28, yPct: 10, scale: 0.95, rotation: -22, floatDuration: 4.2, floatAmpY: 14, floatAmpX: -8, floatRot: 12, parallax: 28, mobileVisible: true },
      { id: 'd5', kind: 'chocolate-chunk', layer: 'midground', xPct: -29, yPct: -10, scale: 0.9, rotation: -34, floatDuration: 4.5, floatAmpY: 12, floatAmpX: 7, floatRot: 9, parallax: 22, mobileVisible: false },
      { id: 'd6', kind: 'chocolate-chunk', layer: 'foreground', xPct: 21, yPct: -21, scale: 1.05, rotation: 16, floatDuration: 3.6, floatAmpY: 16, floatAmpX: -10, floatRot: 11, parallax: 44, mobileVisible: true },
      { id: 'd7', kind: 'coffee-bean', layer: 'foreground', xPct: -20, yPct: -22, scale: 0.9, rotation: 26, floatDuration: 3.8, floatAmpY: 12, floatAmpX: 8, floatRot: -13, parallax: 46, mobileVisible: false },
      { id: 'd8', kind: 'cocoa-dust', layer: 'foreground', xPct: 35, yPct: -2, scale: 0.9, rotation: -18, floatDuration: 4.1, floatAmpY: 12, floatAmpX: -7, floatRot: 8, parallax: 38, mobileVisible: false },
    ],
  },
];

export const MENU_BEVERAGES: MenuBeverage[] = [
  {
    id: 'matcha-ritual',
    name: 'Matcha Ritual',
    category: 'Matcha',
    heroUniverseId: 'matcha-ritual',
    basePrice: 6.25,
    shortNote: 'Hand-whisked stone-milled matcha poured over cold oat milk and ice.',
    ingredients: 'Matcha powder · Green tea · Oat milk · Ice',
    caffeine: 'Moderate',
    isSignature: true,
    accentHex: '#294D32',
    tintHex: '#E3EBCB',
  },
  {
    id: 'caramel-cloud',
    name: 'Caramel Cloud',
    category: 'Coffee',
    heroUniverseId: 'caramel-cloud',
    basePrice: 6.45,
    shortNote: 'Marbled espresso with salted amber caramel and aerated cold foam.',
    ingredients: 'Double espresso · Caramel ribbons · Cold foam · Milk',
    caffeine: 'Bold',
    isSignature: true,
    accentHex: '#57321D',
    tintHex: '#EED4AD',
  },
  {
    id: 'strawberry-crush',
    name: 'Strawberry Crush',
    category: 'Frappés',
    heroUniverseId: 'strawberry-crush',
    basePrice: 6.15,
    shortNote: 'Crushed ruby strawberries blended with pink cream and crushed ice.',
    ingredients: 'Strawberries · Cane syrup · Pink cream · Crushed ice',
    caffeine: 'Caffeine-Free',
    isSignature: true,
    accentHex: '#B72C50',
    tintHex: '#FFE3E9',
  },
  {
    id: 'tropical-escape',
    name: 'Tropical Escape',
    category: 'Fruit Refreshers',
    heroUniverseId: 'tropical-escape',
    basePrice: 5.95,
    shortNote: 'Golden mango nectar shaken with tart passion fruit pulp and citrus.',
    ingredients: 'Mango puree · Passion fruit seeds · Citrus · Ice',
    caffeine: 'Caffeine-Free',
    isSignature: true,
    accentHex: '#C86D05',
    tintHex: '#FFF0AF',
  },
  {
    id: 'berry-dream',
    name: 'Berry Dream',
    category: 'Fruit Refreshers',
    heroUniverseId: 'berry-dream',
    basePrice: 6.35,
    shortNote: 'Wild blueberry compote steeped with aromatic culinary lavender.',
    ingredients: 'Blueberries · Lavender infusion · Milk · Ice',
    caffeine: 'Caffeine-Free',
    isSignature: true,
    accentHex: '#514079',
    tintHex: '#E5D9FA',
  },
  {
    id: 'midnight-mocha',
    name: 'Midnight Mocha',
    category: 'Coffee',
    heroUniverseId: 'midnight-mocha',
    basePrice: 6.65,
    shortNote: 'Molten dark chocolate ganache, double espresso, and cocoa cold foam.',
    ingredients: '70% dark chocolate · Espresso · Cocoa foam · Ice',
    caffeine: 'Bold',
    isSignature: true,
    accentHex: '#251710',
    tintHex: '#E6D2C0',
  },
  {
    id: 'yuzu-matcha-tonic',
    name: 'Yuzu Matcha Spritz',
    category: 'Matcha',
    heroUniverseId: 'matcha-ritual',
    basePrice: 6.5,
    shortNote: 'Bright yuzu citrus layered beneath sparkling water and ceremonial matcha.',
    ingredients: 'Yuzu peel · Matcha · Sparkling water · Ice',
    caffeine: 'Moderate',
    isSignature: false,
    accentHex: '#294D32',
    tintHex: '#E3EBCB',
  },
  {
    id: 'pistachio-matcha-frappe',
    name: 'Roasted Pistachio Matcha Frappé',
    category: 'Frappés',
    heroUniverseId: 'matcha-ritual',
    basePrice: 6.95,
    shortNote: 'Blended green tea ice frappé ribboned with toasted pistachio cream.',
    ingredients: 'Matcha · Pistachio praline · Milk · Crushed ice',
    caffeine: 'Light',
    isSignature: false,
    accentHex: '#294D32',
    tintHex: '#E3EBCB',
  },
  {
    id: 'brown-butter-cortado',
    name: 'Iced Brown Butter Cortado',
    category: 'Coffee',
    heroUniverseId: 'caramel-cloud',
    basePrice: 5.85,
    shortNote: 'Short-pulled espresso shaken with toasted milk caramel and flaky salt.',
    ingredients: 'Espresso · Brown butter syrup · Whole milk · Ice',
    caffeine: 'Bold',
    isSignature: false,
    accentHex: '#57321D',
    tintHex: '#EED4AD',
  },
  {
    id: 'velvet-cacao-frappe',
    name: 'Velvet Cacao Frappé',
    category: 'Frappés',
    heroUniverseId: 'midnight-mocha',
    basePrice: 6.85,
    shortNote: 'Ice-blended dark cocoa and espresso finished with shaved dark chocolate.',
    ingredients: 'Dark cocoa · Espresso · Cacao nibs · Crushed ice',
    caffeine: 'Moderate',
    isSignature: false,
    accentHex: '#251710',
    tintHex: '#E6D2C0',
  },
  {
    id: 'hibiscus-berry-cooler',
    name: 'Hibiscus Berry Cooler',
    category: 'Fruit Refreshers',
    heroUniverseId: 'strawberry-crush',
    basePrice: 5.75,
    shortNote: 'Chilled crimson hibiscus tisane shaken with crushed strawberry puree.',
    ingredients: 'Hibiscus flower · Strawberry puree · Lemon · Ice',
    caffeine: 'Caffeine-Free',
    isSignature: false,
    accentHex: '#B72C50',
    tintHex: '#FFE3E9',
  },
  {
    id: 'passion-pomelo-fizz',
    name: 'Passion Pomelo Fizz',
    category: 'Fruit Refreshers',
    heroUniverseId: 'tropical-escape',
    basePrice: 5.9,
    shortNote: 'Sparkling mineral refresher with fresh passion fruit pulp and pomelo.',
    ingredients: 'Passion fruit · Pomelo · Sparkling mineral · Ice',
    caffeine: 'Caffeine-Free',
    isSignature: false,
    accentHex: '#C86D05',
    tintHex: '#FFF0AF',
  },
];
