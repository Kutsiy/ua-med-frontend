export interface PharmacyPrice {
  id: string;
  name: string;
  address: string;
  distance: string;
  price: number;
  oldPrice?: number;
  inStock: boolean;
  stockCount?: number;
  phone?: string;
  workingHours?: string;
  is24h?: boolean;
}

export interface MedicineReview {
  id: string;
  author: string;
  date: string;
  rating: number;
  comment: string;
  verifiedPurchase?: boolean;
  likes?: number;
}

export interface MedicineCharacteristic {
  label: string;
  value: string;
}

export interface MedicineFaqItem {
  question: string;
  answer: string;
}

export interface MedicineMiniItem {
  id?: string;
  name: string;
  form: string;
  price: number;
  oldPrice?: number;
  rating?: number;
  reviewsCount?: number;
  image?: string;
  inStock?: boolean;
  badge?: string;
  category?: string;
}

export interface MedicineDetail {
  id: string;
  name: string;
  tradeName?: string;
  activeSubstance: string;
  atxCode?: string;
  pharmaGroup?: string;
  mechanismOfAction?: string;
  form: string;
  dosage: string;
  packageQuantity?: string;
  barcode?: string;
  category: string;
  categoryKey?: string;
  manufacturer: string;
  country: string;
  prescriptionRequired: boolean;
  storageTemp: string;
  shelfLife?: string;
  registrationNumber: string;
  rating: number;
  reviewsCount: number;
  minPrice: number;
  maxPrice: number;
  pharmaciesCount: number;
  images: string[];
  description: string;
  indications: string[];
  contraindications: string[];
  warnings?: string[];
  pregnancy?: string;
  breastfeeding?: string;
  children?: string;
  elderly?: string;
  dosageAndAdministration: string;
  dosageRegimen?: string;
  applicationMethod?: string;
  sideEffects: string[];
  drugInteractions?: string[];
  overdose?: string;
  composition: string;
  dosagesAvailable?: string[];
  pharmacyPrices?: PharmacyPrice[];
}
