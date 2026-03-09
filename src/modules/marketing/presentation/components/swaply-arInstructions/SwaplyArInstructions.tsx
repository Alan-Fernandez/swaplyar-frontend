'use client';
import clsx from 'clsx';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import Image from 'next/image';
import { howToUseData, IHowToUse, IHowToUseListItem } from '@/src/modules/marketing/infrastructure/data/howToUseData';
import AnimatedBlurredCircles from '../../../../shared/presentation/components/ui/animations/AnimatedBlurredCircles';
import FlyerTrabajo from '@/src/modules/marketing/presentation/features/recommendations/FlyerTrabajo/FlyerTrabajo';
import QuestionHowToUse from '../../../../shared/presentation/components/ui/QuestionHowToUse/QuestionHowToUse';
import { FlyerGif, howToUseDark, howToUse } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
import { Button } from '@/src/modules/shared/presentation/components/ui/Button';
import Link from 'next/link';

export default function SwaplyArInstructions() {
  const { isDark } = useDarkTheme();

  return (
    <>
      <AnimatedBlurredCircles tope="0px z-[-1]" />
      <div className="mx-auto flex w-[clamp(320px,92vw,1026px)] flex-col items-center gap-20 px-4 py-10 transition-all duration-300 md:mt-[60px] md:px-8 lg2:px-4">
        <section className="flex w-full max-w-[1026px] flex-col md:flex-row md:items-start md:justify-center md:gap-6 lg:gap-10">
          <div className="flex flex-col gap-4">
            <h1
              style={{ fontFamily: 'var(--font-open-sans)' }}
              className="w-full font-titleFont text-3xl font-normal transition-all duration-300 md:max-w-[400px] md:text-[38px] lg:max-w-[506px]"
            >
              La Forma más rápida y segura de usar SwaplyAr
            </h1>
            <p className="w-full font-textFont font-light transition-all duration-300 md:max-w-[400px] lg:max-w-[506px]">
              <strong className="font-semibold">SwaplyAr</strong> es la mejor opción para tus intercambios por su{' '}
              <strong className="font-semibold">rapidez, seguridad y simplicidad.</strong> Procesamos las transacciones{' '}
              <strong className="font-semibold">en menos de 5 minutos,</strong> garantizando la{' '}
              <strong className="font-semibold">protección de tus datos y fondos</strong> con sistemas de verificación
              seguros. Ofrecemos un{' '}
              <strong className="font-semibold">
                proceso transparente, múltiples métodos de pago y soporte en tiempo real
              </strong>{' '}
              para resolver cualquier duda, brindándote <strong className="font-semibold">confianza y comodidad</strong>{' '}
              en cada operación.
            </p>
            <Button asChild variant="action" size="responsive" className="mx-auto mt-2 w-[280px] md:w-[320px] lg:w-[380px]">
              <Link href="/es/registro">¡Empieza ahora!</Link>
            </Button>
          </div>
          <div className="mt-8 flex justify-center md:mt-0 md:justify-start">
            <Image
              className="w-[280px] drop-shadow-light transition-all duration-300 dark:drop-shadow-darkmode md:w-[320px] md:flex-shrink-0 lg:w-[380px]"
              src={isDark ? howToUseDark : howToUse}
              alt="Interfaz de usuario de SwaplyAr mostrando calculadora de cambio y opciones de envío"
              width={500}
              height={500}
              priority
            />
          </div>
        </section>
        <section className="flex w-[clamp(300px,88vw,1015px)] flex-col gap-4 rounded-2xl border border-buttonsLigth p-[10px] transition-all duration-300 dark:border-darkText">
          <h2 className="text-left font-titleFont text-[28px] font-semibold md:text-center md:text-4xl">
            Conocé los pasos a seguir para una solicitud exitosa
          </h2>
          <div className="flex flex-col gap-4 font-textFont font-light">
            <div>
              <p>
                <strong className="font-semibold">
                  <span className="text-xl">Paso 1:</span> Selecciona la billetera
                </strong>{' '}
                e ingresa el monto que deseas cambiar.
              </p>
              <p>
                <strong className="font-semibold">
                  <span className="text-xl">Paso 2:</span> Indica dónde quieres recibir el dinero
                </strong>{' '}
                y presiona "Procesar pago".
              </p>
              <p>
                <strong className="font-semibold">
                  <span className="text-xl">Paso 3:</span> Completa el formulario
                </strong>{' '}
                con los datos solicitados y adjunta el comprobante de transferencia.
              </p>
            </div>
            <div>
              <p className="text-lg font-normal">
                En pocos minutos, recibirás el dinero en la billetera o cuenta bancaria indicada.
              </p>
            </div>
          </div>
        </section>
        <section className="flex w-[clamp(300px,88vw,788px)] flex-col gap-10 transition-all duration-300">
          {howToUseData.map((item: IHowToUse, i: number) => {
            const pair = i % 2 === 0;

            return (
              <div
                key={i}
                className={clsx('flex flex-col items-center gap-10', pair ? 'md:flex-row' : 'md:flex-row-reverse')}
              >
                <Image
                  className={`w-[280px] md:w-[320px] ${i === 0 ? 'lg:w-[380px]' : i === 1 ? 'lg:w-[428px]' : 'lg:w-[346px]'} h-auto drop-shadow-light dark:drop-shadow-darkmode`}
                  src={isDark ? item.srcDark : item.src}
                  alt={item.title}
                  width={500}
                  height={500}
                  priority
                />
                <div className="flex flex-1 flex-col gap-4">
                  <h3 className="text-center font-titleFont text-[28px] font-medium md:text-left lg:w-[388px]">{item.title}</h3>
                  <div className="font-textFont font-light lg:w-[388px]">
                    <p>
                      {item.text.includes('"Procesar Pago".') ? (
                        <>
                          {item.text.split('"Procesar Pago".')[0]}{' '}
                          <span className="font-semibold">"Procesar Pago".</span>
                        </>
                      ) : item.text.includes('5 minutos,') ? (
                        <>
                          {item.text.split('5 minutos,')[0]} <span className="font-semibold">5 minutos,</span>{' '}
                          {item.text.split('5 minutos,')[1]}
                        </>
                      ) : null}
                    </p>
                    {item.list && (
                      <div className="font-textFont font-light">
                        <p>{item.text}</p>
                        <ul>
                          {item.listItem?.map((item: IHowToUseListItem, i: number) => (
                            <li key={i} className="ml-7 list-disc">
                              {item.item.includes('Datos personales:') ? (
                                <>
                                  <span className="font-semibold">Datos personales:</span>
                                  {item.item.split('Datos personales:')[1]}
                                </>
                              ) : item.item.includes('Datos de destino:') ? (
                                <>
                                  <span className="font-semibold">Datos de destino:</span>
                                  {item.item.split('Datos de destino:')[1]}
                                </>
                              ) : item.item.includes('Pago:') ? (
                                <>
                                  <span className="font-semibold">Pago:</span>
                                  {item.item.split('Pago:')[1]}
                                </>
                              ) : null}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </section>
      </div>
      <QuestionHowToUse />
      <div className="w-full">
        <FlyerTrabajo
          href="/es/programa-de-fidelizacion"
          description="¿Sabias que en SwaplyAr podes sumar descuentos con cada transacción?"
          nameButton="Unite a Plus Rewards"
          imageSrc={FlyerGif}
        />
      </div>
    </>
  );
}
