import React from 'react';
import AnimatedBlurredCircles from '@/src/modules/shared/presentation/components/ui/animations/AnimatedBlurredCircles';
import { sectionPrivacyPolicy } from '@/src/modules/transactions/domain/sectionPrivacyPolicy';

const PrivacyPolicy: React.FC = () => {


  return (
    <div className="relative mx-auto flex w-full max-w-[1204px] flex-col items-center px-4 py-10 text-atracita-800 md:px-8 lg:mt-[55px]">
      <AnimatedBlurredCircles tope="top-[-1675px]" />



      <section className="flex flex-col items-center text-center">
        <h1 className="font-titleFont text-3xl font-normal text-atracita-900 dark:text-marfil-50 md:text-[38px] leading-tight">
          Política de Privacidad
        </h1>
      </section>

      <section className="mt-[40px] w-full max-w-[1000px]">
        <div className="grid grid-cols-1 gap-6">
          {sectionPrivacyPolicy.filter(Boolean).map((item, i) => {
            if (!item) return null;
            const divideTitle = (item.title ?? '').split('.');
            const sectionId = (item.title ?? '')
              .toLowerCase()
              .normalize('NFD')
              .replace(/[\u0300-\u036f]/g, '')
              .replace(/[^a-z0-9]+/g, '-')
              .replace(/(^-|-$)/g, '');

            return (
              <div
                key={i}
                id={sectionId}
                className="w-full rounded-2xl border border-atracita/10 bg-marfil-500/50 p-6 shadow-sm backdrop-blur-sm dark:border-marfil/10 dark:bg-azul-m-200/20 dark:text-marfil-50 md:p-8"
              >
                {/* Título principal */}
                <h2 className="font-titleFont text-[28px] text-atracita-900 dark:text-marfil-50">
                  {divideTitle[0]}. <span className="text-4xl">{divideTitle[1] ?? ''}</span>
                </h2>

                {/* Render dinámico en orden exacto */}
                <div className="mt-6">
                  {Array.isArray(item.blocks) &&
                    item.blocks.map((block: any, idx: number) => {
                      if (block.type === 'text') {
                        return (
                          <p
                            key={idx}
                            className="mt-4 font-textFont font-light leading-relaxed text-atracita-800 dark:text-marfil-100"
                            dangerouslySetInnerHTML={{ __html: block.value }}
                          />
                        );
                      }

                      if (block.type === 'subtitle') {
                        return (
                          <h3 key={idx} className="mt-6 font-textFont font-semibold text-lg text-atracita-900 dark:text-marfil-50">
                            {block.value}
                          </h3>
                        );
                      }

                      if (block.type === 'list') {
                        return (
                          <ul key={idx} className="mt-4 list-disc pl-8 font-textFont font-light leading-relaxed text-atracita-800 dark:text-marfil-100">
                            {block.value.map((li: string | any, i: number) => (
                              <li
                                key={i}
                                className="mb-2 pl-2"
                                dangerouslySetInnerHTML={{
                                  __html: typeof li === 'string' ? li : li.type === 'text' ? li.value : li,
                                }}
                              />
                            ))}
                          </ul>
                        );
                      }

                      return null;
                    })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
