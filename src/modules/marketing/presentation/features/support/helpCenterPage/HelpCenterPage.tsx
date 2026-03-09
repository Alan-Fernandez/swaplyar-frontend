'use client';
import Image from 'next/image';
import AnimatedBlurredCircles from '@/src/modules/shared/presentation/components/ui/animations/AnimatedBlurredCircles';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import Link from 'next/link';
import { sectionBottomHelpCenter, sectionLinksHelpCenter } from '@/src/modules/marketing/infrastructure/data/sectionHelpCenter';
import clsx from 'clsx';

import { helpCenter4, helpCenter4Dark, FlyerTrabajoImg, FlyerGif } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
import { Button } from '@/src/modules/shared/presentation/components/ui/Button';
import FlyerTrabajo from '@/src/modules/marketing/presentation/features/recommendations/FlyerTrabajo/FlyerTrabajo';
import ContactForm from '../contact-form/ContactForm';

const HelpCenterPage = () => {
  const { isDark } = useDarkTheme();

  return (
    <>
      <div className="relative my-[40px] flex w-full flex-col items-center justify-center gap-20 px-4 md:my-[80px] md:px-8 navbar-desktop:my-[120px] navbar-desktop:px-4">
        <AnimatedBlurredCircles tope="top-[-260px] z-[-1]" />
        <div className="mt-5 w-full max-w-[1204px] px-6">
          <div className="mx-auto w-full">
            <h1
              style={{ fontFamily: 'var(--font-open-sans)' }}
              className="mx-auto max-w-[592px] text-center font-titleFont text-3xl font-normal leading-[120%] text-atracita-900 dark:text-marfil-50 md:text-[38px] lg2:max-w-[631px]"
            >
              Bienvenido al Centro de Ayuda <span className="hidden lg2:inline">y soporte</span> de SwaplyAr
            </h1>
            <div className="mt-10 flex flex-col gap-3 md:flex-row md:flex-wrap md:justify-center lg2:flex-row lg2:justify-between">
              {sectionLinksHelpCenter.map((item, i: number) => (
                <Link
                  key={i}
                  href={item.href}
                  className="group relative flex flex-col items-center md:w-[346px] lg2:after:absolute lg2:after:-right-4 lg2:after:h-full lg2:after:w-[1px] lg2:after:bg-atracita-200 lg2:after:content-[''] lg2:after:last:hidden lg2:after:dark:bg-marfil-200 xl:after:-mr-6"
                >
                  <div className="max-h-[200px] w-[200px] overflow-hidden">
                    <Image
                      className={`mb-8 h-[200px] w-full object-contain drop-shadow-sm dark:drop-shadow-none ${i === 0 ? 'translate-y-40 scale-[2.5]' : i === 2 ? 'translate-y-14 scale-[1.5]' : ''}`}
                      src={item.image}
                      alt={item.title}
                      width={200}
                      height={200}
                    />
                  </div>
                  <h2
                    className={clsx(
                      'w-full border-t-[1px] text-center font-titleFont text-[28px] font-semibold transition-all duration-300',
                      isDark
                        ? 'border-marfil-200 text-marfil-50 group-hover:text-marfil-100 group-hover:underline'
                        : 'border-atracita-200 text-atracita-800 group-hover:text-atracita-900 group-hover:underline',
                    )}
                  >
                    {item.title}
                  </h2>
                  <p className="mb-none text-center font-textFont font-light text-atracita-700 dark:text-marfil-200">
                    {item.text}
                  </p>
                </Link>
              ))}
            </div>
            <div className="mt-10 flex flex-col text-center font-textFont lg2:flex-row lg2:items-center lg2:justify-center lg2:gap-4">
              <p className="font-light text-atracita-800 dark:text-marfil-100">¿Sospechas que eres víctima de un fraude?</p>
              <Link
                href="/es/centro-de-ayuda/prevencion-y-fraude"
                className="block text-[28px] text-azul-m-500 underline dark:text-azul-m-200"
              >
                obtén información aquí
              </Link>
            </div>
          </div>
          <section className="mx-auto mt-10 flex max-w-[996px] flex-col items-center">
            <ContactForm />
          </section>
          <div className="mx-auto mt-10 flex max-w-[918px] flex-col items-center gap-12 md:flex-row">
            <div className="flex flex-1 flex-shrink-0 overflow-hidden">
              <Image
                className="h-[320px] w-[381px] object-contain drop-shadow-sm dark:drop-shadow-none lg2:h-[386px] lg2:w-[381px]"
                src={isDark ? helpCenter4Dark : helpCenter4}
                alt="Imagen de SwaplyAr Plus Rewards"
                width={360}
                height={270}
              />
            </div>
            <div className="flex max-w-[489px] flex-1 flex-col items-center gap-2 lg2:gap-4">
              <h2 className="text-center font-titleFont text-3xl font-semibold text-atracita-900 dark:text-marfil-50 md:text-[36px]">
                Hacé que cada cambio rinda más con SwaplyAr Plus Rewards™
              </h2>
              <p className="text-center font-textFont font-light text-atracita-800 dark:text-marfil-100">
                No solo cambiás divisas, acumulás beneficios. Unite a nuestra comunidad exclusiva y empezá a disfrutar de
                tasas preferenciales, soporte prioritario y recompensas diseñadas para potenciar tus finanzas en cada
                operación.
              </p>
              <Button
                asChild
                variant="action"
                className="w-full rounded-full text-lg h-[45px] md:h-[48px] md:text-lg lg:text-xl"
              >
                <Link href="/es/programa-de-fidelizacion">Explorar Plus Rewards</Link>
              </Button>
            </div>
          </div>
          <div className="mb-[50px] mt-11 flex w-full max-w-[1204px] flex-col gap-20 px-6 md:mx-auto md:flex-row md:gap-4 lg2:flex-row">
            {sectionBottomHelpCenter.map((item, i: number) => (
              <Link key={i} href={item.href} target="_blank" className="group flex flex-1 flex-col items-center gap-2">
                <Image
                  className="h-[250px] w-[320px] drop-shadow-sm dark:drop-shadow-none md:h-[347px] md:object-contain"
                  src={item.image}
                  alt={item.title}
                  width={320}
                  height={270}
                />
                <div className="flex flex-col items-center gap-2">
                  <h2
                    className={clsx(
                      'text-center font-titleFont text-[28px] font-semibold transition-all duration-300',
                      isDark
                        ? 'text-marfil-50 group-hover:text-marfil-100 group-hover:underline'
                        : 'text-atracita-800 group-hover:text-atracita-900 group-hover:underline',
                    )}
                  >
                    {item.title}
                  </h2>
                  <p className="font-textFont font-light text-atracita-700 dark:text-marfil-200">{item.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <FlyerTrabajo
        href="/es/registro"
        imageSrc={FlyerGif}
        description="Accede a más funciones y guardar tu historial de cambios"
        nameButton="Crear mi cuenta gratis"
      />
    </>
  );
};

export default HelpCenterPage;
