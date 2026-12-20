import { PharmacyDetail } from './types';

export const DEFAULT_PHARMACY_DETAIL: PharmacyDetail = {
  id: 'p-1',
  name: 'Аптека №1 «Подорожник»',
  chain: 'Мережа аптек «Подорожник»',
  city: 'Київ',
  address: 'вул. Хрещатик, 22, Київ',
  isOpen: true,
  statusText: 'Відкрито зараз',
  todayHours: 'Сьогодні: 08:00 – 22:00',
  rating: 4.8,
  reviewsCount: 218,
  coordinates: [50.4501, 30.5234],
  routeUrl: 'https://www.openstreetmap.org/?mlat=50.4501&mlon=30.5234#map=16/50.4501/30.5234',
  phone: '+38 (044) 123-45-67',
  schedule: [
    { day: 'Понеділок', hours: '08:00 – 22:00' },
    { day: 'Вівторок', hours: '08:00 – 22:00' },
    { day: 'Середа', hours: '08:00 – 22:00', isToday: true },
    { day: 'Четвер', hours: '08:00 – 22:00' },
    { day: 'П\'ятниця', hours: '08:00 – 22:00' },
    { day: 'Субота', hours: '09:00 – 21:00' },
    { day: 'Неділя', hours: '10:00 – 20:00' },
  ],
  assortment: [
    { id: 'm-1', name: 'Нурофен Форте', form: '400 мг, 24 шт.', price: 89, medicineId: 'nurofen' },
    { id: 'm-2', name: 'Парацетамол', form: '500 мг, 20 шт.', price: 32, medicineId: 'paracetamol' },
    { id: 'm-3', name: 'Амоксицилін', form: '500 мг, 16 шт.', price: 74, medicineId: 'amoxil' },
    { id: 'm-4', name: 'Ентеросгель', form: 'паста, 225 г', price: 168 },
    { id: 'm-5', name: 'Німесил', form: '100 мг, 9 шт.', price: 145 },
    { id: 'm-6', name: 'Вітамін D3', form: '1000 МО, 60 шт.', price: 119, medicineId: 'vitaminD3' },
  ],
};
