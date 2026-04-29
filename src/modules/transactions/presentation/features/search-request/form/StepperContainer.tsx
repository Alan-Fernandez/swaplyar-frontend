'use client';
import { useMemo, useState, useCallback, useEffect } from 'react';
import { useStepperStore } from '@/src/modules/transactions/application/stores/stateStepperStore';
import dynamic from 'next/dynamic';
import ArrowDown from '@/src/modules/shared/presentation/components/icons/ArrowDown/ArrowDown';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import Arrow from '@/src/modules/shared/presentation/components/icons/Arrow/Arrow';
import clsx from 'clsx';
import Link from 'next/link';
import { useSystemStore } from '@/src/modules/transactions/application/stores/useSystemStore';
import Tick from '@/src/modules/shared/presentation/components/icons/Tick/Tick';
import useChronometerState from '@/src/modules/auth/application/store/chronometerStore';
import { useRewardsStore } from '@/src/modules/transactions/application/stores/useRewardsStore';
import useControlRouteRequestStore from '@/src/modules/transactions/application/stores/controlRouteRequestStore';
import { shallow } from 'zustand/shallow';
import type { Session } from 'next-auth';
import AuthButton from '@/src/modules/auth/presentation/components/ui/AuthButton';
import { useRouter } from 'next/navigation';
import InfoStep from '@/src/modules/shared/presentation/components/ui/InfoStep/InfoStep';
import PopUp from '@/src/modules/shared/presentation/components/ui/PopUp/PopUp';

const StepOne = dynamic(() => import('../../send-money/steps/StepOne'));
const StepTwo = dynamic(() => import('../../send-money/steps/StepTwo'));
const StepThree = dynamic(() => import('../../send-money/steps/StepThree'));
const StepIndicator = dynamic(() => import('./steps/StepIndicator'));
const Cronometro = dynamic(() => import('./Cronometro'), { ssr: false });

