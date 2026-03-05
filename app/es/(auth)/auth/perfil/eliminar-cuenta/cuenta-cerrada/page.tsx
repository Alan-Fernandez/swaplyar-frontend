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
    <div className="fixed inset-0 z-[9999] bg-white dark:bg-[#1a1a1a] flex min-h-screen w-full flex-col items-center justify-center px-4 animate-fade-in">
      
      <div className="flex w-full max-w-[358px] md:max-w-[1000px] flex-col items-center text-center gap-6 md:gap-8">
        
        <div className="relative mb-2 w-full flex justify-center">
          <Image
            src={accountDeletedImg}
            alt="Cuenta cerrada exitosamente"
            width={350}
            height={250}
            priority
            className="object-contain w-[280px] md:w-[350px] h-auto"
          />
        </div>

        <h1 className="font-titleFont font-medium text-3xl md:text-[40px] leading-[1.2] text-lightText dark:text-custom-whiteD">
          Cuenta cerrada
        </h1>

        <p className="w-full max-w-[994px] font-textFont font-light text-xl md:text-2xl leading-[1.4] text-lightText dark:text-custom-whiteD">
          Gracias por usar SwaplyAr. Esperamos volver a verte pronto. Si cambias de opinión, puedes volver a registrarte después de{' '}
          <span className="font-bold">30 días.</span>
        </p>

        <div className="mt-4 md:mt-8 w-full flex justify-center">
          <ButtonCustom
            title="Volver a la página de inicio"
            onClick={handleGoHome}
            className={`
              w-full md:w-[528px] !h-[38px] md:!h-[48px] !rounded-[50px]
              flex items-center justify-center text-base md:text-lg
              transition-all duration-300 shadow-custom-blueBox

              /* Light mode */
              bg-custom-blue-800 text-white 
              hover:bg-custom-blue-600

              /* Dark mode */
              dark:bg-custom-whiteD dark:text-lightText
              dark:hover:bg-white
              dark:shadow-none
            `} 
            verifiedStatus={''}  
          />
        </div>

      </div>
    </div>
  );
};

export default AccountClosedPage;