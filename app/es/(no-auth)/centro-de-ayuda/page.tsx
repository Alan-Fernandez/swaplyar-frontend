import HelpCenterPage from '@/src/modules/marketing/presentation/features/support/helpCenterPage/HelpCenterPage';
import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Centro de Ayuda y Soporte | SwaplyAr - Resolvemos tus Dudas',
  description:
    'Encuentra respuestas rápidas sobre cambios de divisas, seguridad, Plus Rewards y cómo operar en SwaplyAr. Tu guía completa para una experiencia financiera sin complicaciones.',
  alternates: {
    canonical: 'https://www.swaplyar.com/es/centro-de-ayuda',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Centro de Ayuda y Soporte | SwaplyAr',
    description:
      'Encuentra respuestas rápidas sobre cambios de divisas, seguridad, Plus Rewards y cómo operar en SwaplyAr.',
    url: 'https://www.swaplyar.com/es/centro-de-ayuda',
    type: 'website',
    images: [
      {
        url: 'https://res.cloudinary.com/dwrhturiy/image/upload/v1740148903/5_iilirg.png',
        width: 1200,
        height: 630,
        alt: 'Centro de Ayuda y Soporte - SwaplyAr',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Centro de Ayuda y Soporte | SwaplyAr',
    description:
      'Encuentra respuestas rápidas sobre cambios de divisas, seguridad, Plus Rewards y cómo operar en SwaplyAr.',
    images: ['https://res.cloudinary.com/dwrhturiy/image/upload/v1740148903/5_iilirg.png'],
    site: '@Swaplyar',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HelpPage',
  headline: 'Centro de Ayuda y Soporte SwaplyAr',
  description:
    'Encuentra respuestas rápidas y soporte para tus operaciones de cambio de divisas, seguridad y beneficios de Plus Rewards.',
  mainEntity: [
    {
      '@type': 'SiteNavigationElement',
      name: 'Cancelación y Reembolso',
      url: 'https://www.swaplyar.com/es/centro-de-ayuda/cancelacion-y-reembolso',
      description: 'Cancela tu transferencia para obtener un reembolso.',
    },
    {
      '@type': 'SiteNavigationElement',
      name: 'Buscar Solicitud',
      url: 'https://www.swaplyar.com/es/centro-de-ayuda/estado-de-solicitud',
      description: 'Consulte el estado de la transferencia.',
    },
    {
      '@type': 'SiteNavigationElement',
      name: 'Editar Solicitud',
      url: 'https://www.swaplyar.com/es/centro-de-ayuda/editar-solicitud',
      description: 'Edita el nombre de tu destinatario en caso de que creas que cometiste un error.',
    },
    {
      '@type': 'SiteNavigationElement',
      name: 'Prevención y Fraude',
      url: 'https://www.swaplyar.com/es/centro-de-ayuda/prevencion-y-fraude',
      description: 'Información sobre seguridad y prevención de fraudes.',
    },
    {
      '@type': 'SiteNavigationElement',
      name: 'Plus Rewards',
      url: 'https://www.swaplyar.com/es/programa-de-fidelizacion',
      description: 'Programa de fidelización y recompensas.',
    },
  ],
};

const page = () => {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HelpCenterPage />
    </div>
  );
};

export default page;
