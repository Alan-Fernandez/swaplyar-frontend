import PrivacyPolicy from '@/src/modules/marketing/presentation/features/legal/privacy-policy/PrivacyPolicy';
import { Metadata } from 'next';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Política de Privacidad',
  description:
    'Conocé cómo protegemos tu información personal en SwaplyAr. Nuestra Política de Privacidad detalla el uso seguro de tus datos bajo los más altos estándares de seguridad financiera.',
  url: 'https://www.swaplyar.com/es/politica-de-privacidad',
  dateModified: new Date().toISOString(),
  publisher: {
    '@type': 'Organization',
    name: 'SwaplyAr',
    url: 'https://www.swaplyar.com',
    logo: {
      '@type': 'ImageObject',
      url: 'https://www.swaplyar.com/images/logo.png',
    },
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
        name: 'Política de Privacidad',
        item: 'https://www.swaplyar.com/es/politica-de-privacidad',
      },
    ],
  },
  mainEntity: {
    '@type': 'Article',
    headline: 'Política de Privacidad y Protección de Datos',
    author: {
      '@type': 'Organization',
      name: 'SwaplyAr Legal Team',
    },
    datePublished: '2024-01-01T00:00:00Z',
    dateModified: new Date().toISOString(),
  },
};

export const metadata: Metadata = {
  title: 'Política de Privacidad y Protección de Datos | SwaplyAr',
  description:
    'Conocé cómo protegemos tu información personal en SwaplyAr. Nuestra Política de Privacidad detalla el uso seguro de tus datos bajo los más altos estándares de seguridad financiera.',
  keywords: [
    'política de privacidad swaplyar',
    'protección de datos personales',
    'seguridad de información',
    'términos legales swaplyar',
    'privacidad financiera',
    'derechos ARCO',
  ],
  alternates: {
    canonical: 'https://www.swaplyar.com/es/politica-de-privacidad',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Política de Privacidad y Protección de Datos | SwaplyAr',
    description:
      'Conocé cómo protegemos tu información personal en SwaplyAr. Nuestra Política de Privacidad detalla el uso seguro de tus datos bajo los más altos estándares de seguridad financiera.',
    url: 'https://www.swaplyar.com/es/politica-de-privacidad',
    type: 'website',
    siteName: 'SwaplyAr',
    locale: 'es_AR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Política de Privacidad y Protección de Datos | SwaplyAr',
    description:
      'Conocé cómo protegemos tu información personal en SwaplyAr. Nuestra Política de Privacidad detalla el uso seguro de tus datos bajo los más altos estándares de seguridad financiera.',
  },
};

const page = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PrivacyPolicy />
    </>
  );
};

export default page;
