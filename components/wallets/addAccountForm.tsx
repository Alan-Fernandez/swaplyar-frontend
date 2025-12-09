'use client';

import { useForm } from 'react-hook-form';
import { useDarkTheme } from '../ui/theme-Provider/themeProvider';
import { useEffect, useState, useMemo } from 'react';
import { DialogContent } from '@mui/material';
import clsx from 'clsx';
import PixFields from './accountFields/pixFields';
import CryptoFields from './accountFields/cryptoFields';
import BankFields from './accountFields/bankFields';
import PaymentFields from './accountFields/PaymentFields';
import ButtonAuth from '../auth/AuthButton';
import ButtonBack from '../ui/ButtonBack/ButtonBack';
import WalletTypeSelector from './WalletTypeSelector';
import type { AccountFormData } from '@/types/forms';
import { usePaymentProvidersStore } from '@/store/usePaymentProvidersStore';
import type { PaymentProvidersDto } from '@/types/paymentAccounts/paymentProviders.types';
import { MappedWallet } from '@/types/wallets';

export default function AddAccountForm({
  accountType,
  setAccountType,
  onSubmitData,
  setOpen,
  defaultValues,
  isEditing = false,
}: {
  accountType: 'bank' | 'virtual_bank' | 'crypto' | 'pix' | null;
  setAccountType: React.Dispatch<React.SetStateAction<'bank' | 'virtual_bank' | 'crypto' | 'pix' | null>>;
  onSubmitData: (data: AccountFormData) => void;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  defaultValues?: Partial<AccountFormData>;
  isEditing?: boolean;
}) {
  const { isDark } = useDarkTheme();
  const { 
    providers, 
    ensureProvidersLoaded,
    getProvidersByPlatformCode 
  } = usePaymentProvidersStore();
  
  const [selectedProviderId, setSelectedProviderId] = useState<string | null>(null);
  const [isSelectOpen, setIsSelectOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty, isValid },
    control,
    reset,
  } = useForm<AccountFormData>({
    mode: 'onChange',
    defaultValues: defaultValues || {},
  });
  const [loading, setLoading] = useState(false);

  // Lazy load payment providers
  useEffect(() => {
    ensureProvidersLoaded();
  }, [ensureProvidersLoaded]);

  // Inicializar valores cuando estamos editando
  useEffect(() => {
    if (isEditing && defaultValues?.paymentProviderId && providers) {
      setSelectedProviderId(defaultValues.paymentProviderId);
    }
  }, [isEditing, defaultValues?.paymentProviderId, providers]);

  // Crear wallets mock desde paymentProviders para el WalletTypeSelector
  const availableWallets: MappedWallet[] = useMemo(() => {
    if (!providers) return [];

    console.log("providers", providers)
    // Mapear providers a MappedWallet format para WalletTypeSelector
    const walletsList: MappedWallet[] = providers.map((provider) => ({
      id: provider.paymentProviderId,
      type: provider.paymentPlatform.code, // 'bank', 'virtual_bank', 'crypto'
      accountName: provider.name,
      currency: provider.country?.currency_default || 'USD',
      status: true,
      details: [{
        type: provider.paymentPlatform.code,
        virtualBankType: provider.code, // 'paypal', 'wise', 'payoneer', etc
      } as any],
    }));

    // Agregar PIX manualmente (no viene del backend aún)
    walletsList.push({
      id: 'pix',
      type: 'pix',
      accountName: 'PIX',
      currency: 'BRL',
      status: true,
      details: [{ type: 'pix' } as any],
    });

    return walletsList;
  }, [providers]);

  // Handler cuando cambia la selección en WalletTypeSelector
  const handleWalletChange = (walletId: string) => {
    if (walletId === 'pix') {
      setAccountType('pix');
      setSelectedProviderId(null);
      return;
    }

    const provider = providers?.find(p => p.paymentProviderId === walletId);
    if (provider) {
      console.log("provider", provider)
      const platformCode = provider.paymentPlatform.code as 'bank' | 'virtual_bank' | 'crypto';
      setAccountType(platformCode);
      setSelectedProviderId(walletId);
      
      // Auto-fill form data con datos del provider
      reset((prev) => ({
        ...prev,
        paymentProviderId: provider.paymentProviderId,
        countryId: provider.countryId || "caffe7d5-0c13-4040-82bd-5d1f4a1c0eae", // Fallback para testing
        currency: provider.country?.currency_default,
        accountName: provider.name,
      }));
    }
  };

  // Obtener el provider seleccionado
  const selectedProvider = useMemo(() => {
    if (!selectedProviderId || !providers) return null;
    return providers.find(p => p.paymentProviderId === selectedProviderId) || null;
  }, [selectedProviderId, providers]);

  const onSubmit = async (data: AccountFormData) => {
    setLoading(true);
    console.log("form data", data)
    try {
      await onSubmitData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const renderFields = () => {
    if (!accountType) return null;
    
    // PIX case
    if (accountType === 'pix') {
      return <PixFields register={register} errors={errors} />;
    }
    
    // Para otros tipos necesitamos proveedor seleccionado
    if (!selectedProvider) return null;

    const baseProps = {
      register,
      errors,
      control,
    };

    switch (accountType) {
      case 'bank':
        return <BankFields {...baseProps} defaultValues={defaultValues} />;
      case 'virtual_bank':
        return (
          <PaymentFields
            {...baseProps}
            ownerType="individual"
            currency={(selectedProvider.country?.currency_default as 'USD' | 'EUR') || 'USD'}
            defaultValues={defaultValues}
          />
        );
      case 'crypto':
        return <CryptoFields {...baseProps} defaultValues={defaultValues} />;
      default:
        return null;
    }
  };

  return (
    <DialogContent
      className={clsx(
        'mx-auto flex w-full h-min max-w-md flex-col rounded-2xl !p-0 scrollbar-hide'
      )}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="flex h-full flex-col gap-6 z-50">
        <h2 className="w-full text-center font-textFont text-custom-blue dark:text-custom-whiteD text-2xl xs-phone:text-4xl font-semibold">
          {isEditing ? 'Editar cuenta' : 'Añadir cuenta'}
        </h2>

        <div className="flex flex-col gap-4">
          <WalletTypeSelector
            filteredWallets={availableWallets}
            selectedWalletId={selectedProviderId || (accountType === 'pix' ? 'pix' : null)}
            onChange={handleWalletChange}
            isOpen={isSelectOpen}
            setIsOpen={setIsSelectOpen}
          />
          <span className='text-xs text-gray-500'>
            Agrega los datos de la cuenta para que sea mas facil en el momento de envio de dinero
          </span>
          
          {!isSelectOpen && (selectedProviderId || accountType === 'pix') && (
            <div className='flex flex-col p-6 gap-2'>
              {renderFields()}
            </div>
          )}
        </div>

        <div className={`flex w-full ${(selectedProviderId || accountType === 'pix') ? 'justify-between' : 'justify-center'}`}>
          <ButtonBack
            onClick={() => setOpen(false)}
            isDark={isDark}
            className='!m-0'
          />
          {(selectedProviderId || accountType === 'pix') && (
            <ButtonAuth
              disabled={isEditing ? !isValid : (!isDirty || !isValid)}
              loading={loading}
              variant="primary"
              label={isEditing ? 'Guardar cambios' : 'Agregar'}
              isDark={isDark}
              className='w-full max-w-[270px]'
            />
          )}
        </div>
      </form>
    </DialogContent>
  );
}
