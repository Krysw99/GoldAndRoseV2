/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type CategoryType = 'customRing' | 'weddingBand' | 'mensBand' | 'pendant' | 'earrings' | 'tennisBracelet' | 'repair';
export type MaterialType = 'gold' | 'silver' | 'platinum';
export type MetalColorType = 'Yellow' | 'White' | 'Rose';
export type StoneSourceType = 'our' | 'customer';

export interface CenterStone {
  carats: string;
  shape: string;
  setting: string;
  type: string;
  origin: string;
  isSpecialtyCut?: boolean;
}

export interface MeleeItem {
  qty: string;
  carat: string;
  size: string;
}

export interface FancyItem {
  qty: string;
  shape: string;
  sizeIdx: number;
}

export interface ClientStoneItem {
  qty: string;
  carats: string;
  size?: string;
  type: 'Center' | 'Fancy' | 'Melee';
  shape?: string;
  sizeIdx?: number;
}

export interface AddonItem {
  fee: string;
  desc: string;
}

export interface DesignNote {
  text: string;
}

export interface RepairSelection {
  id: string;
  type: string;
  name: string;
  qty: number;
  extraQty?: number;
  option?: string;
  customPrice?: number;
  price: number;
}

export type RingTierId = 'simple' | 'classicAccent' | 'detailed' | 'intricateDesign' | 'complexArtisan';

export interface JewelryItem {
  id: string;
  category: CategoryType;
  customTitle?: string;
  pricingMethod?: 'grams' | 'tiered';
  selectedTier?: RingTierId;
  stoneSource: StoneSourceType;
  custCenterCt: string;
  custMeleeCount: string;
  material: MaterialType;
  metalColor: MetalColorType;
  goldKarat: number;
  fancy: FancyItem[];
  melee: MeleeItem[];
  clientStones: ClientStoneItem[];
  addons: AddonItem[];
  showEngraving: boolean;
  engravingText: string;
  engravingFont: string;
  designNotes: DesignNote[];
  discount: string;
  discountType: '%' | '$';
  applyDesignFee: boolean;
  referenceSketch?: string | null;
  referencePhoto?: string | null;
  referenceSketches?: string[];
  referencePhotos?: string[];
  
  // Mens Band specific
  mbSize?: string;
  mbWidth?: string;
  mbThickness?: string;
  mbProfile?: string;
  mbOverrideWeight?: boolean;
  mbManualGrams?: string;
  goldGrams: string;

  // Pendant specific
  pDimensions?: string;
  centerStone?: CenterStone;
  centerStones?: CenterStone[];

  // Tennis Bracelet specific
  tbLength?: number;
  tbShape?: string;
  tbSizeRound?: string;
  tbSizeIdx?: number;
  tbManualStones?: string;
  tbManualGrams?: string;
  tbManualCarats?: string;

  // Earrings specific
  backingType?: string;
  centerStone2?: CenterStone;

  // Custom Ring / Wedding Band specific
  cRingSize?: string;
  cBandWidth?: string;
  cBandThickness?: string;
  bandStyle?: string;
  showCenterStone?: boolean;
  repairs?: RepairSelection[];
  repairNotes?: string;
  overridePrice?: number | null;
}

export interface QuoteSession {
  id: string;
  cName: string;
  cPhone: string;
  cEmail: string;
  employeeId?: string;
  jobNum: string;
  jobDesc: string;
  applyTax: boolean;
  notes: string;
  activeSubTab: string; // ID of ring or 'summary'
  rings: JewelryItem[];
  scrapCredit: number;
  signatureImg: string | null;
  referenceSketch: string | null;
  referencePhoto: string | null;
  overridePrices?: { gold?: number; silver?: number; platinum?: number };
  wholesaleProfileId?: string;
  customGrandTotal?: number | null;
  customGrandTotalIsInclusive?: boolean;
  discount?: string;
  discountType?: '%' | '$';
}

export interface ScrapItem {
  weight: string | number;
  material: MaterialType;
  purity: number | string; // direct percentage (e.g. 58.33 for 58.33%, 55.9 for 55.9%)
  rate: number | string; // rate percentage, e.g. 85 for 85%
  purityMode?: 'karat' | 'manual'; // 'karat' (preset dropdown) or 'manual' (numeric percentage)
  karatOption?: string; // e.g. '14k', '24k', '925', '950', etc.
}

export interface ScrapTransaction {
  id: string;
  date: string;
  timestamp?: number;
  name: string;
  phone: string;
  address: string;
  driversLicense: string;
  employeeId?: string;
  stoneRemovalQty: string;
  spotPrices: {
    gold: number;
    silver: number;
    platinum: number;
  };
  items: ScrapItem[];
  summary: string;
  total: string;
  image: string | null; // ID Image
  goldImage?: string | null; // Photo of scanned gold / items on record
  signature?: string | null;
  syncPending?: boolean;
}

export type StoneOrderStatus = 'to_order' | 'ordered';

export interface StoneOrderRecord {
  status: StoneOrderStatus;
  sourceTag?: string;
}

