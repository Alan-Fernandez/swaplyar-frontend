'use client';

import Image from 'next/image';
import { signOut } from 'next-auth/react';
import { useEffect } from 'react';
import { accountDeletedImg } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
import { ButtonCustom } from '@/src/modules/shared/presentation/components/ui/ButtonCustom';

const AccountClosedPage = () => {
  // 1. Apenas el usuario llega a esta pantalla, destruimos su sesión en segundo plano.
  useEffect(() => {
    signOut({ redirect: false });
  }, []);

  const handleGoHome = async () => {
    // 2. Al hacer clic, nos aseguramos de enviarlo directo a la página de login
    // 💡 Nota: Cambia '/es/auth/login' por '/' si prefieres que vaya a la landing page
    await signOut({ callbackUrl: '/es/auth/login' });
  };

  return (
    // 3. El truco maestro: 'fixed inset-0 z-[9999] bg-white dark:bg-[#1a1a1a]'
    // Esto hace que esta vista cubra toda la pantalla, tapando el Header del Layout original.
    <div className="animate-fade-in fixed inset-0 z-[9999] flex min-h-screen w-full flex-col items-center justify-center bg-white px-4 dark:bg-[#1a1a1a]">
      <div className="flex w-full max-w-[358px] flex-col items-center gap-6 text-center md:max-w-[1000px] md:gap-8">
        <div className="relative mb-2 flex w-full justify-center">
          <Image
            src={accountDeletedImg}
            alt="Cuenta cerrada exitosamente"
            width={350}
            height={250}
            priority
            className="h-auto w-[280px] object-contain md:w-[350px]"
          />
        </div>

        <h1 className="font-titleFont text-3xl font-medium leading-[1.2] text-lightText dark:text-custom-whiteD md:text-[40px]">
          Cuenta cerrada
        </h1>

        <p className="w-full max-w-[994px] font-textFont text-xl font-light leading-[1.4] text-lightText dark:text-custom-whiteD md:text-2xl">
          Gracias por usar SwaplyAr. Esperamos volver a verte pronto. Si cambias de opinión, puedes volver a registrarte
          después de <span className="font-bold">30 días.</span>
        </p>

        <div className="mt-4 flex w-full justify-center md:mt-8">
          <ButtonCustom
            title="Volver a la página de inicio"
            onClick={handleGoHome}
            className={`/* Light mode */ /* Dark mode */ shadow-custom-blueBox flex !h-[38px] w-full items-center justify-center !rounded-[50px] bg-custom-blue-800 text-base text-white transition-all duration-300 hover:bg-custom-blue-600 dark:bg-custom-whiteD dark:text-lightText dark:shadow-none dark:hover:bg-white md:!h-[48px] md:w-[528px] md:text-lg`}
            verifiedStatus={''}
          />
        </div>
      </div>
    </div>
  );
};

export default AccountClosedPage;
