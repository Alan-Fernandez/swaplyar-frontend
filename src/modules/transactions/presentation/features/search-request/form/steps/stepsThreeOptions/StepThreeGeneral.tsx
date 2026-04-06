import React, { Dispatch, SetStateAction, useMemo, useState } from 'react';
import { FieldErrors, UseFormGetValues, UseFormRegister, UseFormWatch } from 'react-hook-form';
import InputCopy from '../../inputs/InputCopy';
import { System } from '@/src/modules/shared/domain/types/data';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { FieldError } from 'react-hook-form';
import { detectarMail } from '@/src/modules/wallet/domain/validators/validationUtils';
import FileUpload from '@/src/modules/shared/presentation/components/ui/FileUpload/FileUpload';
import PopUp from '@/src/modules/shared/presentation/components/ui/PopUp/PopUp';
import { useProvidersStore } from '@/src/modules/transactions/application/stores/useProvidersStore';
import { shallow } from 'zustand/shallow';

interface StepThreeGeneralProps {
  register: UseFormRegister<any>;
  errors: FieldErrors<any>;
  getValues: UseFormGetValues<any>;
  watch: UseFormWatch<any>;
  blockAll: boolean;
  formData: any;
  sendAmount: string | null;
  selectedSendingSystem: System | null;
  selectedReceivingSystem: System | null;
  receiveAmount: string | null;
  handleChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleRemoveImage: (index: number) => void;
  restRegister: any;
  previewImages: string[];
  setPreviewImages: Dispatch<SetStateAction<string[]>>;
}

