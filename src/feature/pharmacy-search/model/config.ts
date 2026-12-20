import { TranslationFunction } from '@/src/shared/types';
import { FilterConfig } from '@/src/shared/libs/url-filters';

export const PHARMACY_CONFIG: FilterConfig = {
  search: { key: 'q', placeholder: 'Назва аптеки, мережа або район...' },
  sorts: [
    { value: 'relevance', label: 'Рекомендовані' },
    { value: 'rating', label: 'Найвищий рейтинг' },
    { value: 'popular', label: 'Найбільше відгуків' },
    { value: 'nearest', label: 'Найближчі' },
    { value: 'alphabet', label: 'За алфавітом' },
  ],
  filters: [
    {
      key: 'chain',
      label: 'Мережа аптек',
      type: 'radio',
      options: [
        { value: 'all', label: 'Усі мережі' },
        { value: 'Подорожник', label: 'Подорожник' },
        { value: 'Доброго Дня', label: 'Доброго Дня' },
        { value: '9-1-1', label: '9-1-1' },
        { value: 'Нива', label: 'Нива' },
        { value: 'Аптека-НН', label: 'Аптека-НН' },
        { value: 'Мед-Сервіс', label: 'Мед-Сервіс' },
      ],
    },
    {
      key: 'service',
      label: 'Послуги',
      type: 'radio',
      options: [
        { value: 'all', label: 'Усі послуги' },
        { value: 'openNow', label: 'Відкрито зараз' },
        { value: 'is24h', label: 'Цілодобово 24/7' },
        { value: 'delivery', label: 'Доставка' },
        { value: 'pickup', label: 'Самовивіз' },
        { value: 'booking', label: 'Бронювання' },
      ],
    },
    {
      key: 'city',
      label: 'Місто',
      type: 'radio',
      options: [
        { value: 'all', label: 'Усі міста' },
        { value: 'Київ', label: 'Київ' },
        { value: 'Львів', label: 'Львів' },
        { value: 'Одеса', label: 'Одеса' },
      ],
    },
    {
      key: 'district',
      label: 'Район',
      type: 'radio',
      options: [
        { value: 'all', label: 'Усі райони' },
        { value: 'Шевченківський', label: 'Шевченківський' },
        { value: 'Печерський', label: 'Печерський' },
        { value: 'Голосіївський', label: 'Голосіївський' },
        { value: 'Солом\'янський', label: 'Солом\'янський' },
        { value: 'Оболонський', label: 'Оболонський' },
        { value: 'Деснянський', label: 'Деснянський' },
        { value: 'Галицький', label: 'Галицький' },
      ],
    },
    {
      key: 'distance',
      label: 'Відстань',
      type: 'radio',
      options: [
        { value: 'all', label: 'Будь-яка' },
        { value: '1km', label: 'до 1 км' },
        { value: '2km', label: 'до 2 км' },
        { value: '5km', label: 'до 5 км' },
        { value: '10km', label: 'до 10 км' },
      ],
    },
    {
      key: 'rating',
      label: 'Рейтинг',
      type: 'radio',
      options: [
        { value: 'all', label: 'Будь-який' },
        { value: '4.0', label: '4.0+' },
        { value: '4.5', label: '4.5+' },
        { value: '4.8', label: '4.8+' },
      ],
    },
    {
      key: 'reviews',
      label: 'Кількість відгуків',
      type: 'radio',
      options: [
        { value: 'all', label: 'Будь-яка' },
        { value: '50', label: '50+' },
        { value: '100', label: '100+' },
        { value: '200', label: '200+' },
      ],
    },
  ],
};

export function getPharmacyConfig(t: TranslationFunction): FilterConfig {
  return {
    search: { key: 'q', placeholder: t('search.pharmacies') },
    sorts: [
      { value: 'relevance', label: t('sorts.relevance') },
      { value: 'rating', label: t('sorts.rating') },
      { value: 'popular', label: t('sorts.reviews') },
      { value: 'nearest', label: t('sorts.nearest') },
      { value: 'alphabet', label: t('sorts.alphabet') },
    ],
    filters: [
      {
        key: 'chain',
        label: t('filterLabels.chain'),
        type: 'radio',
        options: PHARMACY_CONFIG.filters[0].options,
      },
      {
        key: 'service',
        label: t('filterLabels.service'),
        type: 'radio',
        options: PHARMACY_CONFIG.filters[1].options,
      },
      {
        key: 'city',
        label: t('filterLabels.city'),
        type: 'radio',
        options: PHARMACY_CONFIG.filters[2].options,
      },
      {
        key: 'district',
        label: t('filterLabels.district'),
        type: 'radio',
        options: PHARMACY_CONFIG.filters[3].options,
      },
      {
        key: 'distance',
        label: t('filterLabels.distance'),
        type: 'radio',
        options: PHARMACY_CONFIG.filters[4].options,
      },
      {
        key: 'rating',
        label: t('filterLabels.rating'),
        type: 'radio',
        options: PHARMACY_CONFIG.filters[5].options,
      },
      {
        key: 'reviews',
        label: t('filterLabels.reviews'),
        type: 'radio',
        options: PHARMACY_CONFIG.filters[6].options,
      },
    ],
  };
}
