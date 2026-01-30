import FlyerTrabajo from '@/src/modules/marketing/presentation/features/recommendations/FlyerTrabajo/FlyerTrabajo';
import Warranty from '@/src/modules/marketing/presentation/features/legal/Warranty/Warranty';
import { FlyerTrabajoImg } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Garantía SwaplyAr | Protección y Seguridad en Transacciones',
  description:
    'Descubre la garantía de SwaplyAr: transacciones seguras, rápidas y respaldadas. Protegemos tu dinero y te ofrecemos tranquilidad en cada operación digital',
};

const page = () => {
  return (
    <>
      <Warranty />
      <FlyerTrabajo href="" imageSrc={FlyerTrabajoImg} />
    </>
  );
};

export default page;
