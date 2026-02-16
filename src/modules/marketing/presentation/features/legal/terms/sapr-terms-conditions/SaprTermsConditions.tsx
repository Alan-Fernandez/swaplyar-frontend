'use client';
import Link from 'next/link';
import Image from 'next/image';
import { MdDownloadForOffline } from 'react-icons/md';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import LinkWithHover from '@/src/modules/shared/presentation/components/ui/LinkWithHover/LinkWithHover';
import AnimatedBlurredCircles from '@/src/modules/shared/presentation/components/ui/animations/AnimatedBlurredCircles';
import { sectionTermsAndConditionsPlus } from '@/src/modules/marketing/infrastructure/data/sectionTermsAndConditions';
import { tycDark, tycLight } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
import { Button } from '@/src/modules/shared/presentation/components/ui/Button';

const SaprTermsConditions = () => {
  const { isDark } = useDarkTheme();

  return (
    <div className="relative mx-auto flex w-[clamp(320px,92vw,1026px)] max-w-screen-xl flex-col items-center px-4 py-10 text-atracita-800 md:px-8 lg:mt-[55px]">
      <AnimatedBlurredCircles tope="top-[-1675px] z-[-1]" />
      <section className="flex flex-col items-center md:flex-row md:items-start lg:items-center">
        <h1
          style={{ fontFamily: 'var(--font-open-sans)' }}
          className="flex-1 text-center font-titleFont text-3xl font-normal text-atracita-900 dark:text-marfil-50 md:text-[38px]"
        >
          Términos y Condiciones de Programa de Fidelización
        </h1>
        <Image
          className="hero-img mt-4 hidden h-[179px] w-[332px] md:block lg:h-[205px] lg:w-[380px]"
          src={`${isDark ? tycDark : tycLight}`}
          alt="terminos-y-condiciones"
          width={332}
          height={179}
        />
      </section>

      <section className="mt-[40px] w-full max-w-[1000px]">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-1">
          <section>
            {sectionTermsAndConditionsPlus.map((item, i: number) => {
              const divideTitle = item.title.split('.');
              const sectionId = item.title
                .toLowerCase()
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/(^-|-$)/g, '');

              return (
                <div
                  key={i}
                  id={sectionId}
                  className="mt-6 rounded-2xl border border-atracita/10 bg-marfil-500/50 p-6 shadow-sm backdrop-blur-sm dark:border-marfil/10 dark:bg-azul-m-200/20 dark:text-marfil-50"
                >
                  <h2 className="font-titleFont text-[28px] text-atracita-900 dark:text-marfil-50">
                    {divideTitle[0]}. <span className="text-4xl">{divideTitle[1]}</span>
                  </h2>
                  {item.listLetters && (
                    <div>
                      {item.listLetters.map((subItem, j: number) => (
                        <div key={j} className="mt-4 font-textFont font-light text-atracita-800 dark:text-marfil-100">
                          <h3 className="indent-6 font-semibold">{subItem.title}</h3>
                          <p
                            dangerouslySetInnerHTML={{
                              __html: subItem.text.replace(
                                /(\d+(?:\.\d+)?%|\$\d+(?:\.\d+)?|USD \$\d+|500 puntos)/g,
                                '<strong>$1</strong>',
                              ),
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  )}
                  <p className="mt-6 indent-6 font-textFont font-light text-atracita-800 dark:text-marfil-100">
                    {item.text &&
                      item.text
                        .split(/(swaplyar\.com\/info\/help-center|WhatsApp|centrodeayuda@swaplyar\.com)/)
                        .map((part, k: number) =>
                          part === 'swaplyar.com/es/centro-de-ayuda' ? (
                            <LinkWithHover key={k} href="/es/centro-de-ayuda">
                              swaplyar.com/es/centro-de-ayuda++
                            </LinkWithHover>
                          ) : part === 'WhatsApp' ? (
                            <LinkWithHover key={k} href="https://wa.me/+5491123832198">
                              WhatsApp
                            </LinkWithHover>
                          ) : part === 'centrodeayuda@swaplyar.com' ? (
                            <LinkWithHover key={k} href="mailto:info@swaplyar.com">
                              centrodeayuda@swaplyar.com
                            </LinkWithHover>
                          ) : (
                            <span
                              key={k}
                              dangerouslySetInnerHTML={{
                                __html: part.replace(
                                  /(\d+(?:\.\d+)?%|\$\d+(?:\.\d+)?|USD \$\d+|500 puntos)/g,
                                  '<strong>$1</strong>',
                                ),
                              }}
                            />
                          ),
                        )}
                  </p>
                </div>
              );
            })}
          </section>

          <div className="mb-4 flex justify-center">
            <Button
              asChild
              variant="glass"
              size="responsive"
              className="h-auto py-2 [&_svg]:!h-[32px] [&_svg]:!w-[32px]"
            >
              <Link
                href="https://drive.google.com/file/d/1N7AuQNTzaljvF49dxOIMj2-VmTQlpHPw/view"
                target="_blank"
                className="flex items-center gap-2"
              >
                <MdDownloadForOffline className="h-[32px] w-[32px]" />
                Descargar Términos
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SaprTermsConditions;
