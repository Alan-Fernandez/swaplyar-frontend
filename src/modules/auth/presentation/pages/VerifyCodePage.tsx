'use client';
import { useForm, SubmitHandler } from 'react-hook-form';
import { useState, useEffect, useRef } from 'react';
import { login } from '@/src/modules/auth/infrastructure/actions/login';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import clsx from 'clsx';
import useEmailVerificationStore from '@/src/modules/auth/application/store/emailVerificationStore';
import { useRouter } from 'next/navigation';
import useCodeVerificationStore from '@/src/modules/auth/application/store/codeVerificationStore';
import useStore from '@/src/modules/auth/application/store/authViewStore';
import userInfoStore from '@/src/modules/user/application/stores/userInfoStore';
import { registerUser } from '@/src/modules/auth/infrastructure/actions/register';
import ButtonBack from '@/src/modules/shared/presentation/components/ui/ButtonBack';
import { VerificationCodeInput } from '@/src/modules/shared/presentation/components/ui/VerificationCodeInput/VerificationCodeInput';
import AuthTitle from '../components/ui/AuthTitle';
import { Button, LoaderSvg } from '@/src/modules/shared/presentation/components/ui/Button';
import AnimatedBlurredCircles from '@/src/modules/shared/presentation/components/ui/animations/AnimatedBlurredCircles';

type FormInputs = {
  verificationCode: string[];
};

