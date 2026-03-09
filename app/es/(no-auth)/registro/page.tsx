import { RegisterForm } from '@/src/modules/auth/presentation/components/forms/auth-form-register';
import FlyerTrabajo from '@/src/modules/marketing/presentation/features/recommendations/FlyerTrabajo/FlyerTrabajo';
import AnimatedBlurredCircles from '@/src/modules/shared/presentation/components/ui/animations/AnimatedBlurredCircles';
import { FlyerTrabajoImg } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
import { Metadata } from 'next';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import JsonLdRegister from '@/src/modules/auth/presentation/components/seo/JsonLdRegister';

export const metadata: Metadata = {
  title: 'Crea tu Cuenta | SwaplyAr - Únete a la nueva era del intercambio',
  description:
    'Regístrate en SwaplyAr y comienza a gestionar tus divisas y cripto con las mejores tasas del mercado. Seguridad, rapidez y transparencia en cada operación.',
  robots: {
    index: true,
    follow: true,
    noarchive: true,
  },
  alternates: {
    canonical: 'https://swaplyar.com/es/registro',
  },
};

export default function RegisterPage() {
  const sessionCookie = cookies().get('authjs.session-token.1')?.value;
  if (sessionCookie) redirect('auth/solicitud');

  return (
    <>
      <JsonLdRegister />
      <AnimatedBlurredCircles tope="top-[124px] z-[-1]" />
      <section className="flex flex-col items-center justify-center">
        <div className="w-full max-w-[552px]">
          <RegisterForm />
        </div>
      </section>
      <FlyerTrabajo href="" imageSrc={FlyerTrabajoImg} />
    </>
  );
}
