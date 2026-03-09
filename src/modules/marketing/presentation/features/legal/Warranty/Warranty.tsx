// /components/about-us/AboutUs.tsx
'use client';
import Image from 'next/image';
import CardWarranty from '@/src/modules/shared/presentation/components/ui/cards/card-warranty/card-warranty';
import { TextWarranty, cardsData } from '@/src/modules/marketing/infrastructure/data/mockWarranty';
import { useMargins } from '@/src/modules/shared/infrastructure/providers/MarginProvider';
import { ResponsiveMarginHook } from '@/src/modules/shared/application/hooks/ResponsiveMarginHook';
import AnimatedBlurredCircles from '@/src/modules/shared/presentation/components/ui/animations/AnimatedBlurredCircles';
import { Garantizamos, Ventajaalelegirswaplyar } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';

const Warranty = () => {
  const { margins } = useMargins();
  const currentMargin = ResponsiveMarginHook(margins);



  return (
    <main className="relative mt-[10px] flex w-full flex-col items-center justify-center gap-20 py-10 md:mt-[5px] lg:mt-[40px]">
      <AnimatedBlurredCircles tope="top-[-150px] z-[-1]" />
      <section
        className="w-full max-w-[358px] flex-col items-center justify-center gap-12 md:max-w-[704px] lg:max-w-[1000px]"
        style={{ margin: currentMargin }}
      >
        <h1
          style={{ fontFamily: 'var(--font-open-sans)' }}
          className="w-full text-center font-titleFont text-3xl font-normal md:text-[38px] lg:px-16"
        >
          Seguridad y confianza en cada transacción
        </h1>
        <section className="mt-[30px] flex w-full flex-col items-center justify-between gap-10 md:flex-row">
          <div className="h-auto w-full md:w-1/2 lg:w-3/5">
            <p className="mx-auto w-full max-w-3xl font-textFont text-base font-light leading-relaxed text-atracita/90 dark:text-marfil/90 md:mx-0 md:text-left">
              {TextWarranty[0].text}
            </p>
          </div>

          <Image
            className="mx-auto w-[300px] drop-shadow-light dark:drop-shadow-darkmode md:mx-0 md:w-[333px] lg:w-[338px]"
            src={Garantizamos}
            alt={'Garantizamos'}
            width={338}
            height={384}
          />
        </section>
        <section className="mx-auto mt-10 w-full max-w-screen-md">
          <CardWarranty cardsData={cardsData} />
        </section>

        <section className="mx-auto mb-[-30px] mt-10 flex w-full max-w-[358px] flex-col items-center gap-5 text-left text-lightText dark:text-darkText md:max-w-[704px] md:flex-row md:justify-between md:gap-0 lg:max-w-[1000px] lg:justify-start lg:gap-5">
          <Image
            className="h-[300px] w-[358px] object-contain drop-shadow-light dark:drop-shadow-darkmode md:h-[300px] md:w-[331px] lg:h-[400px] lg:w-[454px]"
            src={Ventajaalelegirswaplyar}
            alt={'Ventajas de elegir SwaplyAr'}
            width={454}
            height={400}
          />
          <article className="mt-10 flex w-full flex-col md:mt-0 lg:max-w-none">
            <h2 className="font-titleFont text-[30px] leading-tight">{TextWarranty[1].title}</h2>
            <p className="mb-4 mt-4 font-textFont text-base font-light leading-relaxed">
              {TextWarranty[1].text}
            </p>
          </article>
        </section>
      </section>
    </main>
  );
};

export default Warranty;
