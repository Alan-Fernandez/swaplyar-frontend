'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import ButtonBack from '@/src/modules/shared/presentation/components/ui/ButtonBack';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { Button } from '@/src/modules/shared/presentation/components/ui/Button';

const ProximosPasosPage = () => {
  const router = useRouter();
  const { isDark } = useDarkTheme();
  const { data: session } = useSession();
  const [isLoading, setIsLoading] = useState(false);

  const userEmail = session?.user?.email || "Tu cuenta";

  const handleNextStep = () => {
    setIsLoading(true);
    router.push('/es/auth/perfil/eliminar-cuenta/confirmacion');
  };

  const stepsData = [
    {
      title: "Tu cuenta",
      items: [
        <><strong className="font-bold text-custom-blue-800 dark:text-custom-blue-400">{userEmail}</strong> de la cuenta se eliminará de forma permanente y no podrá recuperarse</>,
        "El sistema de recompensas de SwaplyAr Plus Reward se desactivará.",
        "El sistema de envío de correos electrónicos se suspenderá"
      ]
    },
    {
      title: "Tu información personal",
      items: [
        "El uso del correo electrónico y datos personales se eliminará.",
        <>Tu información personal no se puede utilizar para registrar una nueva cuenta durante <strong className="font-bold">90 días</strong>.</>
      ]
    },
    {
      title: "Tus órdenes o solicitudes",
      items: [
        "Todas tus órdenes o solicitudes se cancelarán.",
        "Si cuentas con órdenes o solicitudes en curso estas se finalizarían o se realizaría el reembolso a la cuenta de origen."
      ]
    }
  ];

  return (
    <div className="mx-4 mt-6 flex w-full max-w-[1000px] animate-fade-in flex-col md:mx-0 md:mt-[47px]">

      {/* Header */}
      <div className="relative mb-8 flex items-center justify-start">
        <div className="absolute -left-2 top-0 md:-left-4">
          <ButtonBack
            onClick={() => router.back()}
            isDark={isDark}
            className="!m-0"
          />
        </div>

        <h1 className="pl-12 text-left font-titleFont text-[28px] font-normal leading-tight text-atracita dark:text-white md:pl-16 md:text-[38px]">
          Próximos pasos
        </h1>
      </div>

      {/* Lista de advertencias (Cards con Liquid Glass) */}
      <div className="flex flex-col gap-6">
        {stepsData.map((step, index) => (
          <div
            key={index}
            className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 dark:bg-black/10 shadow-lg backdrop-blur-md"
          >
            <h2 className="font-textFont text-xl font-semibold text-atracita dark:text-white">
              {step.title}
            </h2>

            <ul className="ml-8 list-disc space-y-2">
              {step.items.map((item, i) => (
                <li
                  key={i}
                  className="font-textFont text-base font-light leading-relaxed text-custom-grayD-800 dark:text-custom-whiteD"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Botón de Acción */}
      <div className="mt-8 flex w-full justify-center md:justify-start md:mt-12">
        <Button
          variant="action"
          size="responsive"
          loading={isLoading}
          onClick={handleNextStep}
          className="w-full rounded-full md:max-w-[300px]"
        >
          Comprendo
        </Button>
      </div>
    </div>
  );
};

export default ProximosPasosPage;