const StepThreeGeneral: React.FC<StepThreeGeneralProps> = ({
  register,
  errors,
  blockAll,
  formData,
  sendAmount,
  selectedSendingSystem,
  selectedReceivingSystem,
  receiveAmount,
  handleChange,
  restRegister,
  watch,
  previewImages,
  handleRemoveImage,
}) => {
  const { isDark } = useDarkTheme();
  const emailAccount = detectarMail(selectedSendingSystem);

  const { providers, fetchProviders, providersError, isLoadingProviders, hasFetchedProviders } = useProvidersStore(
    (state) => ({
      providers: state.providers,
      fetchProviders: state.fetchProviders,
      providersError: state.providersError,
      isLoadingProviders: state.isLoadingProviders,
      hasFetchedProviders: state.hasFetchedProviders,
    }),
    shallow,
  );

  React.useEffect(() => {
    if (!hasFetchedProviders && !isLoadingProviders) {
      void fetchProviders();
    }
  }, [fetchProviders, hasFetchedProviders, isLoadingProviders]);

  const adminAccountInfo = React.useMemo(() => {
    if (!selectedSendingSystem || !providers || providers.length === 0) {
      return { label: 'Destino', value: 'Pendiente', description: 'la cuenta' };
    }

    let fullProvider = providers.find((p) => p.paymentProviderId === selectedSendingSystem.originalProviderId);

    if (!fullProvider && selectedSendingSystem.id) {
      const baseId = selectedSendingSystem.id.split('_')[0].toLowerCase();
      fullProvider = providers.find(
        (p) => p.code?.toLowerCase().includes(baseId) || p.name?.toLowerCase().includes(baseId),
      );
    }

    if (!fullProvider) {
      return { label: 'Destino', value: 'Pendiente', description: 'la cuenta' };
    }

    // Cripto
    if (fullProvider.cryptoAccounts && fullProvider.cryptoAccounts.length > 0) {
      const acc = fullProvider.cryptoAccounts[0];
      return {
        label: 'Dirección de Wallet',
        value: acc.walletAddress || 'Pendiente',
        description: `la wallet ${acc.walletAddress || ''}`,
      };
    }

    // Banco Virtual
    if (fullProvider.virtualBankAccounts && fullProvider.virtualBankAccounts.length > 0) {
      const acc = fullProvider.virtualBankAccounts[0];
      return {
        label: 'Email a pagar',
        value: acc.emailAccount || 'Pendiente',
        description: `el email ${acc.emailAccount || ''}`,
      };
    }

    // Banco Tradicional
    if (fullProvider.bankAccounts && fullProvider.bankAccounts.length > 0) {
      const acc = fullProvider.bankAccounts[0];
      const cbuOrAlias = acc.alias || acc.cbu || acc.accountNumber || 'SwaplyAr.com';
      return {
        label: 'CBU / Alias',
        value: cbuOrAlias,
        description: `la cuenta bancaria (CBU/Alias: ${cbuOrAlias})`,
      };
    }

    return { label: 'Destino', value: 'Pendiente', description: 'la cuenta' };
  }, [selectedSendingSystem, providers]);

  const handleOpenReceiptPopup = () => {
    PopUp({
      variant: 'receipt-examples',
      isDark: isDark,
    });
  };
  return (
    <>
      <p className="font-textFont text-sm leading-5 text-custom-grayD-600 dark:text-custom-grayD-200 sm:text-base sm:leading-6">
        Realiza el pago a <span className="font-semibold underline">{adminAccountInfo.description}</span> por el monto
        de{' '}
        <span className="font-semibold underline">
          {selectedSendingSystem?.coin} {sendAmount}
        </span>{' '}
        y coloca <strong>PAGO</strong> en la opción de concepto.
      </p>
      {providersError && (
        <p className="font-textFont text-sm leading-5 text-[#b42318] dark:text-[#fda29b] sm:text-base sm:leading-6">
          No pudimos cargar los datos del proveedor en este momento. Antes de enviar la solicitud, vuelve a intentar en
          unos segundos.
        </p>
      )}
      <div className="mx-0 flex flex-col gap-4 sm-phone:mx-0 sm-phone:flex-row sm-phone:gap-8">
        <div className="flex w-full flex-col gap-4">
          <InputCopy
            id="pay_email"
            name="pay_email"
            label={adminAccountInfo.label}
            type="text"
            value={adminAccountInfo.value}
            disabled={true}
            placeholder=""
            register={register}
            watch={watch}
            rules={{ required: false }}
            error={errors.pay_email ? (errors.pay_email as FieldError) : undefined}
          />
          <InputCopy
            label="Monto a pagar"
            name="send_amount"
            id="send_amount"
            type="text"
            placeholder="Monto Enviar"
            disabled={true}
            value={`${selectedSendingSystem?.coin} ${sendAmount?.toString()}`}
            register={register}
            watch={watch}
            rules={{
              required: 'Este campo es obligatorio',
            }}
            error={errors.send_amount ? (errors.send_amount as FieldError) : undefined}
          />
          <InputCopy
            label="Monto a recibir"
            name="recieve_amount"
            id="recieve_amount"
            type="text"
            placeholder="Monto Recibir"
            disabled={true}
            value={`${selectedReceivingSystem?.coin} ${receiveAmount?.toString()}`}
            register={register}
            watch={watch}
            rules={{
              required: 'Este campo es obligatorio',
            }}
            error={errors.send_amount ? (errors.send_amount as FieldError) : undefined}
          />
          <div className="flex w-full flex-col gap-4">
            <div className="flex flex-col text-start text-sm">
              <span className="font-textFont text-sm leading-5 text-custom-grayD-600 dark:text-custom-grayD-200 sm:text-base sm:leading-6">
                Sube el comprobante de pago / los pagos
              </span>
              <span className="font-textFont text-sm leading-5 text-custom-grayD-600 dark:text-custom-grayD-200 sm:text-base sm:leading-6">
                Si tienes dudas, puedes consultar los <span> </span>
                <strong className="cursor-pointer text-custom-blue dark:text-darkText" onClick={handleOpenReceiptPopup}>
                  ejemplos de como subir la documentación
                </strong>
              </span>
            </div>
            <FileUpload
              label="Comprobantes"
              name="proof_of_payment"
              restRegister={restRegister}
              watch={watch}
              handleChange={handleChange}
              previewImages={previewImages}
              onRemoveImage={handleRemoveImage}
              error={previewImages.length === 0 ? 'Este campo es obligatorio' : undefined}
              isDark={isDark}
              accept=".png,.jpg,.jpeg,.webp,.pdf"
              maxSizeText="max. 5MB por archivo"
              maxSizeMB={5}
              showPreview={true}
              disabled={blockAll}
              maxFiles={5}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default StepThreeGeneral;
