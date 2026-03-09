import FraudPrevention from '@/src/modules/marketing/presentation/features/legal/terms/fraud-prevention/FraudPrevention';
import { Metadata } from 'next';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'Prevención de Fraude y Seguridad | SwaplyAr - Tu Protección es Prioridad',
  description:
    'Aprende a proteger tus activos y evitar estafas. Guía completa de SwaplyAr sobre prevención de phishing, seguridad de cuentas y mejores prácticas para operar con cripto y divisas de forma segura.',
  keywords: ['prevención de fraude', 'seguridad financiera', 'evitar phishing', 'swaplyar seguridad', 'protección de activos'],
  alternates: {
    canonical: 'https://www.swaplyar.com/es/centro-de-ayuda/prevencion-y-fraude',
  },
  openGraph: {
    title: 'Prevención de Fraude y Seguridad | SwaplyAr',
    description:
      'Aprende a proteger tus activos y evitar estafas. Guía completa de SwaplyAr sobre prevención de phishing y seguridad.',
    url: 'https://www.swaplyar.com/es/centro-de-ayuda/prevencion-y-fraude',
    type: 'website',
    images: [
      {
        url: 'https://res.cloudinary.com/dwrhturiy/image/upload/v1740149010/6_xisubx.png',
        width: 1200,
        height: 630,
        alt: 'Infografía de Prevención de Fraude y Seguridad - SwaplyAr',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Prevención de Fraude y Seguridad | SwaplyAr',
    description:
      'Guía completa de SwaplyAr para evitar estafas y proteger tus operaciones financieras.',
    images: ['https://res.cloudinary.com/dwrhturiy/image/upload/v1740149010/6_xisubx.png'],
    site: '@Swaplyar',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Prevención de Fraude y Seguridad',
  description: 'Guía de seguridad y prevención de fraudes para usuarios de SwaplyAr.',
  specialty: 'FinancialSecurity',
  publisher: {
    '@type': 'Organization',
    name: 'SwaplyAr',
    logo: {
      '@type': 'ImageObject',
      url: 'https://www.swaplyar.com/logo.png', // Fallback or imported constant
    },
  },
  speakable: {
    '@type': 'SpeakableSpecification',
    cssSelector: ['h1', 'h2', '.fraud-tip-content'],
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
        name: 'Centro de Ayuda',
        item: 'https://www.swaplyar.com/es/centro-de-ayuda',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Prevención y Fraude',
        item: 'https://www.swaplyar.com/es/centro-de-ayuda/prevencion-y-fraude',
      },
    ],
  },
  mainEntity: {
    '@type': 'Article',
    headline: 'Guía de Prevención de Fraude y Seguridad en Transacciones',
    author: {
      '@type': 'Organization',
      name: 'Equipo de Seguridad de SwaplyAr',
    },
    datePublished: '2024-01-01', // Should ideally be dynamic or recent
    dateModified: new Date().toISOString().split('T')[0],
  },
};

const Page = () => {
  return (
    <>
      <Script
        id="fraud-prevention-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <FraudPrevention />
    </>
  );
};

export default Page;
