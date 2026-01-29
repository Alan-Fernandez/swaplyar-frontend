import FlyerTrabajo from '@/src/modules/marketing/presentation/features/recommendations/FlyerTrabajo/FlyerTrabajo';
import AnimatedBlurredCircles from '@/src/modules/shared/presentation/components/ui/animations/AnimatedBlurredCircles';
import { FlyerTrabajoImg } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
import { Metadata } from 'next';
import { LoginForm } from '@/src/modules/auth/presentation/components/forms/auth-form-login';

export const metadata: Metadata = {
  title: 'Inicia Sesión | Accede a Beneficios',
  description:
    'Inicia sesión en SwaplyAr para realizar transacciones seguras y obtener beneficios exclusivos de nuestro programa de fidelización',
};

export default function LoginPage() {
  return (
    <>
      <AnimatedBlurredCircles tope="top-[124px]" />
      <section className="flex flex-col items-center justify-center">
        <div className="w-full max-w-[552px]">
          <LoginForm />
        </div>
      </section>
      <FlyerTrabajo href="" imageSrc={FlyerTrabajoImg} />
    </>
  );
}
