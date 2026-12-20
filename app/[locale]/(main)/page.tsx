import {
  Hero,
  PopularSearches,
  MedicinePreview,
  NearbyPharmacies,
  DoctorsToday,
  HowItWorks,
} from '@/src/widgets';

export default function Page() {
  return (
    <>
      <Hero />
      <PopularSearches />
      <MedicinePreview />
      <NearbyPharmacies />
      <DoctorsToday />
      <HowItWorks />
    </>
  );
}