const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export const VerifyCodePage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    clearErrors,
    watch,
    setValue,
  } = useForm<FormInputs>({
    defaultValues: {
      verificationCode: Array(6).fill(''),
    },
  });

  const [loading, setLoading] = useState(false);
  const [reLoading, setReLoading] = useState(false);
  const [showSuccessFeedback, setShowSuccessFeedback] = useState(false);
  const isSubmittingRef = useRef(false);
  const { email } = useEmailVerificationStore();
  const { isDark } = useDarkTheme();
  const router = useRouter();
  const { view } = useStore();
  const { user, userVerification } = userInfoStore();

  const { attempts, lockUntil, decrementAttempts, setLockUntil, resetAttempts } = useCodeVerificationStore();

  const isLocked = !!(lockUntil && lockUntil > Date.now());
  const [timer, setTimer] = useState(0);
  //condicional para disparar el temporizador
  const [startTimer, setStartTimer] = useState(true);
  const [lockTimer, setLockTimer] = useState(0);

  useEffect(() => {
    if (isLocked && lockUntil) {
      const remainingSeconds = Math.ceil((lockUntil - Date.now()) / 1000);
      setLockTimer(remainingSeconds > 0 ? remainingSeconds : 0);

      const interval = setInterval(() => {
        const seconds = Math.ceil((lockUntil - Date.now()) / 1000);
        if (seconds <= 0) {
          setLockUntil(null);
          resetAttempts();
          clearInterval(interval);
          setLockTimer(0);
        } else {
          setLockTimer(seconds);
        }
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [isLocked, lockUntil, setLockUntil, resetAttempts]);

  useEffect(() => {
    const storedEmail = localStorage.getItem('verificationEmail');
    if (!email && storedEmail) {
      useEmailVerificationStore.getState().setEmail(storedEmail);
    } else if (!email && !storedEmail) {
      router.push('/es/iniciar-sesion');
    }

    if (isLocked) {
      const timer = setTimeout(() => {
        setLockUntil(null);
        resetAttempts();
      }, lockUntil - Date.now());
      return () => clearTimeout(timer);
    }
  }, [email, router, isLocked, lockUntil, setLockUntil, resetAttempts]);

  useEffect(() => {
    if (startTimer && timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [timer, startTimer]);

  const verifyCode: SubmitHandler<FormInputs> = async ({ verificationCode }) => {
    if (loading || isSubmittingRef.current) return;

    setLoading(true);
    isSubmittingRef.current = true;

    if (!startTimer) {
      setTimer(60);
      setStartTimer(true);
    }
    const code = verificationCode.join('');

    if (code.length !== 6 || !/^\d+$/.test(code)) {
      setError('verificationCode', {
        type: 'manual',
        message: 'El código debe ser un número de 6 dígitos.',
      });
      setLoading(false);
      isSubmittingRef.current = false;
      return;
    }

    const emailToUse = userVerification?.email || email || localStorage.getItem('verificationEmail');

    if (!emailToUse) {
      setError('verificationCode', {
        type: 'manual',
        message: 'Falta el correo electrónico. No se puede verificar el código.',
      });
      setLoading(false);
      isSubmittingRef.current = false;
      return;
    }

    try {
      let result: { ok: boolean; message?: any } = { ok: false };

      if (view === 'login') {
        result = await login(emailToUse, code);
      } else if (view === 'register') {
        result = await registerUser(emailToUse, code);
      }

      console.log('Verification result en verify-code-page:', result);

      if (!result.ok) {
        const errorMessage =
          typeof result.message === 'string' ? result.message : 'El código ingresado es incorrecto o ha expirado.';
        const cleanMessage = errorMessage.replace(/Read more at.*$/, '').trim();
        setError('verificationCode', {
          type: 'manual',
          message: cleanMessage,
        });
        clearVerificationInputs();

        setLoading(false);
        isSubmittingRef.current = false;
      } else {
        localStorage.removeItem('verificationEmail');
        window.location.href = '/es/auth/solicitud';
      }
    } catch (error) {
      console.error('Error durante la verificación del código:', error);
      setLoading(false);
      isSubmittingRef.current = false;
    }
  };

  const resendCode = async () => {
    if (!isLocked && attempts > 0 && timer === 0) {
      setReLoading(true);
      let URL_VERIFICATION = '';
      let bodyData;
      if (email) {
        URL_VERIFICATION = 'login/email/send';
        bodyData = {
          email: email,
        };
      }
      try {
        await fetch(`${BASE_URL}/${URL_VERIFICATION}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(bodyData),
        });
        decrementAttempts();
        setTimer(60);
        setShowSuccessFeedback(true);
        setTimeout(() => setShowSuccessFeedback(false), 3000);
        if (attempts <= 1) {
          setLockUntil(Date.now() + 5 * 60 * 1000);
        }
      } catch (error) {
        console.error('Error al reenviar el código:', error);
      } finally {
        setReLoading(false);
      }
    }
  };

  const clearVerificationInputs = () => {
    for (let i = 0; i < 6; i++) {
      setValue(`verificationCode.${i}`, '');
    }
  };

  const verificationCodeValues = watch('verificationCode');
  const isCodeComplete = verificationCodeValues?.join('').length === 6;

  return (
    <div className="my-[60px] flex h-full flex-col items-center justify-start md:mb-[80px] md:mt-[120px] lg:mb-[250px] lg:mt-[150px]">
      <AnimatedBlurredCircles tope="top-[100px]" />
      <form
        onSubmit={handleSubmit(verifyCode)}
        className="liquid-glass flex w-full max-w-[356px] flex-col gap-4 px-5 py-10 font-textFont md:max-w-[430px] lg:max-w-[484px]"
      >
        <AuthTitle>Verificá tu correo</AuthTitle>

        <label
          htmlFor="verificationCode"
          className={'my-2 flex flex-col text-center text-lightText dark:text-darkText'}
        >
          Se envió un código de verificación a<span className="font-bold">{email}</span>
        </label>

        <div className="relative">
          {errors.verificationCode ? (
            <span className="mb-4 flex w-full items-center justify-center text-sm text-red-500">
              • {errors.verificationCode.message}
            </span>
          ) : (
            <span className="mb-4 flex w-full items-center justify-center text-sm">
              Ingrese el código de verificación
            </span>
          )}

          <VerificationCodeInput
            register={register}
            watch={watch}
            setValue={setValue}
            onComplete={() => {
              handleSubmit(verifyCode)();
            }}
            isDisabled={isLocked || loading}
            isLoading={loading}
            error={isLocked || !!errors.verificationCode}
            isDark={isDark}
            clearErrors={() => clearErrors('verificationCode')}
            className="h-[46px] gap-[6px] md:h-[56px] md:gap-[10px] lg:h-[58px] lg:gap-4"
          />
        </div>

        <div className="mt-6 flex items-center justify-between px-1">
          {isLocked ? (
            <div className="flex w-full items-center justify-center gap-2 rounded-lg bg-red-50 py-2 text-red-500 animate-in fade-in slide-in-from-top-2 duration-500 dark:bg-red-500/10">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m0 0v3m0-3h3m-3 0H9m12-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <p className="text-sm font-medium">
                Bloqueado temporalmente: {Math.floor(lockTimer / 60)}:{(lockTimer % 60).toString().padStart(2, '0')}
              </p>
            </div>
          ) : (
            <>
              {/* Lado izquierdo: Intentos */}
              <div className="h-6">
                {attempts > 0 && attempts !== 3 && !reLoading && (
                  <p className="animate-in fade-in text-xs italic text-lightText/60 duration-500 dark:text-darkText/50">
                    {attempts === 1 ? 'Último intento disponible' : `Te quedan ${attempts} intentos`}
                  </p>
                )}
              </div>

              {/* Lado derecho: Acción de reenvío / Feedback */}
              <div className="h-6">
                {showSuccessFeedback ? (
                  <p className="animate-in fade-in zoom-in flex items-center gap-1 text-sm font-medium text-green-500 duration-300">
                    <span>¡Código enviado!</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </p>
                ) : (
                  <p
                    onClick={timer === 0 && !reLoading && !isLocked ? resendCode : undefined}
                    className={clsx('tabular-nums animate-in fade-in text-sm transition-all duration-300', {
                      'cursor-pointer text-buttonsLigth underline hover:text-[#012A8E] dark:text-darkText':
                        timer === 0 && !reLoading && !isLocked,
                      'cursor-not-allowed text-gray-400 dark:text-gray-500': timer > 0 || reLoading || isLocked,
                    })}
                  >
                    {reLoading ? (
                      <span className="italic">Enviando...</span>
                    ) : timer > 0 ? (
                      <span>
                        Reenviar en <span className="font-bold underline">{timer}s</span>
                      </span>
                    ) : (
                      'Reenviar código'
                    )}
                  </p>
                )}
              </div>
            </>
          )}
        </div>

        <div className="my-3 flex w-full items-center justify-between">
          <div className="flex justify-start">
            <ButtonBack route="/es/iniciar-sesion" isDark={isDark} />
          </div>
          <div className="flex justify-end">
            <Button
              variant="action"
              size="responsive"
              disabled={!isCodeComplete || loading}
              loading={loading}
              className="w-[220px] rounded-full xs:w-[250px]"
            >
              Confirmar
            </Button>
          </div>
        </div>

      </form>
    </div>
  );
};