type StepperContainerProps = {
  session: Session | null;
};
const StepperContainer = ({ session }: StepperContainerProps) => {
  const { activeStep, completedSteps, setActiveStep, submitAllData, resetToDefault, formData } = useStepperStore(
    (s) => ({
      activeStep: s.activeStep,
      completedSteps: s.completedSteps,
      setActiveStep: s.setActiveStep,
      submitAllData: s.submitAllData,
      resetToDefault: s.resetToDefault,
      formData: s.formData,
    }),
    shallow,
  );
  const { discounts_ids, resetDiscounts } = useRewardsStore(
    (s) => ({ discounts_ids: s.discounts_ids, resetDiscounts: s.resetDiscounts }),
    shallow,
  );
  const [blockAll, setBlockAll] = useState(false);
  const { isStopped, setStop } = useChronometerState((s) => ({ isStopped: s.isStopped, setStop: s.setStop }), shallow);
  const [correctSend, setCorrectSend] = useState(false);
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const { selectedSendingSystem, selectedReceivingSystem } = useSystemStore(
    (s) => ({ selectedSendingSystem: s.selectedSendingSystem, selectedReceivingSystem: s.selectedReceivingSystem }),
    shallow,
  );
  const [loading, setLoading] = useState(false);
  const { isDark } = useDarkTheme();
  const { setPassFalse } = useControlRouteRequestStore((s) => ({ setPassFalse: s.setPassFalse }));

  const getSwal = useCallback(async () => (await import('sweetalert2')).default, []);

  const steps = useMemo(
    () => [
      { title: 'Mis Datos', render: () => <StepOne blockAll={blockAll} /> },
      { title: 'Información del Destinatario', render: () => <StepTwo blockAll={blockAll} /> },
      { title: 'Pago', render: () => <StepThree blockAll={blockAll} /> },
    ],
    [blockAll],
  );

  const handleStepClick = useCallback(
    (index: number) => {
      if (completedSteps[index] || index === activeStep) {
        setActiveStep(index);
      }
    },
    [completedSteps, activeStep, setActiveStep],
  );

  useEffect(() => {
    return () => {
      setPassFalse();
      try {
        document.cookie = 'requestPass=; Max-Age=0; Path=/; SameSite=Lax';
      } catch {}
    };
  }, [setPassFalse]);

  const handleCancelRequest = useCallback(async () => {
    PopUp({
      variant: 'warning-with-cancel',
      title: '¿Estás seguro de que deseas cancelar esta solicitud?',
      text: 'Si cancela esta solicitud, debera generar una nueva solicitud',
      isDark,
      actionButton: {
        text: 'Cancelar',
        style: 'cancel',
        onClick: () => {
          setBlockAll(true);
          setStop(true);
          resetToDefault();
          setActiveStep(0);
          setCorrectSend(false);
          console.log('Solicitud cancelada por el usuario.');

          router.push('/es/inicio/');
        },
      },
    });
  }, [isDark, router, setBlockAll, setStop, resetToDefault, setActiveStep, setCorrectSend]);

  const handleSubmit = useCallback(async () => {
    if (!selectedSendingSystem || !selectedReceivingSystem) {
      setErrorMessage('Selecciona sistemas de envío y recepción antes de continuar.');
      PopUp({
        variant: 'simple-warning',
        title: 'Selecciona sistemas de envío y recepción antes de continuar.',
        isDark,
      });
      return;
    }
    setErrorMessage(null);
    setLoading(true);
    try {
      const isSuccess = await submitAllData(
        selectedSendingSystem,
        selectedReceivingSystem,
        session?.accessToken,
        discounts_ids,
      );

      if (isSuccess) {
        PopUp({
          variant: 'success-compact',
          title: 'Solicitud enviada con Éxito',
          text: 'Felicitaciones su solicitud fue enviada con éxito, puedes realizar un seguimiento del mismo en la sección de <strong>Centro de Ayuda - Buscar Solicitud</strong> e introduzca los datos solicitados',
          isHtml: true,
          isVertical: true,
          isDark,
        });
        setBlockAll(true);
        setCorrectSend(true);
        setErrorMessage(null);
        window.scrollTo({ top: 0 });

        resetDiscounts();
        resetToDefault();
      }
    } catch (error: any) {
      const message =
        error instanceof Error && error.message
          ? error.message
          : 'Hubo un problema al enviar su solicitud. Por favor, inténtelo de nuevo más tarde.';
      setErrorMessage(message);
      PopUp({
        variant: 'simple-error',
        title: `Hubo un problema al enviar su solicitud. ${message}`,
        isDark: isDark,
      });
      console.error('Error en el proceso de envío:', error);
    } finally {
      setLoading(false);
    }
  }, [
    selectedSendingSystem,
    selectedReceivingSystem,
    submitAllData,
    session?.accessToken,
    discounts_ids,
    resetDiscounts,
    isDark,
    resetToDefault,
  ]);

  const onSendClick = useCallback(() => {
    setStop(true);
    if (!loading) void handleSubmit();
  }, [setStop, loading, handleSubmit]);

  return (
    <div
      className={clsx(
        'flex w-full max-w-[800px] flex-col gap-5',
        correctSend && 'mt-48 xs:mt-32',
        blockAll && 'mt-72 xs:mt-52',
      )}
    >
      {blockAll && (
        <div
          className={clsx(
            'absolute left-0 top-36 flex w-full justify-center',
            isDark
              ? correctSend
                ? 'bg-[#00a72e]'
                : isStopped
                  ? 'bg-[#bb8a04]'
                  : 'bg-[#a31c01]'
              : correctSend
                ? 'bg-[#00a73c]'
                : isStopped
                  ? 'bg-[#f0b232]'
                  : 'bg-[#d50102]',
          )}
        >
          <div className="flex w-full max-w-[1000px] flex-col gap-2 px-5 py-5 xs-phone:px-10">
            {correctSend ? (
              <>
                <h2 className="w-full text-center font-textFont text-3xl font-bold text-darkText sm-phone:text-end">
                  Solicitud enviada con exito
                </h2>
              </>
            ) : (
              <>
                {isStopped ? (
                  <h2
                    className={clsx(
                      'w-full text-center font-textFont text-3xl font-bold sm-phone:text-end',
                      isDark ? 'text-darkText' : 'text-[#252526]',
                    )}
                  >
                    Tiempo agotado
                  </h2>
                ) : (
                  <h2 className="w-full text-center font-textFont text-3xl font-bold text-darkText sm-phone:text-end">
                    Solicitud cancelada
                  </h2>
                )}
                {isStopped ? (
                  <>
                    <p
                      className={clsx(
                        'w-full text-center font-textFont sm-phone:hidden',
                        isDark ? 'text-darkText' : 'text-[#252526]',
                      )}
                    >
                      Tu tiempo se agoto pero puedes crear una nueva, y si tienes alguna pregunta o necesitas ayuda,
                      estamos aquí para ti.
                    </p>
                    <div className="w-full">
                      <p
                        className={clsx(
                          'hidden w-full text-end font-textFont sm-phone:block',
                          isDark ? 'text-darkText' : 'text-[#252526]',
                        )}
                      >
                        Tu tiempo se agoto pero puedes crear una nueva, y si tienes alguna pregunta
                      </p>
                      <p
                        className={clsx(
                          'hidden w-full text-end font-textFont sm-phone:block',
                          isDark ? 'text-darkText' : 'text-[#252526]',
                        )}
                      >
                        o necesitas ayuda, estamos aquí para ti.
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="w-full text-center font-textFont text-darkText sm-phone:hidden">
                      Puedes crear una nueva, y si tienes alguna pregunta o necesitas ayuda, estamos aquí para ti.
                    </p>
                    <div className="w-full">
                      <p className="hidden w-full text-end font-textFont text-darkText sm-phone:block">
                        Puedes crear una nueva, y si tienes alguna pregunta
                      </p>
                      <p className="hidden w-full text-end font-textFont text-darkText sm-phone:block">
                        o necesitas ayuda, estamos aquí para ti.
                      </p>
                    </div>
                  </>
                )}
              </>
            )}
            <div className="flex w-full flex-col-reverse items-center justify-between gap-2 xs:flex-row">
              <Link
                className={clsx(
                  'group flex items-center gap-1 text-center sm-phone:text-start',
                  isStopped ? (isDark ? 'text-darkText' : 'text-[#252526]') : 'text-darkText',
                )}
                href="/"
              >
                <div className="relative h-[15px] w-[15px] overflow-hidden">
                  <div className="absolute left-0 top-0 transition-all duration-200 group-hover:left-1">
                    <Arrow color={isStopped ? (isDark ? '#ebe7e0' : '#252526') : '#ebe7e0'} backRequest={true} />
                  </div>
                </div>
                Volver al home
              </Link>
              <Link
                className={clsx(
                  'text-center font-textFont underline sm-phone:text-start',
                  isStopped ? (isDark ? 'text-darkText' : 'text-[#252526]') : 'text-darkText',
                )}
                href="/es/centro-de-ayuda"
              >
                ¡No dudes en contactarnos!
              </Link>
            </div>
          </div>
        </div>
      )}
      <h1 className="w-full text-center font-titleFont text-[40px]/[120%] font-medium text-lightText dark:text-darkText">
        Formulario de Solicitud
      </h1>
      <div className="flex flex-col items-center justify-end px-2 sm-phone:flex-row sm-phone:gap-0">
        <Cronometro setBlockAll={setBlockAll} />
      </div>
      {steps.map((step, index) => {
        const isClickable = !blockAll && index < activeStep;
        return (
          <section
            key={index}
            onClick={() => isClickable && handleStepClick(index)}
            className={clsx(
              completedSteps[index] || index == activeStep ? 'flex-col' : 'flex-row',
              'relative flex min-h-20 w-full gap-2 rounded-2xl bg-custom-whiteD-500 p-3 dark:bg-calculatorLight sm:p-4 md:p-5',
              isClickable && 'cursor-pointer transition-colors duration-200 hover:bg-opacity-90',
            )}
          >
            <div
              className={`relative flex w-full justify-between ${
                !completedSteps[index] && index !== activeStep ? 'opacity-50' : ''
              }`}
            >
              <div className="flex w-full justify-start">
                <h2 className="flex w-full max-w-[260px] flex-col items-start justify-end font-textFont text-2xl sm:text-left sm:text-3xl">
                  {activeStep === 1 && !completedSteps[1]
                    ? step.title.split('del').map((part, index) => (
                        <span key={index} className={index === 1 ? 'block' : ''}>
                          {index === 1 ? 'del' + part : part}
                        </span>
                      ))
                    : step.title}
                </h2>
              </div>
              <div className="flex flex-col justify-between gap-1">
                {index >= 1 && (
                  <div className={`flex justify-end ${completedSteps[index] ? 'hidden' : ''}`}>
                    {index >= 1 && index <= 2 && <InfoStep step={index + 1} />}
                  </div>
                )}
                {activeStep === index && !completedSteps[index] && (
                  <StepIndicator
                    currentStep={activeStep}
                    completedSteps={completedSteps}
                    className="h-5 w-5 sm:h-[30px] sm:w-[30px]"
                  />
                )}
              </div>
              {(index < activeStep || completedSteps[index]) && (
                <div className="flex flex-col justify-start gap-1">
                  {index === activeStep && (
                    <div className="flex justify-end">{index >= 1 && index <= 2 && <InfoStep step={index + 1} />}</div>
                  )}
                  <div className="z-50 mb-2 flex flex-col items-end gap-2">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full border-lightText bg-lightText dark:border-darkText dark:bg-darkText sm:h-[30px] sm:w-[30px]">
                      <Tick color={isDark ? '#414244' : '#FCFBFA'} className="h-3 w-3 sm:h-5 sm:w-5" />
                    </div>
                    {index != activeStep && (
                      <button
                        disabled={blockAll}
                        onClick={() => handleStepClick(index)}
                        type="button"
                        className="group flex items-center justify-center gap-1 font-textFont text-base text-lightText underline dark:text-darkText"
                      >
                        Tratar
                        <div
                          className={clsx(
                            'flex h-5 w-5 items-center justify-center rounded-full border-lightText transition-all duration-300 sm:h-[30px] sm:w-[30px]',
                            isDark
                              ? 'group-bg-[#414244]'
                              : 'group-bg-custom-whiteD-900 group-hover:bg-buttonsLigth group-focus:shadow-[0_4px_4px_rgba(1,42,142,0.3)]',
                          )}
                        >
                          <ArrowDown
                            className={clsx(
                              'h-4 w-4 transition-colors duration-300 sm:h-6 sm:w-6',
                              isDark ? 'group-text-[#414244]' : 'group-text-[#012a8e] group-hover:text-[#FCFBFA]',
                            )}
                          />
                        </div>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
            {activeStep === index && <div>{step.render()}</div>}
          </section>
        );
      })}
      <div className="flex flex-col items-center gap-8 px-3 sm:gap-4 sm:px-5 sm-phone:flex-row sm-phone:justify-between sm-phone:gap-0">
        <button
          className="font-textFont text-sm transition-all hover:text-buttonsLigth dark:hover:text-darkText dark:hover:underline max-sm:order-2 sm:text-base"
          onClick={handleCancelRequest}
          disabled={blockAll}
        >
          Cancelar esta Solicitud
        </button>
        <AuthButton
          label="Enviar"
          onClick={onSendClick}
          isDark={isDark}
          loading={loading}
          disabled={!completedSteps[2] || blockAll || loading || formData.stepThree?.proof_of_payment?.length === 0}
          className="w-full sm:max-w-[300px]"
        />
      </div>
      {errorMessage && (
        <p className="px-3 text-center font-textFont text-sm text-[#b42318] dark:text-[#fda29b]" role="alert">
          {errorMessage}
        </p>
      )}
    </div>
  );
};

export default StepperContainer;
