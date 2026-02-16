'use client';

import { useForm, SubmitHandler } from 'react-hook-form';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import useEmailVerificationStore from '@/src/modules/auth/application/store/emailVerificationStore';

import { requestLoginCode } from '@/src/modules/auth/infrastructure/actions/login.action';

import CustomInput from '@/src/modules/shared/presentation/components/ui/Input/CustomInput';
import { Button, LoaderSvg } from '@/src/modules/shared/presentation/components/ui/Button';
import Link from 'next/link';
import AuthTitle from '../ui/AuthTitle';
import AuthSeparator from '../ui/AuthSeparator';

type FormInputs = {
  email: string;
};

export const LoginForm = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormInputs>({
    mode: 'onChange' // Valida mientras escribes
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const { setEmail } = useEmailVerificationStore();
  const { isDark } = useDarkTheme();
  const router = useRouter();

  const submitEmail: SubmitHandler<FormInputs> = async ({ email }) => {
    setLoading(true);
    setErrorMessage(''); // Limpiamos errores viejos

    try {
      // 1. Llamamos al Action (El fetch ya no está aquí)
      const result = await requestLoginCode(email);

      if (result.ok) {
        // 2. Éxito: Guardamos en el store
        setEmail(email);

        // 3. Redirección INMEDIATA (Sin setTimeout)
        router.push('/es/iniciar-sesion/verificacion-email');
      } else {
        // 4. Error Lógico: El backend dijo que no (ej: Usuario no encontrado)
        setErrorMessage(result.message);
        setLoading(false); // Paramos el loading para que pueda intentar de nuevo
      }
    } catch (error) {
      console.error('Error crítico:', error);
      setErrorMessage('Hubo un error inesperado. Inténtalo más tarde.');
      setLoading(false);
    }
  };

  return (
    <div className="my-[60px] flex flex-col items-center justify-center px-4 md:mb-[80px] md:mt-[120px] lg:mb-[250px] lg:mt-[150px]">
      <form
        onSubmit={handleSubmit(submitEmail)}
        className="liquid-glass flex w-full max-w-96 flex-col gap-4 px-5 py-10 md:max-w-[430px] lg:max-w-[484px]"
        aria-labelledby="login-title"
      >
        <AuthTitle id="login-title">Iniciar Sesión</AuthTitle>

        {errorMessage && (
          <p className="mb-4 text-center text-sm font-medium text-errorColor animate-pulse">
            {errorMessage}
          </p>
        )}

        <CustomInput
          label="Correo Electrónico"
          type="email"
          name="email"
          autoComplete="email"
          register={register}
          validation={{
            required: 'El correo electrónico es obligatorio',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'El formato del correo electrónico es inválido',
            },
          }}
          error={errors.email?.message}
          placeholder="Correo electrónico"
          disabled={loading}
        />

        <div className="flex flex-col gap-4 w-full">
          <Button
            variant="action"
            type="submit"
            size="responsive"
            className="w-full rounded-full"
            loading={loading}
            disabled={!watch('email') || !!errors.email || loading}
          >
            Ingresar
          </Button>

          <AuthSeparator />

          <Button
            variant="glass"
            asChild
            size="lg"
            className="w-full rounded-full text-lg h-[45px] md:h-[48px]"
          >
            <Link href="/es/registro">
              Registrate aquí
            </Link>
          </Button>
        </div>


      </form>
    </div>
  );
};