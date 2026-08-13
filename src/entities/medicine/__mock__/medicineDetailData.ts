import { MedicineDetail, MedicineMiniItem } from '../model/details-types';

export const MEDICINE: MedicineDetail = {
  id: 'nurofen-forte-400',
  name: 'Нурофен Форте 400 мг №24',
  tradeName: 'Нурофен Форте',
  activeSubstance: 'Ібупрофен (Ibuprofen)',
  atxCode: 'M01AE01',
  pharmaGroup: 'Нестероїдні протизапальні та протиревматичні засоби. Похідні пропіонової кислоти.',
  mechanismOfAction:
    'Пригнічує фермент циклооксигеназу (ЦОГ-1 та ЦОГ-2), що призводить до гальмування синтезу простагландинів — медіаторів болю, запалення та лихоманки.',
  form: 'Таблетки, вкриті плівковою оболонкою, 400 мг',
  dosage: '400 мг',
  packageQuantity: '24 шт.',
  barcode: '5054563 09874 5',
  category: 'Знеболювальні та протизапальні',
  categoryKey: 'painkillers',
  manufacturer: 'Reckitt Benckiser Healthcare',
  country: 'Велика Британія',
  prescriptionRequired: false,
  storageTemp: 'Зберігати при температурі не вище 25 °C',
  shelfLife: '3 роки з дати виробництва',
  registrationNumber: 'UA/6854/01/02',
  rating: 4.9,
  reviewsCount: 128,
  minPrice: 145,
  maxPrice: 189,
  pharmaciesCount: 38,
  images: [
    'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1577401239170-897942555fb3?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?q=80&w=800&auto=format&fit=crop',
  ],
  description:
    'Нурофен Форте містить ібупрофен у збільшеному дозуванні (400 мг), що забезпечує подвійну дію проти вираженого головного, зубного, м’язового болю, гарячки та симптомів застуди. Починає діяти вже через 15 хвилин та зберігає ефект до 8 годин.',
  indications: [
    'Головний біль, мігрень',
    'Зубний біль',
    'Біль у спині, суглобах та м’язах',
    'Первинна дисменорея (менструальний біль)',
    'Гарячка та симптомний біль при застуді й грипі',
  ],
  contraindications: [
    'Підвищена чутливість до ібупрофену або інших компонентів препарату',
    'Виразкова хвороба шлунка та 12-палої кишки в стадії загострення',
    'Тяжка серцева, печінкова або ниркова недостатність',
    'III триместр вагітності',
    'Дитячий вік до 12 років або маса тіла менше 40 кг',
  ],
  warnings: [
    'З обережністю застосовувати у пацієнтів із шлунково-кишковими захворюваннями в анамнезі.',
    'Побічні ефекти можна мінімізувати шляхом прийому найменшої ефективної дози протягом найкоротшого часу.',
    'При появі ознак шлунково-кишкової кровотечі негайно припинити прийом препарату.',
  ],
  pregnancy:
    'Прийом у III триместрі вагітності суворо протипоказаний (загроза пригнічення переймів та передчасного закриття артеріальної протоки). У I та II триместрах застосування можливе лише за суворими медичними показаннями.',
  breastfeeding:
    'Ібупрофен та його метаболіти потрапляють у грудне молоко у дуже незначній кількості. При короткочасному прийомі припинення годування груддю зазвичай не потрібне.',
  children: 'Препарат протипоказаний дітям віком до 12 років (або з масою тіла менше 40 кг).',
  elderly:
    'У пацієнтів похилого віку підвищена частота побічних реакцій. Слід застосовувати найменшу ефективну дозу під ретельним наглядом.',
  dosageRegimen:
    'Дорослим та дітям від 12 років: по 1 таблетці (400 мг) кожні 4-6 годин за потреби. Максимальна добова доза — 1200 мг (3 таблетки). Не приймати більше 3 таблеток на добу. Курс лікування без консультації лікаря — не більше 5 днів.',
  applicationMethod:
    'Приймати внутрішньо, після їжі, запиваючи водою. Не розжовувати (таблетки вкриті плівковою оболонкою). При шлунковому дискомфорті приймати під час їжі.',
  dosageAndAdministration:
    'Дорослим та дітям віком від 12 років: по 1 таблетці (400 мг) кожні 4–6 годин за потреби. Максимальна добова доза — 1200 мг (3 таблетки). Запивати водою після їди.',
  sideEffects: [
    'Найчастіші (≥1/100): нудота, диспепсія, біль у животі, печія, головний біль, запаморочення.',
    'Рідкісні: шлунково-кишкові кровотечі, виразки шлунку, алергічні реакції (висип, свербіж, набряк Квінке), бронхоспазм.',
  ],
  drugInteractions: [
    'Іншими НПЗЗ та ацетилсаліциловою кислотою (підвищений ризик кровотеч);',
    'Антикоагулянтами (варфарин);',
    'Діуретиками та антигіпертензивними засобами (зниження ефекту);',
    'Літієм та метотрексатом (підвищення концентрації).',
  ],
  overdose:
    'Симптоми: нудота, блювання, біль у животі, запаморочення, сонливість, у тяжких випадках — пригнічення дихання, ниркова недостатність.\nЛікування: негайно звернутися до лікаря. Симптоматична терапія, промивання шлунку (протягом 1 години після прийому).',
  composition:
    'Діюча речовина: ibuprofen - 400 мг; допоміжні речовини: кроскармелоза натрію, натрію лаурилсульфат, натрію цитрат, стеаринова кислота, гіпромелоза, макрогол, титану діоксид (Е 171).',
  dosagesAvailable: ['200 мг №10', '400 мг №12', '400 мг №24'],
  pharmacyPrices: [
    {
      id: 'p1',
      name: 'Подорожник №14',
      address: 'вул. Дерибасівська, 12, Одеса',
      distance: '0.3 км',
      price: 145,
      oldPrice: 165,
      inStock: true,
      stockCount: 12,
      phone: '+380 (800) 303-111',
      workingHours: '08:00 - 22:00',
      is24h: false,
    },
    {
      id: 'p2',
      name: 'Аптека Бажаємо Здоров’я',
      address: 'просп. Шевченка, 8/1, Одеса',
      distance: '0.7 км',
      price: 148,
      inStock: true,
      stockCount: 8,
      phone: '+380 (800) 500-440',
      workingHours: 'Цілодобово',
      is24h: true,
    },
    {
      id: 'p3',
      name: 'АНЦ (Аптека Низьких Цін)',
      address: 'вул. Рішельєвська, 25, Одеса',
      distance: '1.1 км',
      price: 152,
      oldPrice: 170,
      inStock: true,
      stockCount: 15,
      phone: '+380 (50) 456-78-90',
      workingHours: '08:00 - 21:00',
      is24h: false,
    },
  ],
};

