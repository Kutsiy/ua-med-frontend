import { PharmacyDetail } from '../model/types';
import { DEFAULT_PHARMACY_DETAIL } from '../model/mock-data';

export function getPharmacyDetailById(id?: string): PharmacyDetail {
  if (!id) return DEFAULT_PHARMACY_DETAIL;
  return {
    ...DEFAULT_PHARMACY_DETAIL,
    id,
  };
}
