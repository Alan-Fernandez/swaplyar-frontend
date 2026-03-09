'use client';
import {
  fetchTransactionById,
  TransactionRequestData,
} from '@/src/modules/transactions/infrastructure/actions/editRequest.action';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import VerifycodeEditRequest from '../edit-request/VerifyCodeEditRequest';
import ButtonBack from '@/src/modules/shared/presentation/components/ui/ButtonBack';
import { Button } from '@/src/modules/shared/presentation/components/ui/Button';
import BottomBorderInput from '@/src/modules/shared/presentation/components/ui/Input/BottomBorderInput';
import PopUp from '@/src/modules/shared/presentation/components/ui/PopUp/PopUp';

interface FormValues {
  transaccionId: string;
  userEmail: string;
}

interface SearchRequestProps {
  backRoute?: string;
}

const SearchRequest: React.FC<SearchRequestProps> = ({ backRoute = '/es/centro-de-ayuda' }) => {
  const [isToggled, setIsToggled] = useState(false);
  const [transaccionId, setTransaccionId] = useState<string>('');
  const { isDark } = useDarkTheme();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<FormValues>();

  const handleSeachRequestSubmit = async (data: TransactionRequestData) => {
    setIsLoading(true);

    try {
      const requestData: TransactionRequestData = {
        transaccionId: data.transaccionId,
        userEmail: data.userEmail,
      };

      await fetchTransactionById(requestData);

      setIsToggled(true);
      setTransaccionId(data.transaccionId);
    } catch (error) {
      console.error('Error fetching transaction:', error);
      PopUp({
        variant: 'simple-error',
        isDark,
        title: 'Hubo un error al buscar la solicitud. Intente nuevamente.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {!isToggled ? (
        <form
          className="relative z-20 mt-3 flex h-full w-full flex-col gap-4"
          onSubmit={handleSubmit(handleSeachRequestSubmit)}
        >
          <BottomBorderInput
            label="Número de Solicitud"
            name="transaccionId"
            register={register}
            disabled={isToggled}
            validation={{
              required: 'El número de solicitud es obligatorio',
              pattern: {
                value: /^[A-Za-z0-9-]{10,50}$/,
                message: 'El número de solicitud debe ser válido (entre 10 y 50 caracteres)',
              },
            }}
            error={errors.transaccionId?.message}
          />

          <div className="mb-10 mt-4 flex w-full flex-col items-center justify-center gap-1 text-center lg:mb-0 lg:justify-end">
            <div className="flex w-full flex-row items-center justify-between gap-4 md:mt-4">
              <ButtonBack route={backRoute} isDark={isDark} className="!mx-0" />
              <Button
                type="submit"
                variant="action"
                size="responsive"
                loading={isLoading}
                disabled={!watch('transaccionId') || isLoading}
                className="w-full rounded-full md:w-[320px] lg:max-w-[320px]"
                aria-label="Modificar solicitud de cambio inicia el proceso de edición"
              >
                Modificar solicitud
              </Button>
            </div>
          </div>
        </form>
      ) : (
        <VerifycodeEditRequest
          transaccionId={transaccionId}
          toggle={() => {
            setIsToggled(false);
            reset({ transaccionId: '' });
          }}
          isDark={isDark}
        />
      )}
    </>
  );
};

export default SearchRequest;
