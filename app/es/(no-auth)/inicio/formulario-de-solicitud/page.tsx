// /app/request/page.tsx
import FlyerTrabajo from '@/src/modules/marketing/presentation/features/recommendations/FlyerTrabajo/FlyerTrabajo';
import RequestAccessGuard from '@/src/modules/transactions/presentation/features/search-request/form/RequestAccessGuard';
import SolicitudFlowWrapper from '@/src/modules/transactions/presentation/features/search-request/form/SolicitudFlowWrapper';
import { FlyerGif } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
import { Metadata } from 'next';
import AnimatedBlurredCircles from '@/src/modules/shared/presentation/components/ui/animations/AnimatedBlurredCircles';

export const metadata: Metadata = {
  title: 'Enviar Solicitud de Cambio de Divisas | Transacción Segura SwaplyAr',
  description:
    'Iniciá tu solicitud de intercambio de divisas de forma rápida y segura. Sistema protegido con validación en tiempo real y soporte garantizado. Operá con confianza en SwaplyAr.',
  keywords:
    'formulario de solicitud swaplyar, enviar dinero, cambio de divisas seguro, swaplyar transacciones, derecho de arrepentimiento',
  alternates: {
    canonical: 'https://www.swaplyar.com/es/inicio/formulario-de-solicitud',
  },
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: 'Enviar Solicitud de Cambio de Divisas | Transacción Segura SwaplyAr',
    description:
      'Iniciá tu solicitud de intercambio de divisas de forma rápida y segura. Sistema protegido con validación en tiempo real y soporte garantizado.',
    url: 'https://www.swaplyar.com/es/inicio/formulario-de-solicitud',
    type: 'website',
    images: [
      {
        url: 'https://res.cloudinary.com/dwrhturiy/image/upload/v1740149048/17_iduoj0.png',
        width: 1200,
        height: 630,
        alt: 'Transacción Segura SwaplyAr',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Enviar Solicitud de Cambio de Divisas | Transacción Segura SwaplyAr',
    description:
      'Iniciá tu solicitud de intercambio de divisas de forma rápida y segura. Operá con confianza en SwaplyAr.',
    images: ['https://res.cloudinary.com/dwrhturiy/image/upload/v1740149048/17_iduoj0.png'],
    site: '@Swaplyar',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.swaplyar.com/es/inicio/formulario-de-solicitud/#webpage',
      url: 'https://www.swaplyar.com/es/inicio/formulario-de-solicitud',
      name: 'Enviar Solicitud de Cambio de Divisas | Transacción Segura SwaplyAr',
      description:
        'Iniciá tu solicitud de intercambio de divisas de forma rápida y segura. Sistema protegido con validación en tiempo real y soporte garantizado.',
      inLanguage: 'es',
    },
    {
      '@type': 'FinancialService',
      '@id': 'https://www.swaplyar.com/#organization',
      name: 'SwaplyAr',
      url: 'https://www.swaplyar.com',
      image: 'https://res.cloudinary.com/dwrhturiy/image/upload/v1740149048/17_iduoj0.png',
      potentialAction: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://www.swaplyar.com/es/inicio/formulario-de-solicitud',
        actionApplication: {
          '@type': 'SoftwareApplication',
          name: 'Sistema de Solicitud de Intercambio SwaplyAr',
          operatingSystem: 'All',
        },
      },
      description:
        'Servicio de intercambio de divisas con validación en tiempo real y protocolos de seguridad avanzada.',
    },
  ],
};

const RequestPage = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AnimatedBlurredCircles tope="top-[124px] z-[-1]" />
      <RequestAccessGuard>
        <div className="relative z-20 flex items-center justify-center px-5 py-10 xs-phone:px-10">
          <SolicitudFlowWrapper />
        </div>
        <FlyerTrabajo
          href="/es/registro"
          description="Para acceder a más beneficios y seguimiento en tiempo real registrate gratis"
          nameButton="¡Me quiero registrar!"
          imageSrc={FlyerGif}
        />
      </RequestAccessGuard>
    </>
  );
};

export default RequestPage;