export const ANALOGUES: MedicineMiniItem[] = [
  {
    id: 'analogue-1',
    name: 'Дексалгін 25 мг №10',
    form: 'Таблетки, вкриті оболонкою',
    price: 185,
    rating: 4.8,
    reviewsCount: 64,
    image:
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=400&auto=format&fit=crop',
    category: 'Анальгетики',
    badge: 'Швидка дія',
  },
  {
    id: 'analogue-2',
    name: 'Німесил 100 мг №30',
    form: 'Гранули для суспензії',
    price: 340,
    rating: 4.9,
    reviewsCount: 210,
    image:
      'https://images.unsplash.com/photo-1577401239170-897942555fb3?q=80&w=400&auto=format&fit=crop',
    category: 'НПЗЗ',
    badge: 'Топ продажів',
  },
  {
    id: 'analogue-3',
    name: 'Напрофф 550 мг №10',
    form: 'Таблетки',
    price: 135,
    rating: 4.6,
    reviewsCount: 32,
    image:
      'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?q=80&w=400&auto=format&fit=crop',
    category: 'Анальгетики',
  },
  {
    id: 'analogue-4',
    name: 'Кетанов 10 мг №20',
    form: 'Таблетки',
    price: 98,
    rating: 4.7,
    reviewsCount: 95,
    image:
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=400&auto=format&fit=crop',
    category: 'Сильний біль',
  },
];

