import { DoctorItem, DOCTORS } from '@/src/entities/doctor/model';
import { _Translator } from 'next-intl';

export function getDoctors(t: _Translator): DoctorItem[] {
  return DOCTORS.map((item) => ({
    ...item,
    name: t(`items.doctors.${item.id}.name`),
    specialty: t(`items.doctors.${item.id}.specialty`),
    experience: t(`items.doctors.${item.id}.experience`),
    clinic: t(`items.doctors.${item.id}.clinic`),
    time: t(`items.doctors.${item.id}.time`),
  }));
}
