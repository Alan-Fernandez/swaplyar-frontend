'use client';
import FlyerTrabajo from '@/src/modules/marketing/presentation/features/recommendations/FlyerTrabajo/FlyerTrabajo';
import InfoBlock from '@/src/modules/marketing/presentation/features/landing/info/InfoBlock/InfoBlock';
import GuaranteeSection from '@/src/modules/marketing/presentation/components/warranty-section/WarrantySection';
import AnimatedBlurredCircles from '@/src/modules/shared/presentation/components/ui/animations/AnimatedBlurredCircles';
import {
  CentroDeAyuda,
  ElegirSwaplyAr,
  FlyerGif,
  LideresenCambio,
  Porqueelegirnos,
  SeguridadySatisfaccion,
} from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
import { useMargins } from '@/src/modules/shared/infrastructure/providers/MarginProvider';
import { ResponsiveMarginHook } from '@/src/modules/shared/application/hooks/ResponsiveMarginHook';
import Link from 'next/link';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';

const divStyles = {
  infoBlocksContainer: 'flex flex-col items-center justify-center',
  instructionsCalculatorContainer: 'flex space-x-4 justify-center',
};

const WhyChooseSwaplyar: React.FC = () => {
  const { margins } = useMargins();
  const currentMargin = ResponsiveMarginHook(margins);

  const { isDark } = useDarkTheme();

  return (
    <div className="relative flex w-full flex-col gap-12 px-4 py-8 md:gap-16 md:px-8 md:py-10 lg:gap-20 lg:px-4 lg:py-12">
      <AnimatedBlurredCircles tope="top-[-650px]" />

      <div
        className="mx-auto w-full max-w-screen-phone xs-mini-phone2:max-w-screen-tablet md:max-w-screen-desktop"
        style={{ padding: currentMargin }}
      >
        <section className="pt-4 md:pt-0">
          <GuaranteeSection
            title="¿Por Qué Elegir SwaplyAr para Tu Cambio de Divisas?"
            imageSrc={ElegirSwaplyAr}
            imageAlt="¿Por Qué Elegir SwaplyAr para Tu Cambio de Divisas?"
            contentNode={
              <>
                <p className="text-pretty text-left text-base leading-relaxed md:text-lg lg:text-xl">
                  Si estás buscando seguridad y confiabilidad en el intercambio de tu dinero digital, SwaplyAr es tu
                  mejor opción. Descubre por qué somos la elección preferida para cambiar divisas de PayPal, con las
                  mejores tasas del mercado y una plataforma fácil de usar.
                </p>
              </>
            }
          />
        </section>

        <section className="mt-12 space-y-16 md:mt-16 md:space-y-24 lg:mt-20 lg:space-y-32">
          <InfoBlock
            title="¿Por qué elegirnos?"
            imageSrc={Porqueelegirnos}
            imageAlt="Cambia USD de PayPal por ARS"
            customContainerClassName="pt-4 md:pt-0"
            customGap={40}
            customContentWidth={742}
            contentNode={
              <div className="flex h-[338px] flex-col justify-center md:h-auto">
                <p className="mb-3 text-sm md:mb-4 md:text-base lg:text-lg">Las razones para elegirnos incluyen:</p>
                <span className="mx-auto flex justify-center p-2 md:p-3 lg:p-4">
                  <ol className="mt-3 w-full max-w-[90%] list-decimal space-y-1 text-pretty text-left text-sm md:mt-4 md:text-base lg:max-w-[100%]">
                    <li>Más rápido, más fácil y la mejor tasa del mercado.</li>
                    <li>Los Pedidos son completados en menos de 1 hora.</li>
                    <li>Soporte mediante Chat en WhatsApp.</li>
                    <li>Seguridad.</li>
                    <li>Actualización diaria con tasas competitivas.</li>
                    <li>Descuentos para clientes activos.</li>
                    <li>Servicio 24/7.</li>
                  </ol>
                </span>
              </div>
            }
          />

          <InfoBlock
            title="SwaplyAr: Líder en Intercambio de Divisas entre Billeteras Virtuales y Criptomonedas"
            imageSrc={LideresenCambio}
            imageAlt="Recarga PayPal"
            customContainerClassName="pt-4 md:pt-0"
            customGap={40}
            customContentWidth={742}
            content="
                Orgullosos de ofrecer las mejores tasas del mercado, en SwaplyAr nos
                avalan más de 1,500 usuarios satisfechos. El 90% nos recomienda por
                nuestra plataforma segura y fácil de usar. Únete y maximiza tu dinero
                digital con confianza.
            "
          />

          <InfoBlock
            title="Tu Seguridad y Satisfacción Son Nuestra Prioridad en SwaplyAr"
            imageSrc={SeguridadySatisfaccion}
            imageAlt="Recarga PayPal"
            customContainerClassName="pt-4 md:pt-0"
            customGap={40}
            customContentWidth={742}
            content="
                Con nosotros, tu dinero y tú están en manos seguras. Nuestro dedicado
                equipo de soporte al cliente está disponible en todo momento para
                asegurar que cualquier duda o inconveniente sea resuelto rápidamente,
                garantizando una experiencia sin estrés.
            "
          />
        </section>
      </div>

      <FlyerTrabajo
        imageSrc={FlyerGif}
        href="/es/como-usar-swaplyar"
        description="Descubrí cómo aprovechar al máximo SwaplyAr"
        nameButton="Aprendé a transferir"
      />
    </div>
  );
};

export default WhyChooseSwaplyar;
