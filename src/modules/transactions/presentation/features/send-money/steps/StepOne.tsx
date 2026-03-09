import { useCallback, useEffect, useMemo, useState, memo } from 'react';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
//stores
import { useStepperStore } from '@/src/modules/transactions/application/stores/stateStepperStore';
import useWalletStore from '@/src/modules/wallet/application/stores/useWalletStore';
//types
import { CountryOption } from '@/src/modules/transactions/domain/types/request/request';
//comonents y otros
import { Controller, useForm, useWatch } from 'react-hook-form';
import Toggle from '@/src/modules/shared/presentation/components/ui/Toggle/Toggle';
import SelectCountry from '../../search-request/form/inputs/SelectCountry';
import CustomInput from '@/src/modules/shared/presentation/components/ui/Input/CustomInput';
import { validatePhoneNumber } from '@/src/modules/shared/infrastructure/utils/validatePhoneNumber';
import { defaultCountryOptions } from '@/src/modules/shared/infrastructure/constants/defaultCountryOptions';
import { Button, LoaderSvg } from '@/src/modules/shared/presentation/components/ui/Button';
import PopUp from '@/src/modules/shared/presentation/components/ui/PopUp/PopUp';

interface FormData {
  first_name: string;
  last_name: string;
  calling_code: CountryOption | undefined;
  phone: string;
  email: string;
  own_account: string | undefined;
}

