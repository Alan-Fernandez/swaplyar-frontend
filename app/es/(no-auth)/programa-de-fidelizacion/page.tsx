import LoyaltyProgram from '@/src/modules/marketing/presentation/features/support/loyaltyProgram/LoyaltyProgram';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Programa Plus Rewards | SwaplyAr - Gana Recompensas por cada Cambio',
  description:
    'Únete al programa de fidelización de SwaplyAr. Acumula puntos Plus Rewards en cada transacción y accede a beneficios exclusivos, tasas preferenciales y soporte prioritario.',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://www.swaplyar.com/es/programa-de-fidelizacion',
  },
  openGraph: {
    title: 'Programa Plus Rewards | SwaplyAr - Gana Recompensas por cada Cambio',
    description:
      'Únete al programa de fidelización de SwaplyAr. Acumula puntos Plus Rewards en cada transacción y accede a beneficios exclusivos, tasas preferenciales y soporte prioritario.',
    url: 'https://www.swaplyar.com/es/programa-de-fidelizacion',
    type: 'website',
    images: [
      {
        url: 'https://res.cloudinary.com/dwrhturiy/image/upload/v1740148901/4_u0nljk.png',
        width: 1200,
        height: 630,
        alt: 'Programa de Fidelización - Swaplyar',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Programa Plus Rewards | SwaplyAr - Gana Recompensas por cada Cambio',
    description:
      'Únete al programa de fidelización de SwaplyAr. Acumula puntos Plus Rewards en cada transacción y accede a beneficios exclusivos, tasas preferenciales y soporte prioritario.',
    images: ['https://res.cloudinary.com/dwrhturiy/image/upload/v1740148901/4_u0nljk.png'],
    site: '@Swaplyar',
  },
};

const page = () => {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Programa Plus Rewards SwaplyAr',
    serviceType: 'Fidelización y Recompensas Financieras',
    provider: {
      '@type': 'Organization',
      name: 'SwaplyAr',
      url: 'https://www.swaplyar.com',
    },
    description:
      'Acumula puntos y gana recompensas monetarias por cada transacción realizada en la plataforma.',
    areaServed: 'Worldwide',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Recompensas',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Regalo de Bienvenida ($10)',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Recompensas Continuas ($5 cada 5 operaciones)',
          },
        },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <LoyaltyProgram />
    </>
  );
};

export default page;
