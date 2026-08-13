import { MedicineDetail } from '../model/details-types';
import { MEDICINE } from '../__mock__/medicineDetailData';
import { MEDICINES } from '../__mock__/medicines';

const MEDICINE_DETAILS_MAP: Record<string, Partial<MedicineDetail>> = {
  analgin: {
    id: 'analgin',
    name: 'Анальгін-Здоров’я 500 мг №10',
    activeSubstance: 'Метамізол натрію (Metamizole sodium)',
    form: 'Таблетки, 500 мг, №10',
    dosage: '500 мг',
    category: 'Знеболювальні',
    manufacturer: 'Здоров’я ТОВ',
    country: 'Україна',
    prescriptionRequired: false,
    storageTemp: 'від +15°C до +25°C',
    registrationNumber: 'UA/4512/01/01',
    rating: 4.2,
    reviewsCount: 90,
    minPrice: 18,
    maxPrice: 26,
    pharmaciesCount: 145,
    images: [
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1577401239170-897942555fb3?q=80&w=800&auto=format&fit=crop',
    ],
    description:
      'Анальгін-Здоров’я — класичний анальгетик та антипіретик швидкої дії. Використовується для усунення больового синдрому малої та середньої інтенсивності різних ґенезів (головний, зубний біль, невралгія).',
    indications: [
      'Головний та зубний біль',
      'Невралгії та міалгії',
      'Коліки (ниркова, печінкова, кишкова) у складі комбінованої терапії',
      'Гарячковий синдром при інфекційно-запальних захворюваннях',
    ],
    contraindications: [
      'Підвищена чутливість до метамізолу натрію',
      'Порушення покрівлення (гранулоцитопенія, агранулоцитоз)',
      'Виражені порушення функції печінки або нирок',
      'Бронхіальна астма',
      'Вагітність та період лактації',
    ],
    dosageAndAdministration:
      'Дорослим та підліткам від 14 років: по 1 таблетці (500 мг) 1-3 рази на добу після їди. Максимальна разова доза — 1000 мг, добова — 3000 мг.',
    sideEffects: [
      'Алергічні реакції (кропив’янка, висип)',
      'Зниження артеріального тиску',
      'Транзиторні порушення функції нирок',
    ],
    composition:
      'Діюча речовина: metamizole sodium - 500 мг; допоміжні речовини: крохмаль картопляний, кальцію стеарат, тальк.',
    dosagesAvailable: ['500 мг №10', '500 мг №20'],
    pharmacyPrices: [
      {
        id: 'p-an1',
        name: 'АНЦ',
        address: 'просп. Шевченка, 12, Одеса',
        distance: '0.4 км',
        price: 18,
        oldPrice: 22,
        inStock: true,
        stockCount: 20,
        phone: '+380 (800) 304-000',
        workingHours: '08:00 - 21:00',
      },
      {
        id: 'p-an2',
        name: 'Подорожник',
        address: 'вул. Канатна, 18, Одеса',
        distance: '0.8 км',
        price: 20,
        inStock: true,
        stockCount: 14,
        phone: '+380 (800) 303-111',
        workingHours: '08:00 - 22:00',
      },
      {
        id: 'p-an3',
        name: 'Бажаємо Здоров’я',
        address: 'вул. Грецька, 30, Одеса',
        distance: '1.2 км',
        price: 22,
        inStock: true,
        stockCount: 9,
        phone: '+380 (800) 500-440',
        workingHours: 'Цілодобово',
        is24h: true,
      },
    ],
  },
  paracetamol: {
    id: 'paracetamol',
    name: 'Парацетамол-Дарниця 500 мг №10',
    activeSubstance: 'Парацетамол (Paracetamol)',
    form: 'Таблетки, 500 мг, №10',
    dosage: '500 мг',
    category: 'Знеболювальні та жарознижувальні',
    manufacturer: 'Фармацевтична компанія «Дарниця»',
    country: 'Україна',
    prescriptionRequired: false,
    storageTemp: 'від +15°C до +25°C',
    registrationNumber: 'UA/2941/01/01',
    rating: 4.5,
    reviewsCount: 120,
    minPrice: 24,
    maxPrice: 32,
    pharmaciesCount: 356,
    images: [
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?q=80&w=800&auto=format&fit=crop',
    ],
    description:
      'Парацетамол-Дарниця має анальгетичну, жарознижувальну та слабку протизапальну дію. Базовий препарат першої лінії при підвищеній температурі та больовому синдромі.',
    indications: ['Гарячка при ГРВІ та грипі', 'Головний та зубний біль', 'Альгодисменорея'],
    contraindications: [
      'Тяжкі порушення функції печінки та нирок',
      'Гіперчутливість до парацетамолу',
    ],
    dosageAndAdministration:
      'Дорослим по 1-2 таблетки (500-1000 мг) до 4 разів на добу. Добова доза не більше 4000 мг.',
    sideEffects: ['Алергічні реакції', 'Нудота при перевищенні доз'],
    composition: 'Парацетамол 500 мг, допоміжні речовини.',
    dosagesAvailable: ['500 мг №10', '500 мг №20'],
    pharmacyPrices: [
      {
        id: 'p-pr1',
        name: 'Бажаємо Здоров’я',
        address: 'вул. Дерибасівська, 5, Одеса',
        distance: '0.3 км',
        price: 24,
        inStock: true,
        stockCount: 45,
        workingHours: 'Цілодобово',
        is24h: true,
      },
    ],
  },
  amoxil: {
    id: 'amoxil',
    name: 'Амоксил 500 мг №20',
    activeSubstance: 'Амоксицилін (Amoxicillin)',
    form: 'Капсули, 500 мг, №20',
    dosage: '500 мг',
    category: 'Антибіотики',
    manufacturer: 'Київмедпрепарат',
    country: 'Україна',
    prescriptionRequired: true,
    storageTemp: 'від +15°C до +25°C',
    registrationNumber: 'UA/1824/01/02',
    rating: 4.7,
    reviewsCount: 85,
    minPrice: 132,
    maxPrice: 155,
    pharmaciesCount: 178,
    images: [
      'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?q=80&w=800&auto=format&fit=crop',
    ],
    description:
      'Амоксил — антибактеріальний засіб широкого спектра дії групи напівсинтетичних пеніцилінів.',
    indications: ['Інфекції дихальних шляхів', 'Інфекції сечостатевої системи', 'Інфекції шкіри'],
    contraindications: ['Гіперчутливість до пеніцилінів', 'Інфекційний мононуклеоз'],
    dosageAndAdministration: 'За призначенням лікаря. Зазвичай по 500 мг кожні 8 годин.',
    sideEffects: ['Дисбактеріоз', 'Висипання на шкірі'],
    composition: 'Амоксициліну тригідрат 500 мг.',
    dosagesAvailable: ['250 мг №20', '500 мг №20'],
    pharmacyPrices: [
      {
        id: 'p-am1',
        name: 'Аптека Доброго Дня',
        address: 'просп. Академіка Глушка, 14, Одеса',
        distance: '1.2 км',
        price: 132,
        inStock: true,
        workingHours: '08:00 - 21:00',
      },
    ],
  },
  vitaminD3: {
    id: 'vitaminD3',
    name: 'Аквадетрим Вітамін D3 4000 МО 10 мл',
    activeSubstance: 'Колекальциферол (Vitamin D3)',
    form: 'Краплі для перорального застосування',
    dosage: '4000 МО/мл',
    category: 'Вітаміни та мікроелементи',
    manufacturer: 'Medana Pharma',
    country: 'Польща',
    prescriptionRequired: false,
    storageTemp: 'від +15°C до +25°C',
    registrationNumber: 'UA/9041/01/01',
    rating: 4.9,
    reviewsCount: 412,
    minPrice: 215,
    maxPrice: 245,
    pharmaciesCount: 142,
    images: [
      'https://images.unsplash.com/photo-1577401239170-897942555fb3?q=80&w=800&auto=format&fit=crop',
    ],
    description:
      'Аквадетрим регулює обмін кальцію та фосфору, зміцнює імунітет та підтримує кісткову систему.',
    indications: ['Профілактика та лікування дефіциту вітаміну D3', 'Рахіт', 'Остеопороз'],
    contraindications: ['Гіперкальціємія', 'Гіпервітаміноз D'],
    dosageAndAdministration: 'Зазвичай 1-2 краплі на добу під час їди.',
    sideEffects: ['Рідко алергічні реакції'],
    composition: 'Колекальциферол 4000 МО в 1 мл.',
    dosagesAvailable: ['10 мл', '15 мл'],
    pharmacyPrices: [
      {
        id: 'p-vd1',
        name: 'Аптека Здоров’я',
        address: 'вул. Торгова, 2, Одеса',
        distance: '0.5 км',
        price: 215,
        inStock: true,
        workingHours: '08:00 - 20:00',
      },
    ],
  },
};

