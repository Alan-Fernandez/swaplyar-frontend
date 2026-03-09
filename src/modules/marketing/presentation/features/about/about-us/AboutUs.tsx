// AboutUs.tsx
'use client';
import Image from 'next/image';
import CaedAboutUs from '@/src/modules/shared/presentation/components/ui/cards/caed-about-us/caed-about-us';
import Link from 'next/link';
import {
  Apoyo,
  Transparencia,
  Simplicidad,
  Eficiencia,
  FlyerGif,
  swaplyArCEO,
} from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
import AnimatedBlurredCircles from '@/src/modules/shared/presentation/components/ui/animations/AnimatedBlurredCircles';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import FlyerTrabajo from '../../recommendations/FlyerTrabajo/FlyerTrabajo';

const cardsData = [
  {
    src: Apoyo,
    alt: 'Imagen de Apoyo',
    title: 'Apoyo',
    backTitle: 'Apoyo Personalizado',
    backText:
      'En SwaplyAr, ofrecemos un equipo siempre dispuesto a resolver tus dudas, acompañándote paso a paso en cada transacción.',
  },
  {
    src: Transparencia,
    alt: 'Imagen de Transparencia',
    title: 'Transparencia',
    backTitle: 'Transparencia Total',
    backText:
      'La claridad es clave en SwaplyAr. No hay letras pequeñas; cada término del servicio es claro y directo para todos.',
  },
  {
    src: Simplicidad,
    alt: 'Imagen de Simplicidad',
    title: 'Simplicidad',
    backTitle: 'Simplicidad en Cada Paso',
    backText:
      'Nuestra plataforma está diseñada para ser intuitiva y fácil de usar, garantizando que cada usuario realice sus transacciones sin complicaciones.',
  },
  {
    src: Eficiencia,
    alt: 'Imagen de Eficiencia',
    title: 'Eficiencia',
    backTitle: 'Eficiencia en Cada Transacción',
    backText: 'Garantizamos intercambios rápidos y precisos para que accedas a tus fondos sin demoras.',
  },
];

const sectionsData = [
  {
    title: 'Nuestra Misión: Ofrecerte Soluciones Financieras',
    description:
      'Nuestra misión es facilitar transacciones financieras digitales e internacionales seguras y accesibles para personas y empresas en todo el mundo. SwaplyAr nació de la necesidad de facilitar el intercambio de saldo y asegurar que cada usuario reciba exactamente lo acordado, brindando acompañamiento a lo largo de todo el proceso.',
  },
  {
    title: 'Nuestra Visión: Transformar Tus Finanzas Digitales',
    description:
      'Queremos ser la plataforma líder en servicios financieros digitales, reconocida globalmente por nuestrainnovación, confianza y compromiso con cada cliente. Nuestro objetivo es expandir nuestra presencia internacional, creando una comunidad global que transforma juntos la manera de gestionar las finanzas.',
    secondaryDescription:
      'A través de tecnología de vanguardia y un enfoque centrado en el cliente, trabajamos para garantizar transacciones seguras, rápidas y transparentes. Nos adaptamos a un mundo en constante evolución, ayudando a transformar la manera en que gestionas tus finanzas digitales.',
  },
  {
    title: 'Nuestros Valores: Una Extensión de Tu Confianza',
    description:
      'Nos guiamos diariamente por nuestros valores fundamentales: Profesionalidad, Apoyo, Transparencia, Simplicidad y Eficiencia. Estos principios nos permiten trabajar unidos como un equipo global, con nuestros clientes en el centro de todas nuestras acciones. Además, nos impulsan a cuidar de nosotros mismos, de los demás y de las comunidades que nos rodean.',
  },
];

