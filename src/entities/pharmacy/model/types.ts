export interface PharmacyScheduleItem {
  day: string;
  hours: string;
  isToday?: boolean;
}

export interface PharmacyAssortmentItem {
  id: string;
  name: string;
  form: string;
  price: number;
  medicineId?: string;
}

export interface PharmacyDetail {
  id: string;
  name: string;
  chain: string;
  city: string;
  address: string;
  isOpen: boolean;
  statusText: string;
  todayHours: string;
  rating: number;
  reviewsCount: number;
  coordinates: [number, number];
  routeUrl: string;
  phone: string;
  schedule: PharmacyScheduleItem[];
  assortment: PharmacyAssortmentItem[];
}
