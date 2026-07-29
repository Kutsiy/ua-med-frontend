import { MEDICINES } from '../__mock__';
import { MedicineItem } from '../model';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getMedicines(t: any): MedicineItem[] {
  return MEDICINES.map((item) => ({
    ...item,
    name: t(`items.medicines.${item.id}.name`),
    form: t(`items.medicines.${item.id}.form`),
    category: t(`items.medicines.${item.id}.category`),
  }));
}
