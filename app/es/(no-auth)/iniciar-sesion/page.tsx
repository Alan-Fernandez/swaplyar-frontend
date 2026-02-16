import FlyerTrabajo from '@/src/modules/marketing/presentation/features/recommendations/FlyerTrabajo/FlyerTrabajo';
import AnimatedBlurredCircles from '@/src/modules/shared/presentation/components/ui/animations/AnimatedBlurredCircles';
import { FlyerTrabajoImg } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
import { Metadata } from 'next';
import { LoginForm } from '@/src/modules/auth/presentation/components/forms/auth-form-login';

export const metadata: Metadata = {
  title: 'Iniciar Sesión | SwaplyAr - Tu plataforma de intercambio seguro',
  description:
    'Accede a tu cuenta de SwaplyAr para gestionar tus divisas y criptomonedas de forma rápida y segura.',
  robots: {
    index: true,
    follow: true,
    noarchive: true,
  },
  alternates: {
    canonical: 'https://swaplyar.com/es/iniciar-sesion',
  },
};

export default function LoginPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Iniciar Sesión | SwaplyAr',
    description: 'Accede a tu cuenta de SwaplyAr para gestionar tus divisas y criptomonedas.',
    potentialAction: {
      '@type': 'EntryPoint',
      actionPlatform: 'http://schema.org/DesktopWebPlatform',
      urlTemplate: 'https://swaplyar.com/es/iniciar-sesion',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AnimatedBlurredCircles tope="top-[124px] z-[-1]" />
      <section className="flex flex-col items-center justify-center">
        <div className="w-full max-w-[552px]">
          <LoginForm />
        </div>
      </section>
      <FlyerTrabajo href="" imageSrc={FlyerTrabajoImg} />
    </>
  );
}
