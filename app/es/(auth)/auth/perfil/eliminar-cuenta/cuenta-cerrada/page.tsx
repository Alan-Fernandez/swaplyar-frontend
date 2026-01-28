'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { accountDeletedImg } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
import { ButtonCustom } from '@/src/modules/shared/presentation/components/ui/ButtonCustom';

const AccountClosedPage = () => {
  const router = useRouter();

  const handleGoHome = () => {
    router.push('/');
  };

  return (
    <div className="flex min-h-[80vh] w-full flex-col items-center justify-center px-4 animate-fade-in">
      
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
            className= {`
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
            `} verifiedStatus={''}  
          />
        </div>

      </div>
    </div>
  );
};

export default AccountClosedPage;