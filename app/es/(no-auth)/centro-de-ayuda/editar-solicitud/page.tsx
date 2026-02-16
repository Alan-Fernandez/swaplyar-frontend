import EditSoli from '@/src/modules/transactions/presentation/features/edit-request/EditSoli';
import NewSwaply from '@/src/modules/marketing/presentation/features/landing/NewSwaplyAR/newSwaply';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Modificar o Editar Solicitud de Cambio | Soporte SwaplyAr',
  description:
    '¿Cometiste un error en tu solicitud? Utiliza nuestra herramienta de edición para corregir datos de tus transacciones de forma segura y rápida. Soporte técnico oficial de SwaplyAr.',
  keywords:
    'editar solicitud swaplyar, modificar cambio de divisas, corregir datos transacción, soporte swaplyar, centro de ayuda',
  alternates: {
    canonical: 'https://www.swaplyar.com/es/centro-de-ayuda/editar-solicitud',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Modificar o Editar Solicitud de Cambio | Soporte SwaplyAr',
    description:
      '¿Cometiste un error en tu solicitud? Utiliza nuestra herramienta de edición para corregir datos de tus transacciones de forma segura y rápida.',
    url: 'https://www.swaplyar.com/es/centro-de-ayuda/editar-solicitud',
    type: 'website',
    images: [
      {
        url: 'https://res.cloudinary.com/dwrhturiy/image/upload/v1740149014/8_kzkkwu.png',
        width: 1200,
        height: 630,
        alt: 'Herramienta de Edición de Solicitudes - SwaplyAr',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Modificar o Editar Solicitud de Cambio | Soporte SwaplyAr',
    description:
      '¿Cometiste un error en tu solicitud? Utiliza nuestra herramienta de edición para corregir datos de tus transacciones de forma segura y rápida.',
    images: ['https://res.cloudinary.com/dwrhturiy/image/upload/v1740149014/8_kzkkwu.png'],
    site: '@Swaplyar',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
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
          name: 'Editar Solicitud',
          item: 'https://www.swaplyar.com/es/centro-de-ayuda/editar-solicitud',
        },
      ],
    },
    {
      '@type': 'HowTo',
      name: 'Cómo editar una solicitud en SwaplyAr',
      description: 'Guía paso a paso para modificar los datos de una solicitud de cambio de divisas existente.',
      step: [
        {
          '@type': 'HowToStep',
          name: 'Identificar Solicitud',
          text: 'Ingresa el número de tu solicitud (ID de transacción) que figura en el comprobante.',
          url: 'https://www.swaplyar.com/es/centro-de-ayuda/editar-solicitud',
        },
        {
          '@type': 'HowToStep',
          name: 'Verificación de Seguridad',
          text: 'Recibirás un código de verificación en tu correo electrónico asociado para validar tu identidad.',
        },
        {
          '@type': 'HowToStep',
          name: 'Modificar Datos',
          text: 'Edita los campos permitidos del destinatario o detalles de la cuenta y guarda los cambios.',
        },
      ],
    },
    {
      '@type': 'WebPage',
      name: 'Modificar o Editar Solicitud de Cambio | Soporte SwaplyAr',
      description:
        'Herramienta oficial para la corrección y edición de solicitudes de cambio de divisas en SwaplyAr.',
      url: 'https://www.swaplyar.com/es/centro-de-ayuda/editar-solicitud',
    },
  ],
};

const editRequestPage: React.FC = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <EditSoli backRoute="/es/centro-de-ayuda" />
      <div className="w-full">
        <NewSwaply />
      </div>
    </>
  );
};

export default editRequestPage;
