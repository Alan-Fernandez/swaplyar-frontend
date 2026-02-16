import SwaplyArInstructions from '@/src/modules/marketing/presentation/components/swaply-arInstructions/SwaplyArInstructions';
import { Metadata } from 'next';
import { howToUseData } from '@/src/modules/marketing/infrastructure/data/howToUseData';
import { faqQuestions } from '@/src/modules/shared/infrastructure/data/faqData';

export const metadata: Metadata = {
  title: 'Cómo usar SwaplyAr: Tutorial Paso a Paso para Cambiar Divisas',
  description:
    'Descubre cómo cambiar divisas en SwaplyAr en 3 simples pasos. Guía completa, segura y rápida para enviar y recibir dinero con la mejor cotización.',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://www.swaplyar.com/es/como-usar-swaplyar',
  },
  openGraph: {
    title: 'Cómo usar SwaplyAr: Tutorial Paso a Paso para Cambiar Divisas',
    description:
      'Descubre cómo cambiar divisas en SwaplyAr en 3 simples pasos. Guía completa, segura y rápida para enviar y recibir dinero con la mejor cotización.',
    url: 'https://www.swaplyar.com/es/como-usar-swaplyar',
    type: 'website',
    images: [
      {
        url: 'https://res.cloudinary.com/dwrhturiy/image/upload/v1740149032/15_hm33bh.png',
        width: 1200,
        height: 630,
        alt: 'Cómo Usar Swaplyar',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cómo usar SwaplyAr: Tutorial Paso a Paso para Cambiar Divisas',
    description:
      'Descubre cómo cambiar divisas en SwaplyAr en 3 simples pasos. Guía completa, segura y rápida para enviar y recibir dinero con la mejor cotización.',
    images: ['https://res.cloudinary.com/dwrhturiy/image/upload/v1740149032/15_hm33bh.png'],
    site: '@Swaplyar',
  },
};

const page = () => {
  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'Cómo usar SwaplyAr',
    step: howToUseData.map((step) => ({
      '@type': 'HowToStep',
      name: step.title,
      text: step.text,
      image: step.src,
      url: 'https://www.swaplyar.com/es/como-usar-swaplyar',
    })),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqQuestions.map((q) => ({
      '@type': 'Question',
      name: q.title,
      acceptedAnswer: {
        '@type': 'Answer',
        text: q.description,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SwaplyArInstructions />
      {/* 
         This page also doesn't show AnimatedBlurredCircles. It refers to `SwaplyArInstructions`.
         I need to check `SwaplyArInstructions`.
      */}
    </>
  );
};

export default page;
