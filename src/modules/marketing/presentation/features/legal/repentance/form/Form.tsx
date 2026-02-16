import React, { useCallback, useState } from 'react';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import clsx from 'clsx';
import { FormData } from '@/src/modules/marketing/domain/types/repentance';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import SelectCountry from '@/src/modules/transactions/presentation/features/search-request/form/inputs/SelectCountry';
import { defaultCountryOptions } from '@/src/modules/shared/infrastructure/constants/defaultCountryOptions';
import AlertProcess from '../Alerts/AlertProcess';
import { validatePhoneNumber } from '@/src/modules/shared/infrastructure/utils/validatePhoneNumber';
import BottomBorderInput from '@/src/modules/shared/presentation/components/ui/Input/BottomBorderInput';
import TextAreaContact from '@/src/modules/marketing/presentation/features/support/contact-form/TextAreaContact';
import ButtonBack from '@/src/modules/shared/presentation/components/ui/ButtonBack';
import { Button } from '@/src/modules/shared/presentation/components/ui/Button';

const Form = () => {
  const [isFocused, setIsFocused] = useState(false);
  const [isTooltipVisible, setIsTooltipVisible] = useState(true);
  const toggleTooltip = useCallback(() => {
    setIsTooltipVisible((prev) => !prev);
  }, []);
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    control,
    watch,
    trigger,
  } = useForm<FormData>({
    mode: 'onChange',
  });

  const transaction_id = watch('transaction_id');

  const { isDark } = useDarkTheme();
  const [isLoading, setIsLoading] = useState(false);

  const handleFormSubmission: SubmitHandler<FormData> = async (data) => {
    const dataToSend = {
      ...data,
      phone_number: `${data.calling_code?.callingCode}${data.phone_number}`,
      status: 'pending',
    };

    setIsLoading(true);

    AlertProcess({ isDark, toggleTooltip, setIsTooltipVisible, transaction_id, dataToSend, setIsLoading });

    setIsLoading(false);
  };
  return (
    <form
      id="repentance-form"
      onSubmit={handleSubmit(handleFormSubmission)}
      className="mt-3 flex h-full w-full flex-col gap-4"
    >
      <BottomBorderInput
        label="Número de Solicitud"
        name="transaction_id"
        aria-label="Ingresa tu número de solicitud"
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
      <BottomBorderInput
        label="Apellido"
        name="last_name"
        aria-label="Ingresa tu apellido"
        register={register}
        validation={{
          required: 'El Apellido es obligatorio',
          minLength: {
            value: 2,
            message: 'Debe ingresar mínimo 2 caracteres',
          },
          maxLength: {
            value: 50,
            message: 'Debe ingresar como máximo 50 caracteres',
          },
        }}
        error={errors.last_name?.message}
      />
      <BottomBorderInput
        label="Correo Electrónico"
        type="email"
        name="email"
        aria-label="Ingresa tu dirección de correo electrónico"
        register={register}
        validation={{
          required: 'El Email es obligatorio',
          pattern: {
            value: /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/,
            message: 'Ingresa un formato válido de email',
          },
        }}
        error={errors.email?.message}
      />
      <BottomBorderInput
        label="Número de Teléfono"
        type="tel"
        name="phone_number"
        aria-label="Ingresa tu número de teléfono móvil"
        register={register}
        validation={{
          required: 'El número de teléfono es obligatorio',
          validate: (value: string) => {
            const country = watch('calling_code');
            const result = validatePhoneNumber(value, country);
            return result === true ? true : result;
          },
        }}
        error={errors.phone_number?.message}
      >
        <Controller
          name="calling_code"
          control={control}
          defaultValue={defaultCountryOptions.find((option) => option.callingCode === '+54')}
          rules={{
            required: 'Este campo es obligatorio',
          }}
          render={({ field, fieldState }) => (
            <SelectCountry
              selectedCodeCountry={field.value}
              setSelectedCodeCountry={(option) => {
                field.onChange(option);
                trigger('phone_number');
              }}
              errors={fieldState.error ? { [field.name]: fieldState.error } : {}}
              textColor={['custom-blue-800', 'custom-blue-300']}
              classNames="pl-0 w-[104px] text-custom-blue-800 dark:text-custom-blue-300 dark:[&>span]:text-custom-blue-300"
            />
          )}
        />
      </BottomBorderInput>
      <div>
        <TextAreaContact
          label="Mensaje (opcional)"
          name="note"
          register={register}
          error={errors.note?.message}
          rows={4}
          className="bg-transparent"
        />
      </div>
      <div className="flex w-full flex-row items-center justify-between gap-4 md:mt-4">
        <ButtonBack route="/es/centro-de-ayuda" isDark={isDark} className="!mx-0" />

        <Button
          type="submit"
          variant="action"
          size="lg"
          loading={isLoading}
          disabled={!isValid || isLoading}
          className="h-[45px] w-[272px] rounded-full text-lg md:h-[48px] md:w-[394px]"
          title="Iniciar solicitud de reembolso"
          aria-label="Solicitar reembolso de la operación"
        >
          Solicitar Reembolso
        </Button>
      </div>
    </form>
  );
};

export default Form;
