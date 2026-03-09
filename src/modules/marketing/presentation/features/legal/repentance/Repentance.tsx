'use client';
import React from 'react';
import Form from './form/Form';
import { regretsPc } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
import Image from 'next/image';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import AnimatedBlurredCircles from '@/src/modules/shared/presentation/components/ui/animations/AnimatedBlurredCircles';
import { regretsPhone } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
import ButtonBack from '@/src/modules/shared/presentation/components/ui/ButtonBack';
import clsx from 'clsx';
import ShortButton from '@/src/modules/shared/presentation/components/ui/NewButtons/ShortButton';

const RepentanceForm = () => {
  const { isDark } = useDarkTheme();

  return (
    <div className="mx-auto my-[40px] flex w-full max-w-[1204px] flex-col items-center justify-center px-4 md:my-[80px] md:px-8 navbar-desktop:my-[120px] navbar-desktop:px-4">
      <AnimatedBlurredCircles tope="top-[124px]" />
      <div className="flex flex-col md:gap-7">
        <div className="mx-auto mt-10 flex min-h-full w-full max-w-[506px] flex-wrap justify-center md:mt-[90px] md:hidden">
          <Image
            src={regretsPhone}
            alt="regretsPhone"
            width={200}
            height={0}
            className="h-full object-contain drop-shadow-light dark:drop-shadow-darkmode"
          />
          <div
            className={`min-w-full flex-wrap justify-center border-t-2 lg2:hidden ${isDark ? 'border-t-white' : 'border-t-buttonsLigth'}`}
          ></div>
        </div>
        <h1 className="mx-auto max-w-[506px] text-center font-titleFont text-3xl font-normal leading-[120%] text-atracita dark:text-marfil md:max-w-[704px] md:text-[38px]">
          Solicita tu reembolso de forma rápida y sencilla
        </h1>
        <p className="mx-auto max-w-[679px] text-center font-textFont text-base font-light text-atracita dark:text-marfil lg:text-xl lg2:max-w-[792px]">
          Completa los datos requeridos con precisión para iniciar tu solicitud de reembolso. Procesaremos tu pedido de
          forma segura y devolveremos el dinero a la cuenta de origen. El tiempo estimado de reintegro es de{' '}
          <strong>24 a 48 hs</strong> hábiles.
        </p>
        <p className="mt-2 w-full text-center font-textFont text-base font-normal text-atracita dark:text-marfil md:mb-2 md:text-xl lg2:mx-auto lg2:max-w-[637px]">
          Introduce los datos exactamente como aparecen en el email recibido.
        </p>
      </div>
      <div className="flex w-full flex-col md:flex-row lg2:max-w-[792px]">
        <div
          className={`relative mr-10 mt-2 hidden min-h-full w-[302px] items-center justify-center md:block md:content-center md:after:absolute md:after:right-[-20px] md:after:top-0 md:after:h-full md:after:w-[1px] md:after:bg-buttonsLigth md:after:content-[''] ${isDark ? 'md:after:bg-darkText' : ''}`}
        >
          <Image
            src={regretsPc}
            alt="regretsPc"
            width={152}
            height={400}
            className="ml-[35px] mr-[40px] h-[400px] w-[152px] scale-x-[-1] object-contain drop-shadow-light dark:drop-shadow-darkmode"
          />
        </div>

        <div className="flex h-full w-full flex-col items-center justify-center gap-4 border-0">
          <Form />
        </div>
      </div>
    </div>
  );
};

export default RepentanceForm;
