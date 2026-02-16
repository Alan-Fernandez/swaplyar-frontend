import RequestPage from '@/src/modules/auth/presentation/components/request-page/RequestPage';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Nueva Solicitud | SwaplyAr',
  description: 'Inicia una nueva solicitud de intercambio de divisas en SwaplyAr.',
};

const Page = () => {
  return (
    <>
      <RequestPage />
    </>
  );
};

export default Page;
