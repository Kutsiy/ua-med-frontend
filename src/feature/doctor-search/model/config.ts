export const DOCTOR_CONFIG = {
  search: {
    placeholder: 'Пошук лікаря, спеціальності або клініки...',
  },
  sorts: [
    { value: 'rating', label: 'За рейтингом' },
    { value: 'reviews', label: 'За кількістю відгуків' },
    { value: 'price_asc', label: 'Спочатку дешевші' },
    { value: 'price_desc', label: 'Спочатку дорожчі' },
  ],
  filters: [
    {
      id: 'specialtyKey',
      label: 'Спеціальність',
      type: 'select',
      options: [
        { value: 'all', label: 'Усі спеціальності' },
        { value: 'family', label: 'Сімейний лікар' },
        { value: 'cardio', label: 'Кардіолог' },
        { value: 'dentist', label: 'Стоматолог' },
        { value: 'pediatric', label: 'Педіатр' },
        { value: 'neuro', label: 'Невролог' },
      ],
    },
    {
      id: 'price',
      label: 'Вартість прийому, ₴',
      type: 'range',
      minKey: 'priceMin',
      maxKey: 'priceMax',
    },
    {
      id: 'availableToday',
      label: 'Доступні сьогодні',
      type: 'boolean',
      key: 'availableToday',
    },
  ],
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getDoctorConfig(t: any) {
  return {
    search: {
      placeholder: t('search.doctors'),
    },
    sorts: [
      { value: 'rating', label: t('sorts.rating') },
      { value: 'reviews', label: t('sorts.reviews') },
      { value: 'price_asc', label: t('sorts.price_asc') },
      { value: 'price_desc', label: t('sorts.price_desc') },
    ],
    filters: [
      {
        id: 'specialtyKey',
        label: t('filterLabels.specialty'),
        type: 'select',
        options: [
          { value: 'all', label: t('options.specialty.all') },
          { value: 'family', label: t('options.specialty.family') },
          { value: 'cardio', label: t('options.specialty.cardio') },
          { value: 'dentist', label: t('options.specialty.dentist') },
          { value: 'pediatric', label: t('options.specialty.pediatric') },
          { value: 'neuro', label: t('options.specialty.neuro') },
        ],
      },
      {
        id: 'price',
        label: t('filterLabels.doctorPrice'),
        type: 'range',
        minKey: 'priceMin',
        maxKey: 'priceMax',
      },
      {
        id: 'availableToday',
        label: t('filterLabels.availableToday'),
        type: 'boolean',
        key: 'availableToday',
      },
    ],
  };
}
