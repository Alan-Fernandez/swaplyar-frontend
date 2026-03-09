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

  const userEmail = session?.user?.email || 'Tu cuenta';

  const stepsData = [
    {
      title: 'Tu cuenta',
      items: [
        `${userEmail} de la cuenta se eliminará de forma permanente y no podrá recuperarse`,
        'El sistema de recompensas de SwplyAr plus Reward se desactivarán.',
        'El sistema de envío de correo electrónico se suspenderá',
      ],
    },
    {
      title: 'Tu información personal',
      items: [
        'El uso del correo electrónico y datos personales se eliminará.',
        'Tu información personal no se puede utilizar para registrar una nueva cuenta durante 90 días.',
      ],
    },
    {
      title: 'Tus ordenes o solicitudes',
      items: [
        'Todas tus ordenes o solicitudes se cancelarán.',
        'Si cuentas con ordenes o solicitudes en curso estas se finalizaría o se realizaría el rembolso a la cuenta de origen.',
      ],
    },
  ];

  return (
    <div className="animate-fade-in relative z-10 mx-auto mt-6 w-full max-w-[358px] bg-transparent px-4 md:mx-0 md:mt-[47px] md:max-w-[1000px] md:pl-5">
      {/* Header: Título y Botón Atrás */}
      <div className="relative mb-6 flex items-start justify-start md:mb-10 md:items-center">
        <ButtonBack
          onClick={() => router.back()}
          isDark={isDark}
          className="!absolute left-0 top-1 -ml-2 md:top-auto"
        />
        <h2 className="pl-10 text-left font-titleFont text-2xl font-medium leading-[1.2] text-lightText dark:text-custom-whiteD md:pl-16 md:text-[40px]">
          Próximos pasos
        </h2>
      </div>

      {/* Contenedor de tarjetas */}
      <div className="mb-8 flex flex-col gap-4 md:mb-10 md:gap-6">
        {stepsData.map((step, index) => (
          <div
            key={index}
            className="w-full rounded-[16px] bg-custom-whiteD-500 px-[10px] py-[24px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] dark:bg-custom-grayD-800"
          >
            <h3 className="mb-2 px-4 font-titleFont text-lg font-bold text-black dark:text-custom-whiteD">
              {step.title}
            </h3>

            <ul className="list-disc space-y-1 pl-9">
              {step.items.map((item, i) => (
                <li
                  key={i}
                  className="font-textFont text-[16px] font-normal leading-[20px] text-[#4B4B4B] dark:text-custom-grayD-200"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Botón de Acción Responsive */}
      <div className="mb-8 flex w-full justify-center md:w-auto md:justify-start">
        <ButtonCustom
          title="Comprendo"
          onClick={() => router.push('/es/auth/perfil/eliminar-cuenta/confirmacion')}
          className={`/* Light Mode: Azul Oscuro #012A8E */ /* Dark Mode: Beige #EBE7E0 */ !h-[42px] w-full !rounded-[50px] bg-custom-blue-800 text-base font-medium text-white transition-all duration-200 hover:bg-custom-blue-600 dark:bg-custom-whiteD dark:text-lightText dark:hover:bg-white md:w-auto md:min-w-[224px]`}
        />
      </div>
    </div>
  );
};

export default ProximosPasosPage;
