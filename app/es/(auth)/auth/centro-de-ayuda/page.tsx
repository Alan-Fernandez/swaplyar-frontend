import { Metadata } from 'next';
import HelpCenterPageAuth from '@/src/modules/auth/presentation/features/auth/info/helpCenterPage/HelpCenterPageAuth';

export const metadata: Metadata = {
  title: 'Centro de Ayuda SwaplyAr: Soporte y Gestión de Transacciones',
  description:
    'Cancela, busca o edita una transacción en el Centro de Ayuda de SwaplyAr. ¿Necesitas comunicarte con atención al cliente? ¡Contáctanos y resolveremos tus dudas!',
  openGraph: {
    title: 'Centro de Ayuda SwaplyAr: Soporte y Gestión de Transacciones',
    description: 'Encuentra respuestas a tus preguntas y obtén asistencia en nuestro Centro de Ayuda.',
    url: 'https://www.swaplyar.com/es/auth/centro-de-ayuda',
    type: 'website',
    images: [
      {
        url: 'https://res.cloudinary.com/dwrhturiy/image/upload/v1740148903/5_iilirg.png',
        width: 1200,
        height: 630,
        alt: 'Centro de Ayuda - Swaplyar',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Centro de Ayuda SwaplyAr: Soporte y Gestión de Transacciones',
    description: 'Encuentra respuestas a tus preguntas y obtén asistencia en nuestro Centro de Ayuda.',
    images: ['https://res.cloudinary.com/dwrhturiy/image/upload/v1740148903/5_iilirg.png'],
    site: '@Swaplyar',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Centro de Ayuda SwaplyAr',
  description: 'Encuentra respuestas y soporte para tus transacciones en SwaplyAr.',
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
        item: 'https://www.swaplyar.com/es/auth/centro-de-ayuda',
      },
    ],
  },
  mainEntity: {
    '@type': 'ContactPoint',
    telephone: '+5491123832198',
    contactType: 'customer support',
    areaServed: 'AR',
    availableLanguage: ['es'],
    email: 'centrodeayuda@swaplyar.com',
  },
};

const page = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HelpCenterPageAuth />
    </>
  );
};

export default page;
