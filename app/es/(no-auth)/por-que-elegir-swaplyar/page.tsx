import WhyChooseSwaplyar from '@/src/modules/marketing/presentation/features/landing/info/whyChooseSwaplyar/WhyChooseSwaplyar';
import { Metadata } from 'next';
import Script from 'next/script';

export const metadata: Metadata = {
  title: '¿Por qué elegir SwaplyAr? | Seguridad, Rapidez y Mejores Tasas',
  description:
    'Descubrí los beneficios de operar con SwaplyAr: transacciones seguras en minutos, las comisiones más bajas del mercado y soporte 24/7. Sumate a la evolución del cambio de divisas.',
  keywords: [
    'beneficios swaplyar',
    'mejor exchange latam',
    'seguridad financiera crypto',
    'cambio de divisas rápido',
    'comisiones bajas swaplyar',
  ],
  alternates: {
    canonical: 'https://www.swaplyar.com/es/por-que-elegir-swaplyar',
  },
  openGraph: {
    title: '¿Por qué elegir SwaplyAr? | Seguridad, Rapidez y Mejores Tasas',
    description:
      'Descubrí los beneficios de operar con SwaplyAr: transacciones seguras en minutos, las comisiones más bajas del mercado y soporte 24/7.',
    url: 'https://www.swaplyar.com/es/por-que-elegir-swaplyar',
    type: 'website',
    images: [
      {
        url: 'https://res.cloudinary.com/dwrhturiy/image/upload/v1740149051/18_aqoxuw.png',
        width: 1200,
        height: 630,
        alt: 'Beneficios de SwaplyAr',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '¿Por qué elegir SwaplyAr?',
    description:
      'Descubrí los beneficios de operar con SwaplyAr: transacciones seguras en minutos, las comisiones más bajas del mercado y soporte 24/7.',
    images: ['https://res.cloudinary.com/dwrhturiy/image/upload/v1740149051/18_aqoxuw.png'],
    site: '@Swaplyar',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const page = () => {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: '¿Por qué elegir SwaplyAr?',
    description:
      'Descubrí los beneficios de operar con SwaplyAr: transacciones seguras en minutos, las comisiones más bajas del mercado y soporte 24/7.',
    url: 'https://www.swaplyar.com/es/por-que-elegir-swaplyar',
    isPartOf: {
      '@type': 'FinancialService',
      name: 'SwaplyAr',
      url: 'https://www.swaplyar.com',
    },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Inicio',
          item: 'https://www.swaplyar.com/es',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Por qué elegirnos',
          item: 'https://www.swaplyar.com/es/por-que-elegir-swaplyar',
        },
      ],
    },
  };

  return (
    <>
      <Script
        id="why-choose-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <WhyChooseSwaplyar />
    </>
  );
};

export default page;
