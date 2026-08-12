import { PharmacyDetailsPage } from '@/src/pages/pharmacy-details';

interface PageProps {
  params: Promise<{ id: string; locale: string }>;
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  return <PharmacyDetailsPage id={id} />;
}
