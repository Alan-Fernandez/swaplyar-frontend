import AboutUs from '@/src/modules/marketing/presentation/features/about/about-us/AboutUs';
import { Metadata } from 'next';
import JsonLdAbout from '@/src/modules/marketing/presentation/features/about/seo/JsonLdAbout';

export const metadata: Metadata = {
  title: 'Quiénes Somos | SwaplyAr - Transparencia en el Intercambio de Divisas',
  description:
    'Conoce al equipo detrás de SwaplyAr. Nuestra misión es facilitar el intercambio de divisas y cripto en Latinoamérica con seguridad, rapidez y las mejores tasas.',
  robots: 'index, follow',
  alternates: {
    canonical: 'https://swaplyar.com/es/quienes-somos',
  },
  openGraph: {
    title: 'Quiénes Somos | SwaplyAr - Transparencia en el Intercambio de Divisas',
    description: 'Conoce al equipo detrás de SwaplyAr. Nuestra misión es facilitar el intercambio de divisas y cripto en Latinoamérica con seguridad, rapidez y las mejores tasas.',
    url: 'https://swaplyar.com/es/quienes-somos',
    type: 'website',
    images: [
      {
        url: 'https://res.cloudinary.com/dwrhturiy/image/upload/v1740148898/3_mdvm8d.png',
        width: 1200,
        height: 630,
        alt: 'Quiénes Somos - Swaplyar',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Quiénes Somos | SwaplyAr',
    description: 'Conoce al equipo detrás de SwaplyAr. Nuestra misión es facilitar el intercambio de divisas y cripto en Latinoamérica con seguridad, rapidez y las mejores tasas.',
    images: ['https://res.cloudinary.com/dwrhturiy/image/upload/v1740148898/3_mdvm8d.png'],
    site: '@Swaplyar',
  },
};

const page = () => {
  return (
    <>
      <JsonLdAbout />
      <AboutUs />
    </>
  );
};

export default page;
