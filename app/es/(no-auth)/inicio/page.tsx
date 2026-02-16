import HomePage from '@/src/modules/marketing/presentation/features/landing/home/HomePage';
import JsonLdWebSite from '@/src/modules/shared/infrastructure/seo/JsonLdWebSite';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SwaplyAr | Tu Aliado en Transferencias, cambio y dólar cripto',
  description:
    'Descubre cómo Swaplyar simplifica tus Transferencias internacionales, billeteras virtuales o Cripto y gestión de pagos de manera segura, rápida y eficiente.',
  openGraph: {
    title: 'Swaplyar - Soluciones Financieras Rápidas y Seguras',
    description: 'Descubre cómo Swaplyar puede ayudarte con soluciones financieras seguras, rápidas y eficientes.',
    url: 'https://www.swaplyar.com',
    type: 'website',
    siteName: 'Swaplyar',
    images: [
      {
        url: 'https://res.cloudinary.com/dwrhturiy/image/upload/v1740148885/1_g79hkd.png',
        width: 1200,
        height: 630,
        alt: 'Swaplyar - Soluciones Financieras',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Swaplyar - Soluciones Financieras Rápidas y Seguras',
    description: 'Descubre cómo Swaplyar puede ayudarte con soluciones financieras seguras, rápidas y eficientes.',
    images: ['https://res.cloudinary.com/dwrhturiy/image/upload/v1740148885/1_g79hkd.png'],
    site: '@Swaplyar',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: 'https://swaplyar.com/es/inicio',
  },
};

export default function Home() {
  return (
    <main className="relative z-0">
      <JsonLdWebSite />
      <HomePage />
    </main>
  );
}
