import { MedicineDetailsPage } from '@/src/pages/medicine-details';

interface PageProps {
  params: Promise<{ id: string; locale: string }>;
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <MedicineDetailsPage id={id} />;
}
