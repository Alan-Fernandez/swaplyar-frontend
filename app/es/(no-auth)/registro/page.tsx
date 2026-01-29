import { RegisterForm } from '@/src/modules/auth/presentation/components/forms/auth-form-register';
import FlyerTrabajo from '@/src/modules/marketing/presentation/features/recommendations/FlyerTrabajo/FlyerTrabajo';
import AnimatedBlurredCircles from '@/src/modules/shared/presentation/components/ui/animations/AnimatedBlurredCircles';
import { FlyerTrabajoImg } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
import { Metadata } from 'next';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Registrate | Accede a Beneficios',
  description:
    'Regístrate en SwaplyAr para realizar transacciones seguras y obtener beneficios exclusivos de nuestro programa de fidelización',
};

export default function RegisterPage() {
  const sessionCookie = cookies().get('authjs.session-token.1')?.value;
  if (sessionCookie) redirect('auth/solicitud');

  return (
    <>
      <AnimatedBlurredCircles tope="top-[124px]" />
      <section className="flex flex-col items-center justify-center">
        <div className="w-full max-w-[552px]">
          <RegisterForm />
        </div>
      </section>
      <FlyerTrabajo href="" imageSrc={FlyerTrabajoImg} />
    </>
  );
}