const StepOne = ({ blockAll }: { blockAll: boolean }) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isValid },
    setValue,
    watch,
    trigger,
  } = useForm<FormData>({ mode: 'onChange', reValidateMode: 'onChange' });
  const { selectedWallet } = useWalletStore();
  const {
    markStepAsCompleted,
    setActiveStep,
    formData,
    updateFormData,
    completedSteps,
    submitOneStep,
    updateOneStep,
    idTransaction,
    setIdTransaction,
    setStepUncompleted,
  } = useStepperStore((s) => ({
    markStepAsCompleted: s.markStepAsCompleted,
    setActiveStep: s.setActiveStep,
    formData: s.formData,
    updateFormData: s.updateFormData,
    completedSteps: s.completedSteps,
    submitOneStep: s.submitOneStep,
    updateOneStep: s.updateOneStep,
    idTransaction: s.idTransaction,
    setIdTransaction: s.setIdTransaction,
    setStepUncompleted: s.setStepUncompleted,
  }));
  const { isDark } = useDarkTheme();

  // Auto-invalidation logic: if the form is invalid but marked as completed, unmark it.
  useEffect(() => {
    if (!isValid && completedSteps[0]) {
      setStepUncompleted(0);
    }
  }, [isValid, completedSteps, setStepUncompleted]);

  const [initialValues, setInitialValues] = useState<FormData | null>(null);

  const formValues = useWatch({ control });

  useEffect(() => {
    const { first_name, last_name, calling_code, phone, email, own_account } = formData.stepOne;

    const defaultCountry =
      defaultCountryOptions.find((option) => option.callingCode === '+54') || defaultCountryOptions[0];
    const finalCallingCode = calling_code || defaultCountry;

    const newValues = {
      first_name,
      last_name,
      calling_code: finalCallingCode,
      phone,
      email,
      own_account,
    };

    setValue('first_name', first_name, { shouldValidate: !!first_name });
    setValue('last_name', last_name, { shouldValidate: !!last_name });
    setValue('calling_code', finalCallingCode, { shouldValidate: !!finalCallingCode });
    setValue('phone', phone, { shouldValidate: !!phone });
    setValue('email', email, { shouldValidate: !!email });
    setValue('own_account', own_account);

    setInitialValues(newValues);
  }, [formData.stepOne, setValue]);

  useEffect(() => {
    if (selectedWallet) {
      setValue('own_account', 'false');
      updateFormData(0, { own_account: 'false' });
    }
  }, [selectedWallet, setValue, updateFormData]);




  const onSubmit = (data: FormData) => {
    // Actualizamos el estado local del stepper
    updateFormData(0, data);

    // Marcamos el paso como completado y avanzamos
    markStepAsCompleted(0);
    setActiveStep(1);

    // NOTA: Se eliminaron las llamadas al backend (submitOneStep/updateOneStep)
    // requerimiento del usuario: "no se envía información hasta que el usuario le de al botón de enviar"
  };

  const deepEqual = useCallback((obj1: any, obj2: any): boolean => {
    if (obj1 === obj2) return true;
    if (typeof obj1 !== 'object' || obj1 === null || typeof obj2 !== 'object' || obj2 === null) return false;
    const keys1 = Object.keys(obj1);
    const keys2 = Object.keys(obj2);
    if (keys1.length !== keys2.length) return false;
    for (let key of keys1) {
      if (!keys2.includes(key) || !deepEqual(obj1[key], obj2[key])) return false;
    }
    return true;
  }, []);

  const hasChanges = useMemo(
    () => initialValues && !deepEqual(initialValues, formValues),
    [initialValues, formValues, deepEqual],
  );
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <div className="mx-0 grid grid-cols-1 gap-4 sm:mx-0 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-4">
        <CustomInput
          label="Nombre"
          type="text"
          name="first_name"
          placeholder={errors.first_name ? 'Nombre *' : 'Nombre'}
          disabled={blockAll}
          register={register}
          value={watch('first_name')}
          validation={{
            required: 'El Nombre es obligatorio',
            pattern: {
              value: /^[A-Za-zÀ-ÿ\s]{1,100}$/i,
              message: 'El Nombre solo puede contener letras y espacios',
            },
          }}
          error={errors.first_name?.message}
        />

        <CustomInput
          label="Apellido"
          type="text"
          name="last_name"
          placeholder={errors.last_name ? 'Apellido *' : 'Apellido'}
          disabled={blockAll}
          register={register}
          value={watch('last_name')}
          validation={{
            required: 'El Apellido es obligatorio',
            pattern: {
              value: /^[A-Za-zÀ-ÿ\s]{1,100}$/i,
              message: 'El Apellido solo puede contener letras y espacios',
            },
          }}
          error={errors.last_name?.message}
        />

        <CustomInput
          label="Correo Electrónico"
          type="email"
          name="email"
          placeholder={errors.email ? 'Correo Electrónico *' : 'Correo Electrónico'}
          disabled={blockAll}
          register={register}
          value={watch('email')}
          validation={{
            required: 'El correo electrónico es obligatorio',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'El formato del correo electrónico es inválido',
            },
          }}
          error={errors.email?.message}
        />
        <div className="relative z-30 order-4 flex w-full flex-col">
          <Controller
            name="calling_code"
            control={control}
            defaultValue={defaultCountryOptions.find((option) => option.callingCode === '+54')}
            rules={{ validate: () => true }}
            render={({ field, fieldState }) => (
              <CustomInput
                label="Teléfono"
                type="tel"
                name="phone"
                register={register}
                value={watch('phone')}
                defaultValue=""
                validation={{
                  validate: (value: string) => {
                    if (!value) return 'El número de teléfono es obligatorio';
                    const result = validatePhoneNumber(value, field.value);
                    return result === true ? true : result;
                  },
                }}
                error={errors.phone?.message}
                disabled={blockAll}
              >
                <SelectCountry
                  selectedCodeCountry={field.value}
                  setSelectedCodeCountry={(option) => {
                    field.onChange(option);
                    trigger('phone');
                  }}
                  errors={fieldState.error ? { [field.name]: fieldState.error } : {}}
                  textColor={['lightText', 'lightText']}
                  classNames="pl-4 w-full"
                  disabled={blockAll}
                />
              </CustomInput>
            )}
          />
        </div>

        {!selectedWallet && (
          <>
            <div className="order-6 flex w-full flex-col items-end justify-end sm-phone:col-span-2">
              <Controller
                name="own_account"
                control={control}
                defaultValue={'false'}
                render={({ field }) => (
                  <div className="flex items-center gap-3">
                    <span className="font-textFont text-sm text-atracita-700 dark:text-marfil-200">
                      ¿Se transfiere a una cuenta propia?
                    </span>
                    <Toggle
                      checked={field.value === 'true'}
                      onChange={(checked) => {
                        field.onChange(checked ? 'true' : 'false');
                      }}
                      disabled={blockAll}
                    />
                  </div>
                )}
              />
            </div>
          </>
        )}
      </div>
      <div className="flex w-full">
        <Button
          type="submit"
          variant="action"
          size="lg"
          disabled={!isValid || blockAll}
          className="h-[45px] w-full rounded-full text-lg md:h-[48px] md:text-lg lg:text-xl"
          title="Continuar al paso de Información del Destinatario"
        >
          Siguiente
        </Button>
      </div>
    </form>
  );
};

export default memo(StepOne);
