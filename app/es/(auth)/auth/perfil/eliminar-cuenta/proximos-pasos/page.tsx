'use client';

import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react'; 
import ButtonBack from '@/src/modules/shared/presentation/components/ui/ButtonBack'; 
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { ButtonCustom } from '@/src/modules/shared/presentation/components/ui/ButtonCustom';

const ProximosPasosPage = () => {
  const router = useRouter();
  const { isDark } = useDarkTheme();
  const { data: session } = useSession();

  const userEmail = session?.user?.email || "Tu cuenta";

  const stepsData = [
    {
      title: "Tu cuenta",
      items: [
        `${userEmail} de la cuenta se eliminará de forma permanente y no podrá recuperarse`,
        "El sistema de recompensas de SwplyAr plus Reward se desactivarán.",
        "El sistema de envío de correo electrónico se suspenderá"
      ]
    },
    {
      title: "Tu información personal",
      items: [
        "El uso del correo electrónico y datos personales se eliminará.",
        "Tu información personal no se puede utilizar para registrar una nueva cuenta durante 90 días."
      ]
    },
    {
      title: "Tus ordenes o solicitudes",
      items: [
        "Todas tus ordenes o solicitudes se cancelarán.",
        "Si cuentas con ordenes o solicitudes en curso estas se finalizaría o se realizaría el rembolso a la cuenta de origen."
      ]
    }
  ];

  return (
    <div className="w-full max-w-[358px] md:max-w-[1000px] animate-fade-in bg-transparent relative z-10 mt-6 md:mt-[47px] px-4 md:pl-5 mx-auto md:mx-0">
      
      {/* Header: Título y Botón Atrás */}
      <div className="relative mb-6 md:mb-10 flex items-start md:items-center justify-start">
        <ButtonBack 
          onClick={() => router.back()} 
          isDark={isDark}
          className="!absolute left-0 top-1 md:top-auto -ml-2" 
        />
        <h2 className="text-left pl-10 md:pl-16 text-2xl md:text-[40px] font-medium leading-[1.2] font-titleFont text-lightText dark:text-custom-whiteD">
          Próximos pasos
        </h2>
      </div>

      {/* Contenedor de tarjetas */}
      <div className="flex flex-col gap-4 md:gap-6 mb-8 md:mb-10 ">
        {stepsData.map((step, index) => (
          <div 
            key={index}
            className="w-full rounded-[16px] bg-custom-whiteD-500 dark:bg-custom-grayD-800 
                       px-[10px] py-[24px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]"
          >
            <h3 className="mb-2 px-4 font-titleFont font-bold text-lg text-black dark:text-custom-whiteD">
              {step.title}
            </h3>
            
            <ul className="list-disc pl-9 space-y-1">
              {step.items.map((item, i) => (
                <li 
                  key={i}
                  className="font-textFont font-normal text-[16px] leading-[20px] text-[#4B4B4B] dark:text-custom-grayD-200"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Botón de Acción Responsive */}
      <div className="flex justify-center md:justify-start w-full md:w-auto mb-8">
        <ButtonCustom
          title="Comprendo"
          onClick={() => router.push('/es/auth/perfil/eliminar-cuenta/confirmacion')}
          className={`
            w-full md:w-auto md:min-w-[224px] !h-[42px] !rounded-[50px]
            text-base font-medium transition-all duration-200
            
            /* Light Mode: Azul Oscuro #012A8E */
            bg-custom-blue-800 text-white hover:bg-custom-blue-600
            
            /* Dark Mode: Beige #EBE7E0 */
            dark:bg-custom-whiteD dark:text-lightText dark:hover:bg-white
          `}
        />
      </div>
    </div>
  );
};

export default ProximosPasosPage;