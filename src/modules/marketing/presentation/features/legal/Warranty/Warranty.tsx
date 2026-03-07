// /components/about-us/AboutUs.tsx
'use client';
import Image from 'next/image';
import CardWarranty from '@/src/modules/shared/presentation/components/ui/cards/card-warranty/card-warranty';
import { TextWarranty, cardsData } from '@/src/modules/marketing/infrastructure/data/mockWarranty';
import { useMargins } from '@/src/modules/shared/infrastructure/providers/MarginProvider';
import { ResponsiveMarginHook } from '@/src/modules/shared/application/hooks/ResponsiveMarginHook';
import AnimatedBlurredCircles from '@/src/modules/shared/presentation/components/ui/animations/AnimatedBlurredCircles';
import {
  Garantizamos,
  Ventajaalelegirswaplyar,
} from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';

const Warranty = () => {
  const { margins } = useMargins();
  const currentMargin = ResponsiveMarginHook(margins);

  const combinedText = TextWarranty.slice(-2).map((item) => {
    let content = item.text;
    if (item.links) {
      if (Array.isArray(item.links)) {
        content += item.links
          .map((link) => ` <u><LinkWithHover href="${link.link}">${link.name}</LinkWithHover></u>`)
          .join(', ');
      } else {
        content += ` <u><LinkWithHover href="${item.links.link}">${item.links.name}</LinkWithHover></u>`;
      }
    }
    return content;
  });

  return (
    <main className="relative mt-[10px] flex w-full flex-col items-center justify-center gap-20 py-10 md:mt-[5px] lg:mt-[40px]">
      <AnimatedBlurredCircles tope="top-[-150px]" />
      <section
        className="w-full max-w-[358px] flex-col items-center justify-center gap-12 md:max-w-[704px] lg:max-w-[927px]"
        style={{ margin: currentMargin }}
      >
        <h1 className="w-full text-center font-titleFont text-[32px] font-medium md:text-[40px] lg:px-16">
          Seguridad y confianza en cada transacción
        </h1>
        <section className="mt-[30px] flex flex-col items-center justify-between md:flex-row">
          <div className="h-auto w-full max-w-[358px] md:h-[144px] md:max-w-[371px] lg:max-w-[478px]">
            <p className="mx-auto w-full max-w-[358px] font-textFont text-base font-light leading-relaxed md:mx-0 md:max-w-[355px] md:text-left lg:ml-[90px] lg:max-w-[388px]">
              {TextWarranty[0].text}
            </p>
          </div>

          <Image
            className="mx-auto w-[300px] drop-shadow-light dark:drop-shadow-darkmode md:mx-0 md:mr-[90px] md:w-[333px] lg:mr-[90px] lg:w-[338px]"
            src={Garantizamos}
            alt={'Garantizamos'}
            width={338}
            height={384}
          />
        </section>
        <section className="mx-auto mt-10 w-full max-w-screen-md">
          <CardWarranty cardsData={cardsData} />
        </section>

        <section className="mx-auto mb-[-30px] mt-10 flex w-full max-w-[358px] flex-col items-center gap-5 text-left text-lightText dark:text-darkText md:max-w-[704px] md:flex-row md:justify-between md:gap-0 lg:max-w-[927px] lg:justify-start lg:gap-5">
          <Image
            className="h-[300px] w-[358px] object-contain drop-shadow-light dark:drop-shadow-darkmode md:h-[300px] md:w-[331px] lg:h-[400px] lg:w-[454px]"
            src={Ventajaalelegirswaplyar}
            alt={'Ventajas de elegir SwaplyAr'}
            width={454}
            height={400}
          />
          <article className="mt-10 flex w-full max-w-[358px] flex-col md:mt-0 md:max-w-[360px] lg:max-w-[388px]">
            <h2 className="font-textFont text-[30px] leading-tight">{TextWarranty[1].title}</h2>
            <p className="mb-4 mt-0 font-textFont text-base font-light leading-relaxed md:mt-0 md:max-w-[360px]">
              {combinedText.map((text, index) => (
                <span key={index} dangerouslySetInnerHTML={{ __html: text }} />
              ))}
            </p>
          </article>
        </section>
      </section>
    </main>
  );
};

export default Warranty;
