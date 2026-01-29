// /es/iniciar-sesion-o-registro
import AuthForm from '@/src/modules/auth/presentation/components/forms/auth-form';
import FlyerTrabajo from '@/src/modules/marketing/presentation/features/recommendations/FlyerTrabajo/FlyerTrabajo';
import { FlyerTrabajoImg } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Inicia Sesión o Regístrate en SwaplyAr | Accede a Beneficios',
  description:
    'Inicia sesión o regístrate en SwaplyAr para realizar transacciones seguras y obtener beneficios exclusivos de nuestro programa de fidelización',
};

export default function LoginPage() {
  return (
    <>
      <AuthForm />
      <FlyerTrabajo href="" imageSrc={FlyerTrabajoImg} />
    </>
  );
}
