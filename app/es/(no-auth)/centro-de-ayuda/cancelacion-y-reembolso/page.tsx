import FlyerTrabajo from '@/src/modules/marketing/presentation/features/recommendations/FlyerTrabajo/FlyerTrabajo';
import RepentanceForm from '@/src/modules/marketing/presentation/features/legal/repentance/Repentance';
import { FlyerGif } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gestión de Cancelación y Reembolso | Soporte SwaplyAr',
  description:
    'Solicitá la cancelación de tu operación o un reembolso de forma simple. En SwaplyAr garantizamos transparencia en tu proceso de devolución y derecho de arrepentimiento.',
  keywords:
    'reembolso swaplyar, cancelar operación, derecho de arrepentimiento, devolución de dinero, soporte financiero',
  alternates: {
    canonical: 'https://www.swaplyar.com/es/centro-de-ayuda/cancelacion-y-reembolso',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Gestión de Cancelación y Reembolso | Soporte SwaplyAr',
    description:
      'Solicitá la cancelación de tu operación o un reembolso de forma simple. En SwaplyAr garantizamos transparencia en tu proceso de devolución.',
    url: 'https://www.swaplyar.com/es/centro-de-ayuda/cancelacion-y-reembolso',
    type: 'website',
    images: [
      {
        url: 'https://res.cloudinary.com/dwrhturiy/image/upload/v1740149010/6_xisubx.png',
        width: 1200,
        height: 630,
        alt: 'Gestión de Cancelación y Reembolso - SwaplyAr',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gestión de Cancelación y Reembolso | Soporte SwaplyAr',
    description:
      'Solicitá la cancelación de tu operación o un reembolso de forma simple. En SwaplyAr garantizamos transparencia en tu proceso de devolución.',
    images: ['https://res.cloudinary.com/dwrhturiy/image/upload/v1740149010/6_xisubx.png'],
    site: '@Swaplyar',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      name: 'Gestión de Cancelación y Reembolso',
      description: 'Página oficial para gestionar solicitudes de cancelación y reembolso de operaciones en SwaplyAr.',
      url: 'https://www.swaplyar.com/es/centro-de-ayuda/cancelacion-y-reembolso',
      isPartOf: {
        '@type': 'WebPage',
        name: 'Centro de Ayuda SwaplyAr',
        url: 'https://www.swaplyar.com/es/centro-de-ayuda',
      },
      mainEntity: {
        '@type': 'Service',
        name: 'Servicio de Reembolso y Cancelación',
        provider: {
          '@type': 'Organization',
          name: 'SwaplyAr',
          url: 'https://www.swaplyar.com',
        },
        serviceType: 'Customer Support',
        areaServed: 'Global',
      },
    },
    {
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
          name: 'Cancelación y Reembolso',
          item: 'https://www.swaplyar.com/es/centro-de-ayuda/cancelacion-y-reembolso',
        },
      ],
    },
  ],
};

const Page: React.FC = () => {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="flex-column flex w-full flex-wrap items-center justify-center">
        <RepentanceForm />
      </div>
      <FlyerTrabajo
        href="/es/registro"
        imageSrc={FlyerGif}
        description="Creá una cuenta gratuita en SwaplyAr para gestionar tus reembolsos sin complicaciones"
        nameButton="Registrate"
      />
    </main>
  );
};

export default Page;
