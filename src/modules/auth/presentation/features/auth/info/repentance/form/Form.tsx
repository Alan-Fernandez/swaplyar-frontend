import React, { useState } from 'react';
import { useSession } from 'next-auth/react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { FormData } from '@/src/modules/marketing/domain/types/repentance';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import AlertProcess from '@/src/modules/marketing/presentation/features/legal/repentance/Alerts/AlertProcess';
import { Button } from '@/src/modules/shared/presentation/components/ui/Button';
import ButtonBack from '@/src/modules/shared/presentation/components/ui/ButtonBack';
import BottomBorderInput from '@/src/modules/shared/presentation/components/ui/Input/BottomBorderInput';

const FormAuth = () => {
  const { isDark } = useDarkTheme();
  const { data: session } = useSession();

  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    watch,
  } = useForm<FormData>({
    mode: 'onChange',
  });
  const transaction_id = watch('transaction_id');

  const handleFormSubmission: SubmitHandler<FormData> = async (data) => {
    if (!session?.user?.fullName || !session?.user?.email) {
      console.error('Error: No hay datos del usuario disponibles.');
      return;
    }

    const nameParts = session.user.fullName.trim().split(/\s+/);
    const last_name = nameParts.length > 1 ? nameParts[1] : '';

    const dataToSend = {
      ...data,
      last_name,
      email: session?.user?.email,
    };

    setIsLoading(true);

    try {
      await AlertProcess({
        isDark,
        transaction_id,
        dataToSend,
        setIsLoading,
      });
    } catch (error) {
      console.error('Error in handleFormSubmission:', error);
      setIsLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmission)}
      className="flex h-full w-full max-w-[490px] flex-col gap-4 md:mt-3"
    >
      <BottomBorderInput
        label="Número de Solicitud"
        name="transaction_id"
        register={register}
        validation={{
          required: 'El N° Solicitud es Obligatorio',
          pattern: {
            value: /^[A-Za-z0-9]{10,20}$/,
            message: 'Debe tener entre 10 y 20 caracteres alfanumericos',
          },
        }}
        error={errors.transaction_id?.message}
      />
      <div className="mb-0 mt-6 flex w-full flex-col items-center justify-center gap-1 text-center lg:justify-end">
        <div className="flex w-full flex-row items-center justify-between md:mt-4">
          <ButtonBack route="/es/auth/centro-de-ayuda" isDark={isDark} className="!mx-0" />
          <Button
            type="submit"
            variant="action"
            size="responsive"
            loading={isLoading}
            disabled={!isValid || isLoading}
            className="w-full rounded-full md:w-[320px] lg:max-w-[320px]"
          >
            Solicitar Reembolso
          </Button>
        </div>
      </div>
    </form>
  );
};
export default FormAuth;