const AboutUs = () => {
  const { isDark } = useDarkTheme();

  return (
    <>
      <AnimatedBlurredCircles tope="top-[0px]" />
      <div className="container-spacing relative flex flex-col items-center justify-center">
        <div className="flex w-full flex-col items-center justify-center gap-5 text-lightText dark:text-darkText md:gap-8 lg:max-w-[1000px] lg:gap-10">
          <section className="flex flex-col gap-5 md:gap-8 lg:max-w-[1000px] lg:gap-10">
            <h1
              style={{ fontFamily: 'var(--font-open-sans)' }}
              className="text-center font-titleFont text-3xl font-normal md:text-[38px] text-atracita dark:text-marfil"
            >
              Nuestra Historia, Misión, Visión y Valores
            </h1>

            <section className="rs-wrapper-v4 flex flex-col gap-5 text-left font-textFont font-light md:w-full md:gap-8 lg:max-w-[1000px] lg:gap-10">
              <p className="md:text-base lg:text-xl text-atracita dark:text-marfil">
                En SwaplyAr, transformamos la forma en que las personas y empresas realizan transacciones
                internacionales, garantizando un intercambio seguro y confiable entre las principales billeteras
                virtuales y cuentas bancarias a nivel global. Nuestro enfoque en la seguridad, rapidez y transparencia
                nos permite ofrecer soluciones financieras innovadoras que se adaptan a tus necesidades.
              </p>
              <p className="md:text-base lg:text-xl text-atracita dark:text-marfil">
                Desde nuestros inicios, SwaplyAr nació con la visión de simplificar las transferencias internacionales
                para todos: empresas, personas y familias. Nos dedicamos a proporcionar servicios rápidos, seguros y
                accesibles, siempre enfocados en garantizar la mejor experiencia para cada cliente.
              </p>
            </section>
          </section>

          <div className="w-full lg:max-w-[1000px]">
            <CaedAboutUs cardsData={cardsData} />
          </div>

          <section className="flex flex-col gap-5 text-lightText dark:text-darkText md:gap-8 lg:gap-10 lg2:gap-10">
            {sectionsData.map((section, i) => (
              <article key={i}>
                <h2 className="font-textFont text-3xl md:text-4xl text-atracita dark:text-marfil">{section.title}</h2>
                <p className="font-textFont text-base font-light text-atracita dark:text-marfil">{section.description}</p>
                {section.secondaryDescription && (
                  <p className="font-textFont text-base font-light text-atracita dark:text-marfil">{section.secondaryDescription}</p>
                )}
              </article>
            ))}
          </section>

          <section className="flex w-full justify-center lg:max-w-[1000px]">
            <section className="grid w-full grid-cols-1 items-center justify-center gap-6 py-6 md:w-full md:grid-cols-2 md:py-0">
              <article className="col-right order-2 text-left font-textFont text-lg text-lightText dark:text-darkText md:order-2">
                <p className="text-atracita dark:text-marfil">
                  "Nos Dedicamos a transformar la manera en que las personas manejan su dinero, utilizando las
                  tecnologias mas avanzadas y sistemas de pago innovadores. Porque entendemos que detrás de cada
                  transacción hay sueños, metas y necesidades, trabajamos incansablemente para brindar soluciones que
                  ofrezcan tranquilidad, confianza y seguridad. Queremos que sientas que tu dinero está en las mejores
                  manos, acompañándote en cada paso hacia lo que más valoras."
                </p>
              </article>

              <figure className="col-left order-1 flex flex-col items-center md:order-1">
                <div className="relative h-[286px] w-[286px] overflow-hidden rounded-full border-4 border-azul-m-500/20 dark:border-marfil/20">
                  <Image src={swaplyArCEO} alt="Oa Johan Javier Suarez Merchan - CEO & Founder de SwaplyAr" fill className="object-cover" />
                </div>
                <figcaption className="text-team mt-4 text-center font-textFont text-lightText dark:text-darkText">
                  <h5 className="text-[28px] text-atracita dark:text-marfil">Oa Johan Javier Suarez Merchan</h5>
                  <h5 className="text-xl font-light text-atracita dark:text-marfil">Founder &amp; Chief Executive Officer (CEO)</h5>
                </figcaption>
              </figure>
            </section>
          </section>
        </div>
      </div>
      <section>
        <FlyerTrabajo
          imageSrc={FlyerGif}
          href="/es/como-usar-swaplyar"
          description="Hacemos que tus envíos sean más simples. Te explicamos cómo hacer una transferencia en 3 simples pasos"
          nameButton="Quiero aprender a transferir"
        />
      </section>
    </>
  );
};

export default AboutUs;