export function getMedicineDetailById(id?: string): MedicineDetail {
  let result: MedicineDetail = MEDICINE;

  if (id && MEDICINE_DETAILS_MAP[id]) {
    result = { ...MEDICINE, ...MEDICINE_DETAILS_MAP[id] };
  } else if (id) {
    const found = MEDICINES.find((m) => m.id === id);
    if (found) {
      result = {
        ...MEDICINE,
        id: found.id,
        name: found.name,
        form: found.form,
        category: found.category,
        manufacturer: found.manufacturer,
        country: found.country,
        dosage: found.dosage,
        minPrice: found.price,
        maxPrice: Math.round(found.price * 1.25),
        rating: found.rating,
        reviewsCount: found.reviews,
        pharmaciesCount: found.pharmaciesCount,
        activeSubstance: found.name,
        description: `${found.name} (${found.form}) — якісний медичний препарат виробника ${found.manufacturer} (${found.country}). Ефективний засіб у категорії "${found.category}".`,
        indications: [
          `Лікування та профілактика захворювань у категорії ${found.category}`,
          'Призначається за рекомендацією спеціаліста',
        ],
        pharmacyPrices: [
          {
            id: `p-${found.id}`,
            name: found.pharmacyName || 'Подорожник',
            address: 'просп. Шевченка, 10, Одеса',
            distance: `${found.distance} км`,
            price: found.price,
            inStock: found.inStock,
            stockCount: 10,
            workingHours: '08:00 - 21:00',
          },
        ],
      };
    }
  }

  const actualPharmaciesCount = result.pharmacyPrices?.length || result.pharmaciesCount || 0;
  return { ...result, pharmaciesCount: actualPharmaciesCount };
}
