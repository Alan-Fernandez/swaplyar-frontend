import Questions from '@/src/modules/marketing/presentation/features/support/questions/Questions';
import React, { Suspense } from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Preguntas Frecuentes (FAQ) | Soporte SwaplyAr',
  description:
    'Respuestas rápidas a tus dudas sobre el intercambio de divisas, comisiones, seguridad y el programa Plus Rewards en SwaplyAr. Todo lo que necesitas saber en un solo lugar.',
  alternates: {
    canonical: 'https://www.swaplyar.com/es/centro-de-ayuda/preguntas-frecuentes',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Preguntas Frecuentes (FAQ) | Soporte SwaplyAr',
    description:
      'Respuestas rápidas a tus dudas sobre el intercambio de divisas, comisiones, seguridad y el programa Plus Rewards en SwaplyAr. Todo lo que necesitas saber en un solo lugar.',
    url: 'https://www.swaplyar.com/es/centro-de-ayuda/preguntas-frecuentes',
    type: 'website',
    images: [
      {
        url: 'https://res.cloudinary.com/dwrhturiy/image/upload/v1740149031/14_fjocce.png',
        width: 1200,
        height: 630,
        alt: 'Preguntas Frecuentes - Swaplyar',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Preguntas Frecuentes (FAQ) | Soporte SwaplyAr',
    description:
      'Respuestas rápidas a tus dudas sobre el intercambio de divisas, comisiones, seguridad y el programa Plus Rewards en SwaplyAr. Todo lo que necesitas saber en un solo lugar.',
    images: ['https://res.cloudinary.com/dwrhturiy/image/upload/v1740149031/14_fjocce.png'],
    site: '@Swaplyar',
  },
};

const page = () => {
  const jsonLdBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Inicio',
        item: 'https://www.swaplyar.com/es/inicio',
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
        name: 'FAQs',
        item: 'https://www.swaplyar.com/es/centro-de-ayuda/preguntas-frecuentes',
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />
      <Suspense>
        <Questions />
      </Suspense>
    </>
  );
};

export default page;
