import SaprTermsConditions from '@/src/modules/marketing/presentation/features/legal/terms/sapr-terms-conditions/SaprTermsConditions';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Términos y Condiciones Plus Rewards | Beneficios SwaplyAr',
  description:
    'Consulta las bases y condiciones del programa Plus Rewards de SwaplyAr. Detalles sobre acumulación de puntos, niveles de membresía, cashback y beneficios exclusivos para nuestros usuarios.',
  alternates: {
    canonical: 'https://www.swaplyar.com/es/terminos-y-condiciones/tyc-plus-rewards',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const page = () => {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Términos y Condiciones Plus Rewards',
    description:
      'Consulta las bases y condiciones del programa Plus Rewards de SwaplyAr. Detalles sobre acumulación de puntos, niveles de membresía y beneficios.',
    specialty: 'LoyaltyProgram / FinancialTerms',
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
          name: 'Programa de Fidelización',
          item: 'https://www.swaplyar.com/es/programa-de-fidelizacion',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Términos y Condiciones Plus Rewards',
          item: 'https://www.swaplyar.com/es/terminos-y-condiciones/tyc-plus-rewards',
        },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SaprTermsConditions />
    </>
  );
};

export default page;
