/* eslint-disable @typescript-eslint/no-explicit-any */
export function applyFilters(data: any[], config: any, state: Record<string, any>): any[] {
  let result = [...data];

  if (state.q && state.q.trim()) {
    const q = state.q.trim().toLowerCase();
    result = result.filter((item) => {
      const nameMatch = item.name?.toLowerCase().includes(q);
      const chainMatch = item.chain?.toLowerCase().includes(q);
      const districtMatch = item.district?.toLowerCase().includes(q);
      const addressMatch = item.address?.toLowerCase().includes(q);
      const formMatch = item.form?.toLowerCase().includes(q);
      const specialtyMatch = item.specialty?.toLowerCase().includes(q);
      const clinicMatch = item.clinic?.toLowerCase().includes(q);
      const categoryMatch = item.category?.toLowerCase().includes(q);
      const manufacturerMatch = item.manufacturer?.toLowerCase().includes(q);
      return (
        nameMatch ||
        chainMatch ||
        districtMatch ||
        addressMatch ||
        formMatch ||
        specialtyMatch ||
        clinicMatch ||
        categoryMatch ||
        manufacturerMatch
      );
    });
  }

  if (config.filters) {
    config.filters.forEach((f: any) => {
      const val = state[f.key || f.id];
      if (!val || val === 'all') return;

      if (f.key === 'chain') {
        result = result.filter((item) => item.chain === val);
      } else if (f.key === 'city') {
        result = result.filter((item) => item.city === val);
      } else if (f.key === 'district') {
        result = result.filter((item) => item.district === val);
      } else if (f.key === 'service') {
        if (val === 'openNow') result = result.filter((item) => item.isOpen === true);
        if (val === 'is24h') result = result.filter((item) => item.is24h === true);
        if (val === 'delivery') result = result.filter((item) => item.hasDelivery === true);
        if (val === 'pickup') result = result.filter((item) => item.hasPickup === true);
        if (val === 'booking') result = result.filter((item) => item.hasBooking === true);
      } else if (f.key === 'distance') {
        const maxKm = parseFloat(val.replace('km', ''));
        if (!isNaN(maxKm)) {
          result = result.filter((item) => (item.distanceKm || 0) <= maxKm);
        }
      } else if (f.key === 'rating') {
        const minRating = parseFloat(val);
        if (!isNaN(minRating)) {
          result = result.filter((item) => (item.rating || 0) >= minRating);
        }
      } else if (f.key === 'reviews') {
        const minReviews = parseInt(val, 10);
        if (!isNaN(minReviews)) {
          result = result.filter((item) => (item.reviews || 0) >= minReviews);
        }
      } else if (
        (f.type === 'select' || f.type === 'searchable-select' || f.type === 'radio') &&
        val &&
        val !== 'all'
      ) {
        result = result.filter((item) => {
          const target = item[f.key || f.id];
          if (Array.isArray(target)) {
            return target.includes(val);
          }
          return target === val;
        });
      } else if (f.type === 'slider-range' || f.type === 'range') {
        const minVal = parseFloat(state[f.minKey]);
        const maxVal = parseFloat(state[f.maxKey]);
        if (!isNaN(minVal)) {
          result = result.filter((item) => item.price >= minVal);
        }
        if (!isNaN(maxVal)) {
          result = result.filter((item) => item.price <= maxVal);
        }
      } else if (f.type === 'boolean' && state[f.key] === true) {
        result = result.filter((item) => item[f.key] === true);
      }
    });
  }

  if (state.sort) {
    result.sort((a, b) => {
      switch (state.sort) {
        case 'price_asc':
          return a.price - b.price;
        case 'price_desc':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'nearest':
          return (a.distanceKm || 0) - (b.distanceKm || 0);
        case 'alphabet':
          return a.name.localeCompare(b.name, 'uk');
        case 'popular':
        case 'reviews':
          return (b.reviews || 0) - (a.reviews || 0);
        case 'relevance':
        default:
          return 0;
      }
    });
  }

  return result;
}
