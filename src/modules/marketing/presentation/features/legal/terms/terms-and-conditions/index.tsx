'use client';
import React from 'react';
import LinkWithHover from '@/src/modules/shared/presentation/components/ui/LinkWithHover/LinkWithHover';
import { TerminosCondiciones } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
import Image from 'next/image';
import AnimatedBlurredCircles from '@/src/modules/shared/presentation/components/ui/animations/AnimatedBlurredCircles';
import {
  sectionTermsAndConditions,
} from '@/src/modules/marketing/infrastructure/data/sectionTermsAndConditions';

const TermsAndConditions: React.FC = () => {
  const generateId = (title: string) => {
    return title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // Eliminar acentos
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  };

  const renderSection = (item: any, i: number, isPlus: boolean = false) => {
    const divideTitle = item.title.split('.');
    const sectionId = generateId(item.title);

    return (
      <section
        key={`${isPlus ? 'plus-' : ''}${i}`}
        id={sectionId}
        className="mx-auto w-full rounded-2xl border border-atracita/10 bg-marfil-500/50 p-6 shadow-sm backdrop-blur-sm dark:border-marfil/10 dark:bg-azul-m-200/20 dark:text-marfil-50 md:max-w-[900px]"
      >
        <h2 className="font-titleFont text-[28px]">
          {divideTitle[0]}. <span className="text-4xl">{divideTitle[1]}</span>
        </h2>

        {item.text && (
          <div className="mt-4 font-textFont font-light">
            {item.text.includes('Política de Privacidad') ? (
              <>
                {item.text.split('Política de Privacidad')[0]}
                <LinkWithHover href="/politica-de-privacidad">Política de Privacidad</LinkWithHover>
              </>
            ) : item.text.includes('Dirección General de Defensa y Protección al Consumidor.') ? (
              <>
                {item.text.split('Dirección General de Defensa y Protección al Consumidor.')[0]}
                <LinkWithHover href="https://buenosaires.gob.ar/defensaconsumidor/direccion-general">
                  Dirección General de Defensa y Protección al Consumidor.
                </LinkWithHover>
              </>
            ) : (
              item.text
            )}
          </div>
        )}

        {item.listLetters && (
          <div className="mt-4 flex flex-col gap-2 font-textFont font-light">
            {item.listLetters.map((line: any, idx: number) => (
              <div key={idx} className="pl-2">
                {typeof line === 'string' ? (
                  <p className="indent-2">{line}</p>
                ) : (
                  <div className="mb-2">
                    <strong className="block font-medium text-atracita-900 dark:text-marfil-50">
                      {line.title}
                    </strong>
                    <p className="indent-2">{line.text}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {item.secondText && (
          <p className="mt-6 indent-6 font-textFont font-light">
            {item.secondText.includes('centrodeayuda@swaplyar.com') ? (
              <>
                {item.secondText.split('centrodeayuda@swaplyar.com')[0]}
                <LinkWithHover href="mailto:info@swaplyar.com">centrodeayuda@swaplyar.com</LinkWithHover>
              </>
            ) : item.secondText.includes('infodnpdp@just.gov.ar') ? (
              <>
                {item.secondText.split('infodnpdp@just.gov.ar')[0]}
                <LinkWithHover href="https://www.argentina.gob.ar/aaip/datospersonales">
                  infodnpdp@just.gov.ar
                </LinkWithHover>
              </>
            ) : (
              item.secondText
            )}
          </p>
        )}

        {item.list && (
          <ul className="mt-6 list-disc pl-4 font-textFont font-light">
            {item.list.map((li: string, idx: number) => (
              <li key={idx}>
                {li.includes('Email:') ? (
                  <>
                    Email: <LinkWithHover href="mailto:info@swaplyar.com">centrodeayuda@swaplyar.com</LinkWithHover>
                  </>
                ) : li.includes('Plataforma de soporte:') ? (
                  <>
                    Plataforma de soporte:{' '}
                    <LinkWithHover href="/es/centro-de-ayuda">swaplyar.com/es/centro-de-ayuda</LinkWithHover>
                  </>
                ) : (
                  li
                )}
              </li>
            ))}
          </ul>
        )}

        {item.thirdText && <p className="mt-6 indent-6 font-textFont font-light">{item.thirdText}</p>}
        {item.fourthText && <p className="mt-6 indent-6 font-textFont font-light">{item.fourthText}</p>}
        {item.fifthText && <p className="mt-6 indent-6 font-textFont font-light">{item.fifthText}</p>}
      </section>
    );
  };

  return (
    <div className="relative mx-auto flex w-[clamp(320px,92vw,1026px)] max-w-screen-xl flex-col items-center px-4 py-10 text-atracita-800 md:px-8 lg:mt-[55px]">
      <AnimatedBlurredCircles tope="top-[-1675px] z-[-1]" />

      <section className="flex w-full flex-col items-center gap-2 md:flex-row md:items-center lg:items-center">
        <h1
          style={{ fontFamily: 'var(--font-open-sans)' }}
          className="mt-[10px] w-full max-w-[592px] flex-1 text-center font-titleFont text-3xl font-normal text-atracita-900 dark:text-marfil-50 md:w-auto md:text-[38px] md:leading-tight"
        >
          Términos y condiciones de uso y navegación del sitio SwaplyAr
        </h1>

        <Image
          className="hero-img mx-auto mt-4 hidden h-auto w-full max-w-[401px] drop-shadow-light dark:drop-shadow-darkmode md:block"
          src={TerminosCondiciones}
          alt="terminos-y-condiciones"
          width={401}
          height={385}
        />
      </section>

      <div className="mb-0 mt-[40px] flex w-full flex-col gap-6 lg:mb-[60px]">
        {/* Sección General */}
        {sectionTermsAndConditions.map((item, i) => renderSection(item, i))}


      </div>
    </div>
  );
};

export default TermsAndConditions;
