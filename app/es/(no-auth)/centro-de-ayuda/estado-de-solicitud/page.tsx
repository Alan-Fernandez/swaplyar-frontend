import SearchRequest from '@/src/modules/transactions/presentation/features/search-request/components/SearchRequest';
import { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Seguimiento de Estado de Solicitud | SwaplyAr Soporte',
  description:
    'Consultá el estado actual de tu solicitud de cambio de divisas en tiempo real. Ingresá tu ID de seguimiento y verificá el progreso de tu operación en SwaplyAr de forma segura.',
  keywords: [
    'estado de solicitud swaplyar',
    'seguimiento de operacion',
    'consultar pedido swaplyar',
    'tracking financiero',
    'soporte swaplyar',
  ],
  alternates: {
    canonical: 'https://www.swaplyar.com/es/centro-de-ayuda/estado-de-solicitud',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Seguimiento de Estado de Solicitud | SwaplyAr Soporte',
    description:
      'Consultá el estado actual de tu solicitud de cambio de divisas en tiempo real. Ingresá tu ID de seguimiento y verificá el progreso de tu operación en SwaplyAr de forma segura.',
    images: 'https://res.cloudinary.com/dwrhturiy/image/upload/v1725224540/Formulario-de-Solicitud_guyq5d.png',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Seguimiento de Estado de Solicitud | SwaplyAr Soporte',
    description:
      'Consultá el estado actual de tu solicitud de cambio de divisas en tiempo real. Verificá el progreso de tu operación de forma segura.',
    images: 'https://res.cloudinary.com/dwrhturiy/image/upload/v1725224540/Formulario-de-Solicitud_guyq5d.png',
  },
};

const SearchRequestPage = () => {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Estado de Solicitud',
    description: 'Herramienta de seguimiento de solicitudes de cambio de divisas en tiempo real.',
    url: 'https://www.swaplyar.com/es/centro-de-ayuda/estado-de-solicitud',
    isPartOf: {
      '@type': 'WebPage',
      name: 'Centro de Ayuda',
      url: 'https://www.swaplyar.com/es/centro-de-ayuda',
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
          name: 'Estado de Solicitud',
          item: 'https://www.swaplyar.com/es/centro-de-ayuda/estado-de-solicitud',
        },
      ],
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://www.swaplyar.com/es/centro-de-ayuda/estado-de-solicitud?q={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SearchRequest />
    </>
  );
};

export default SearchRequestPage;
