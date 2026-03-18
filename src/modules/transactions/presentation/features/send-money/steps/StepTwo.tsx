'use client';

import { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import dynamic from 'next/dynamic';

import { useStepperStore } from '@/src/modules/transactions/application/stores/stateStepperStore';
import { useSystemStore } from '@/src/modules/transactions/application/stores/useSystemStore';
import useWalletStore from '@/src/modules/wallet/application/stores/useWalletStore';
import { StepTwoData } from '@/src/modules/transactions/domain/types/stepperStoretypes';
import clsx from 'clsx';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import AuthButton from '@/src/modules/auth/presentation/components/ui/AuthButton';
import ArrowUp from '@/src/modules/shared/presentation/components/icons/ArrowUp/ArrowUp';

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

  const { markStepAsCompleted, setActiveStep, formData, updateFormData, completedSteps } = useStepperStore();
  const { selectedReceivingSystem } = useSystemStore();
  const { selectedWallet } = useWalletStore();
  const { isDark } = useDarkTheme();
  //agregué el useState para initialValues
  const [loading, setLoading] = useState(false);
  const [initialValues, setInitialValues] = useState<StepTwoData | null>(null);
  // --- LÓGICA CORREGIDA PARA RELLENAR EL FORMULARIO ---
  useEffect(() => {
    // 1. Empezamos con lo que ya tengamos guardado en Zustand
    const defaults: any = { ...(formData.stepTwo || {}) };
    const detail = selectedWallet?.details?.[0];

    // 2. Si NO hay una billetera guardada...
    if (!detail) {
      if (formData.stepOne?.own_account === 'SI') {
        defaults.receiver_first_name = formData.stepOne.first_name || '';
        defaults.receiver_last_name = formData.stepOne.last_name || '';
      }

      // 🪄 MAGIA: Guardamos el nombre de la calculadora
      if (selectedReceivingSystem?.name) {
        defaults.name_of_bank = selectedReceivingSystem.name;
      }
    }
    // 3. Si SÍ hay una billetera guardada...
    else {
      defaults.receiver_first_name = detail.firstName || '';
      defaults.receiver_last_name = detail.lastName || '';

      switch (selectedWallet.type) {
        case 'bank':
          defaults.transfer_identification = detail.sendMethodValue || '';
          defaults.re_transfer_identification = detail.sendMethodValue || '';
          defaults.tax_identification = detail.documentValue || '';
          defaults.name_of_bank = detail.bankName || selectedReceivingSystem?.name || '';
          break;

        case 'virtual_bank':
          defaults.bank_email = detail.emailAccount || '';
          defaults.re_enter_bank_email = detail.emailAccount || '';
          break;

        case 'receiver_crypto':
          defaults.usdt_direction = detail.wallet || '';
          defaults.re_enter_usdt_direction = detail.wallet || '';
          defaults.red_selection = {
            value: detail.network || '',
            label: detail.network?.toUpperCase() || '',
            image: <></>,
          };
          break;

        case 'pix':
          defaults.pixId = detail.pixKey || '';
          defaults.pixKey = detail.pixValue || '';
          defaults.individual_tax_id = detail.cpf || '';
          break;
      }
    }

    // 4. Aplicamos TODOS los cambios de un solo golpe
    reset(defaults);
    setInitialValues(defaults);
  }, [selectedWallet, formData.stepOne, reset, formData.stepTwo, selectedReceivingSystem]);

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
    const baseId = selectedReceivingSystem?.id?.split('_')[0]?.toLowerCase() || '';

    // 2. Definimos las "Familias" de comportamiento
    const bankFamily = ['bank', 'uala', 'lemon', 'mercado', 'transfer-pesos-argentinos', 'brubank', 'naranja'];
    const cryptoFamily = ['tether', 'binance', 'crypto', 'bitcoin', 'ethereum'];
    const emailFamily = ['paypal', 'pay', 'skrill']; // "pay" atrapa a "pay_pal"

    // 3. Evaluamos de forma inteligente
    if (bankFamily.some((id) => baseId.includes(id))) {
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
    }

    if (cryptoFamily.some((id) => baseId.includes(id))) {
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
    }

    if (emailFamily.some((id) => baseId.includes(id))) {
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
    }

    // --- CASOS ESPECÍFICOS ---
    if (baseId.includes('payoneer')) {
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
    }

    if (baseId.includes('pix')) {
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
    }

    if (baseId.includes('wise')) {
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
    }

    // 🛡️ FALLBACK DE SEGURIDAD
    // Si el backend manda una billetera que no conocemos, por defecto
    // le mostramos el formulario de banco (CVU/Alias), que es el más estándar.
    console.warn(`⚠️ Billetera nueva detectada (${baseId}). Usando formulario bancario por defecto.`);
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
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      {renderSelectedSystem()}
      <div className="flex justify-end">
        {completedSteps[1] ? (
          hasChanges ? (
            <AuthButton
              label="Siguiente"
              type="submit"
              isDark={isDark}
              loading={loading}
              disabled={!isValid || blockAll}
              className="w-full sm:max-w-[344px]"
            />
          ) : (
            <button
              className="group flex items-center justify-center gap-1 font-textFont text-base text-lightText underline dark:text-darkText"
              type="submit"
              disabled={blockAll}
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
                <ArrowUp
                  className={clsx(
                    'h-4 w-4 transition-colors duration-300 sm:h-6 sm:w-6',
                    isDark ? 'group-text-[#414244]' : 'group-text-[#012a8e] group-hover:text-[#FCFBFA]',
                  )}
                />
              </div>
            </button>
          )
        ) : (
          <AuthButton
            label="Siguiente"
            type="submit"
            isDark={isDark}
            loading={loading}
            disabled={!isValid || blockAll}
            className="w-full sm:max-w-[344px]"
          />
        )}
      </div>
    </form>
  );
};

export default memo(StepTwo);
