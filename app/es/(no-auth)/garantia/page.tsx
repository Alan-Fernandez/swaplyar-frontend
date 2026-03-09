import FlyerTrabajo from '@/src/modules/marketing/presentation/features/recommendations/FlyerTrabajo/FlyerTrabajo';
import Warranty from '@/src/modules/marketing/presentation/features/legal/Warranty/Warranty';
import { FlyerTrabajoImg } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Garantía y Seguridad | SwaplyAr - Tu Dinero Protegido en Cada Cambio',
  description:
    'Conoce nuestra Garantía de Satisfacción Total. En SwaplyAr aplicamos los más altos estándares de seguridad y transparencia para que tus operaciones de divisas sean rápidas, legales y sin riesgos.',
  alternates: {
    canonical: 'https://www.swaplyar.com/es/garantia',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Garantía de Satisfacción Total SwaplyAr',
  provider: {
    '@type': 'Organization',
    name: 'SwaplyAr',
    url: 'https://www.swaplyar.com',
  },
  description:
    'Garantía integral de seguridad y transparencia en el intercambio de divisas digitales y fiat.',
  areaServed: 'Global',
  serviceType: 'FinancialSecurity',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
};

const page = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Warranty />
      <FlyerTrabajo href="" imageSrc={FlyerTrabajoImg} />
    </>
  );
};

export default page;