export interface QuoteTransaction {
  id: string;
  date: string;
  timestamp?: number;
  name: string;
  phone: string;
  employeeId?: string;
  summary: string;
  total: string;
  fullData: QuoteSession;
  isWholesale: boolean;
  spotPrices?: {
    gold: number;
    silver: number;
    platinum: number;
  };
  stoneOrders?: Record<string, StoneOrderRecord>;
  confirmed?: boolean;
  confirmedAt?: number | null;
  syncPending?: boolean;
}

export interface CenterStoneRates {
  [stoneType: string]: {
    [origin: string]: number; // Natural / Lab -> rate
  };
}

export interface RepairPricingSettings {
  resizeUp14kThin_base: number;
  resizeUp14kThin_extra: number;
  resizeUp14kThick_base: number;
  resizeUp14kThick_extra: number;
  resizeUp18k_base: number;
  resizeUp18k_extra: number;
  resizeUp22k_base: number;
  resizeUp22k_extra: number;
  resizeDownFlat: number;
  stretchRing: number;
  resetMelee: number;
  resetCenter: number;
  laserEngravingSimple: number;
  laserEngravingAdvanced: number;
  prongRetip: number;
  replatingBase: number;
  replatingOptionRhodium: number;
  replatingOption14kYellow: number;
  replatingOption24k: number;
  replatingOptionBlackRuthenium: number;
  replatingOptionNickel: number;
  replatingOptionRose: number;
  laserChainRepair: number;
  simplePolishCleanup: number;
  heavyCleanupPolishMin: number;
  heavyCleanupPolishMax: number;
}

export interface WholesaleSettings {
  goldSpotPremium: number;
  laborPerGram: number;
  settingMelee: number;
  settingFancy: number;
  settingCenter: number;
  designFee: number;
  stoneCenterPerCt: number;
  meleeRates: {
    [size: string]: number;
  };
  fancyRates: {
    [shape: string]: number;
  };
  repairPricing?: RepairPricingSettings;
}

export interface AppSettings {
  settingFeeCenterPerCt: number;
  settingFeeMeleePerSt: number;
  settingFeeFancyPerSt: number;
  meleePricePerCt: number;
  fancyPricePerCt: number;
  earringMeleePricePerCt: number;
  earringFancyPricePerCt: number;
  tennisMeleePricePerCt: number;
  tennisFancyPricePerCt: number;
  tennisLaborRetail: number;
  
  centerStoneRates: CenterStoneRates;
  centerStoneRawRates: CenterStoneRates;
  specialtyCutPricePerCt?: number;
  rawCostRates: {
    melee: number;
    fancy: number;
    center: number;
  };
  
  goldPricesPerGram: { [karat: number]: number };
  platinumPricePerGram: number;
  silverPricePerGram: number;
  
  earringGoldPricesPerGram: { [karat: number]: number };
  earringPlatinumPricePerGram: number;
  earringSilverPricePerGram: number;
  
  tennisGoldPricesPerGram: { [karat: number]: number };
  tennisPlatinumPricePerGram: number;
  tennisSilverPricePerGram: number;
  mensBandGoldPricesPerGram?: { [karat: number]: number };
  mensBandPlatinumPricePerGram?: number;
  mensBandSilverPricePerGram?: number;
  tennisMeleePricePerCtRaw: number;
  tennisFancyPricePerCtRaw: number;
  showRawCostOnQuoteTab: boolean;
  
  storeName?: string;
  storeSubName?: string;
  storeAddress?: string;
  storeContact?: string;
  
  wixStoreUrl?: string;
  wixCartSlug?: string;
  wixAccessToken?: string;
  wixIntegrationMode?: string;
  wixWebhookUrl?: string;
  wixProductId?: string;
  wixBaseUnitPrice?: number;
  
  retailGoldPremium?: number;
  retailSilverPremium?: number;
  retailPlatinumPremium?: number;
  
  rawMeleeRates?: {
    [size: string]: number;
  };
  rawFancyRates?: {
    [shape: string]: number;
  };
  cubanMultipliers?: CubanMultiplierRange[];
  tennisDiamondPricePerCt?: number;
  tennisMultipliers?: TennisMultiplierRange[];
  
  retailRepairPricing?: RepairPricingSettings;
  
  // Engagement & Wedding Band Retail Tier Pricing
  ringTierGrams?: Partial<Record<RingTierId, number>>;
  ringTierPrices?: Partial<Record<RingTierId, number>>;

  // Deposit & Cancellation Policy Pricing & Terms
  cancellationPolicy?: DepositCancellationPolicySettings;
  
  wholesale: WholesaleSettings;
  wholesaleProfiles?: WholesaleProfile[];
}

export interface DepositCancellationPolicySettings {
  depositPercent: number;
  cadDesignFee: number;
  waxMoldFee: number;
  castingFee: number;
  benchLaborPerHour: number;
  alloyPerGram: number;
  refundPolicyMode?: 'no_refund_final_sale' | 'store_credit' | 'refund_window';
  refundProcessingDays?: string;
  warrantyMonths?: number;
  freeResizingYears?: number;
  complimentarySizingDays?: number;
}

export interface WholesaleProfile {
  id: string;
  name: string;
  settings: WholesaleSettings;
}

export interface CubanMultiplierRange {
  minWidth: number;
  maxWidth: number;
  multiplier: number;
}

export interface TennisMultiplierRange {
  minWidth: number;
  maxWidth: number;
  multiplier: number;
}
