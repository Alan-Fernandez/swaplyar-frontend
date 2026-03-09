'use client';

import { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import dynamic from 'next/dynamic';

import { useStepperStore } from '@/src/modules/transactions/application/stores/stateStepperStore';
import { useSystemStore } from '@/src/modules/transactions/application/stores/useSystemStore';
import useWalletStore from '@/src/modules/wallet/application/stores/useWalletStore';
import { StepTwoData } from '@/src/modules/transactions/domain/types/stepperStoretypes';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { Button, LoaderSvg } from '@/src/modules/shared/presentation/components/ui/Button';

// Carga diferida de los sub-formularios
const StepTwoBank = dynamic(() => import('../../search-request/form/steps/stepsTwoOptions/StepTwoBank'));
const StepTwoPayoneer = dynamic(() => import('../../search-request/form/steps/stepsTwoOptions/StepTwoPayoneer'));
const StepTwoPaypal = dynamic(() => import('../../search-request/form/steps/stepsTwoOptions/StepTwoPaypal'));
const StepTwoWise = dynamic(() => import('../../search-request/form/steps/stepsTwoOptions/StepTwoWise'));
const StepTwoTether = dynamic(() => import('../../search-request/form/steps/stepsTwoOptions/StepTwoTether'));
const StepTwoPix = dynamic(() => import('../../search-request/form/steps/stepsTwoOptions/StepTwoPix'));

const StepTwo = ({ blockAll }: { blockAll: boolean }) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isValid },
    setValue,
    getValues,
    watch,
    reset,
  } = useForm<StepTwoData>({ mode: 'onChange' });

  const { markStepAsCompleted, setActiveStep, formData, updateFormData, completedSteps, setStepUncompleted } =
    useStepperStore();
  const { selectedReceivingSystem } = useSystemStore();
  const { selectedWallet } = useWalletStore();
  const { isDark } = useDarkTheme();

  // Auto-invalidation logic: if the form is invalid but marked as completed, unmark it.
  useEffect(() => {
    if (!isValid && completedSteps[1]) {
      setStepUncompleted(1);
    }
  }, [isValid, completedSteps, setStepUncompleted]);

  //agregué el useState para initialValues
  const [loading, setLoading] = useState(false);
  const [initialValues, setInitialValues] = useState<StepTwoData | null>(null);
  // --- LÓGICA CORREGIDA PARA RELLENAR EL FORMULARIO ---
  useEffect(() => {
    // 1. Limpiamos el formulario y lo inicializamos con datos guardados del stepper (si existen) y guardamos initial values
    reset(formData.stepTwo || {});
    setInitialValues(formData.stepTwo || {});
    // 2. Obtenemos el objeto de detalle de la billetera seleccionada de forma segura
    const detail = selectedWallet?.details?.[0];

    // 3. Si no hay una billetera seleccionada, manejamos el caso de "cuenta propia"
    if (!detail) {
      if (formData.stepOne?.own_account === 'true') {
        setValue('receiver_first_name', formData.stepOne.first_name, { shouldValidate: !!formData.stepOne.first_name });
        setValue('receiver_last_name', formData.stepOne.last_name, { shouldValidate: !!formData.stepOne.last_name });
      } else {
        setValue('receiver_first_name', formData.stepTwo?.receiver_first_name || '', { shouldValidate: !!formData.stepTwo?.receiver_first_name });
        setValue('receiver_last_name', formData.stepTwo?.receiver_last_name || '', { shouldValidate: !!formData.stepTwo?.receiver_last_name });
      }
      return;
    }

    // 4. Si hay una billetera, rellenamos los campos desde el objeto 'detail'
    setValue('receiver_first_name', detail.firstName || '', { shouldValidate: !!detail.firstName });
    setValue('receiver_last_name', detail.lastName || '', { shouldValidate: !!detail.lastName });

    switch (selectedWallet.type) {
      case 'bank':
        setValue('transfer_identification', detail.sendMethodValue || '', { shouldValidate: !!detail.sendMethodValue });
        setValue('re_transfer_identification', detail.sendMethodValue || '', { shouldValidate: !!detail.sendMethodValue });
        setValue('tax_identification', detail.documentValue || '', { shouldValidate: !!detail.documentValue });
        setValue('name_of_bank', detail.bankName || '', { shouldValidate: !!detail.bankName });
        break;

      case 'virtual_bank':
        setValue('bank_email', detail.emailAccount || '', { shouldValidate: !!detail.emailAccount });
        setValue('re_enter_bank_email', detail.emailAccount || '', { shouldValidate: !!detail.emailAccount });
        break;

      case 'receiver_crypto':
        setValue('usdt_direction', detail.wallet || '', { shouldValidate: !!detail.wallet });
        setValue('re_enter_usdt_direction', detail.wallet || '', { shouldValidate: !!detail.wallet });
        setValue('red_selection', {
          value: detail.network || '',
          label: detail.network?.toUpperCase() || '',
          image: <></>, // Puedes dejar esto o quitarlo si no lo usas
        }, { shouldValidate: !!detail.network });
        break;

      case 'pix':
        setValue('pixId', detail.pixKey || '', { shouldValidate: !!detail.pixKey });
        setValue('pixKey', detail.pixValue || '', { shouldValidate: !!detail.pixValue });
        setValue('individual_tax_id', detail.cpf || '', { shouldValidate: !!detail.cpf });
        break;
    }
  }, [selectedWallet, formData.stepOne, setValue, reset, formData.stepTwo]);

  // 🔹 Deep comparison para detectar cambios y pooder usar condicional al renderizar el button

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

  const formValues = watch();
  const hasChanges = useMemo(
    () => initialValues && !deepEqual(initialValues, formValues),
    [initialValues, formValues, deepEqual],
  );

  const onSubmit = (data: StepTwoData) => {
    setLoading(true);
    updateFormData(1, data);
    markStepAsCompleted(1);
    setActiveStep(2);
    setLoading(false);
  };

  const renderSelectedSystem = () => {
    switch (selectedReceivingSystem?.id) {
      case 'bank':
        return (
          <StepTwoBank
            register={register}
            errors={errors}
            getValues={getValues}
            blockAll={blockAll}
            formData={formData}
            formValues={watch()}
            watch={watch}
          />
        );
      case 'payoneer_usd':
      case 'payoneer_eur':
        return (
          <StepTwoPayoneer
            register={register}
            errors={errors}
            getValues={getValues}
            blockAll={blockAll}
            formData={formData}
            watch={watch}
          />
        );
      case 'paypal':
        return (
          <StepTwoPaypal
            register={register}
            errors={errors}
            getValues={getValues}
            blockAll={blockAll}
            formData={formData}
            watch={watch}
          />
        );
      case 'wise_usd':
      case 'wise_eur':
        return (
          <StepTwoWise
            register={register}
            errors={errors}
            getValues={getValues}
            blockAll={blockAll}
            formData={formData}
            watch={watch}
          />
        );
      case 'tether':
        return (
          <StepTwoTether
            register={register}
            errors={errors}
            getValues={getValues}
            blockAll={blockAll}
            formData={formData}
            control={control}
            watch={watch}
            completedSteps={completedSteps}
          />
        );
      case 'pix':
        return (
          <StepTwoPix
            register={register}
            errors={errors}
            getValues={getValues}
            blockAll={blockAll}
            formData={formData}
            watch={watch}
            completedSteps={completedSteps}
          />
        );
      default:
        return null;
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      {renderSelectedSystem()}
      <div className="flex w-full">
        {loading ? (
          <div className="w-full flex justify-center items-center h-[45px] md:h-[48px]">
            <div className="h-[38px] w-[38px] md:h-[45px] md:w-[45px] lg:h-[48px] lg:w-[48px] text-azul-m-500 dark:text-azul-m-200">
              <LoaderSvg />
            </div>
          </div>
        ) : (
          <Button
            type="submit"
            variant="action"
            size="lg"
            disabled={!isValid || blockAll}
            className="h-[45px] w-full rounded-full text-lg md:h-[48px] md:text-lg lg:text-xl"
            title="Continuar al paso de Información de Pago"
          >
            Siguiente
          </Button>
        )}
      </div>
    </form>
  );
};

export default memo(StepTwo);