export const SUBSTITUTES: MedicineMiniItem[] = [
  {
    id: 'sub-1',
    name: 'Ібупрофен-Дарниця 400 мг №20',
    form: 'Таблетки',
    price: 65,
    oldPrice: 78,
    rating: 4.7,
    reviewsCount: 88,
    image:
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=400&auto=format&fit=crop',
    category: 'Україна',
    badge: 'Вигідна ціна',
  },
  {
    id: 'sub-2',
    name: 'Імет 400 мг №20',
    form: 'Таблетки',
    price: 128,
    rating: 4.8,
    reviewsCount: 54,
    image:
      'https://images.unsplash.com/photo-1577401239170-897942555fb3?q=80&w=400&auto=format&fit=crop',
    category: 'Німеччина',
  },
  {
    id: 'sub-3',
    name: 'Гофен 400 мг №10',
    form: 'Капсули м’які',
    price: 110,
    rating: 4.6,
    reviewsCount: 41,
    image:
      'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?q=80&w=400&auto=format&fit=crop',
    category: 'Індія',
  },
  {
    id: 'sub-4',
    name: 'Бофен 100 мг/5 мл 100 мл',
    form: 'Сироп для дітей',
    price: 85,
    rating: 4.9,
    reviewsCount: 77,
    image:
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=400&auto=format&fit=crop',
    category: 'Для дітей',
  },
];

export const RELATED: MedicineMiniItem[] = [
  {
    id: 'rel-1',
    name: 'Омез 20 мг №30',
    form: 'Капсули (захист шлунка)',
    price: 142,
    rating: 4.8,
    reviewsCount: 115,
    image:
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=400&auto=format&fit=crop',
    category: 'Шлунковий захист',
    badge: 'Рекомендовано',
  },
  {
    id: 'rel-2',
    name: 'Вода Медоборан 0.5л',
    form: 'Мінеральна вода столова',
    price: 24,
    rating: 4.9,
    reviewsCount: 30,
    image:
      'https://images.unsplash.com/photo-1548839140-29a749e1bc4e?q=80&w=400&auto=format&fit=crop',
    category: 'Супутні товари',
  },
  {
    id: 'rel-3',
    name: 'Термометр електронний Gamma',
    form: 'Медичний прилад',
    price: 195,
    rating: 4.7,
    reviewsCount: 49,
    image:
      'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?q=80&w=400&auto=format&fit=crop',
    category: 'Медвироби',
  },
];

export const POPULAR: MedicineMiniItem[] = [
  {
    id: 'pop-1',
    name: 'Парацетамол-Дарниця 500 мг №10',
    form: 'Таблетки',
    price: 22,
    rating: 4.8,
    reviewsCount: 340,
    image:
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=400&auto=format&fit=crop',
    category: 'Жарознижувальні',
  },
  {
    id: 'pop-2',
    name: 'Вітамін D3 4000 МО №60',
    form: 'Капсули',
    price: 280,
    rating: 4.9,
    reviewsCount: 198,
    image:
      'https://images.unsplash.com/photo-1577401239170-897942555fb3?q=80&w=400&auto=format&fit=crop',
    category: 'Вітаміни',
    badge: 'Хіт',
  },
  {
    id: 'pop-3',
    name: 'Амоксил 500 мг №20',
    form: 'Таблетки',
    price: 115,
    rating: 4.6,
    reviewsCount: 82,
    image:
      'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?q=80&w=400&auto=format&fit=crop',
    category: 'Антибіотики',
  },
  {
    id: 'pop-4',
    name: 'Мезим Форте №20',
    form: 'Таблетки вкриті оболонкою',
    price: 138,
    rating: 4.8,
    reviewsCount: 154,
    image:
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=400&auto=format&fit=crop',
    category: 'Травлення',
  },
];
