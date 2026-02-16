
import TermsAndConditions from '@/src/modules/marketing/presentation/features/legal/terms/terms-and-conditions';
import { Metadata } from 'next';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Términos y Condiciones de Uso | SwaplyAr',
  description:
    'Consulta los Términos y Condiciones oficiales de SwaplyAr. Información detallada sobre el uso de la plataforma, políticas de intercambio de divisas, seguridad y el programa Plus Rewards.',
  url: 'https://www.swaplyar.com/es/terminos-y-condiciones/tyc-swaplyar',
  specialty: 'LegalService / FinancialTerms',
  publisher: {
    '@type': 'Organization',
    name: 'SwaplyAr',
    url: 'https://www.swaplyar.com',
  },
  significantLink: [
    'https://www.swaplyar.com/es/garantia',
    'https://www.swaplyar.com/es/quienes-somos',
  ],
};

export const metadata: Metadata = {
  title: 'Términos y Condiciones de Uso | SwaplyAr - Transparencia Legal',
  description:
    'Consulta los Términos y Condiciones oficiales de SwaplyAr. Información detallada sobre el uso de la plataforma, políticas de intercambio de divisas, seguridad y el programa Plus Rewards.',
  alternates: {
    canonical: 'https://www.swaplyar.com/es/terminos-y-condiciones/tyc-swaplyar',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const page = () => {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TermsAndConditions />
    </>
  );
};

export default page;
