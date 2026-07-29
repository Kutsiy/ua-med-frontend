export interface MedicineItem {
  id: string;
  name: string;
  form: string;
  formKey: string;
  category: string;
  categoryKey: string;
  manufacturer: string;
  country: string;
  dosage: string;
  availability: string[];
  price: number;
  rating: number;
  reviews: number;
  inStock: boolean;
  pharmaciesCount: number;
  distance: number;
  pharmacyName?: string;
}
