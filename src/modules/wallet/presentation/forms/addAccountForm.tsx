'use client';

import { useForm } from 'react-hook-form';
import { useDarkTheme } from '@/context/theme-Provider/themeProvider';
import { useEffect, useState, useMemo } from 'react';
import { DialogContent } from '@mui/material';
import clsx from 'clsx';
import PixFields from './accountFields/pixFields';
import CryptoFields from './accountFields/cryptoFields';
import BankFields from './accountFields/bankFields';
import PaymentFields from './accountFields/PaymentFields';
import ButtonAuth from '@/src/modules/auth/presentation/components/ui/AuthButton';
import ButtonBack from '@/ui/ButtonBack/ButtonBack';
import WalletTypeSelector from '../../src/modules/wallet/presentation/components/WalletTypeSelector';
import { MappedWallet } from '@/src/modules/wallet/domain/types/wallets';
import { normalizeType } from '@/lib/admin/normalizeType';

interface AccountFormData {
  nombre?: string;
  apellido?: string;
  dni?: string;
  correo?: string;
  nombreBanco?: string;
  cvu?: string;
  wallet?: string;
  currency?: string;
  red?: string;
  numeroCuenta?: string;
  pais?: string;
  tipoCuenta?: string;
  pix_key?: string;
  cpf?: string;
}

export default function AddAccountForm({
  walletType,
  setWalletType,
  onSubmitData,
  isOpen,
  setOpen,
  editMode = false,
  initialData,
}: {
  walletType: string | null;
  setWalletType: React.Dispatch<React.SetStateAction<string | null>>;
  onSubmitData: (data: AccountFormData) => void;
  isOpen: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  editMode?: boolean;
  initialData?: MappedWallet;
}) {
  const { isDark } = useDarkTheme();

  // Preparar defaultValues desde initialData para useForm
  const formDefaultValues = useMemo(() => {
    if (!editMode || !initialData) return {};

    const detail = initialData.details[0];
    if (!detail) return {};

    return {
      accountName: initialData.accountName,
      firstName: detail.firstName,
      lastName: detail.lastName,
      // Bank fields
      bankName: detail.bankName,
      document_value: detail.documentValue,
      send_method_value: detail.sendMethodValue,
      currency: detail.currency,
      // Virtual bank fields
      email: detail.emailAccount || detail.email,
      // Crypto fields
      wallet: detail.wallet,
      network: detail.network,
      // PIX fields
      pix_value: detail.pixValue,
      cpf: detail.cpf?.toString(),
    };
  }, [editMode, initialData]);

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty, isValid },
    control,
    reset,
  } = useForm<AccountFormData>({
    mode: 'onChange',
    defaultValues: formDefaultValues,
  });
  const [loading, setLoading] = useState(false);
  const [isSelectOpen, setIsSelectOpen] = useState(false);

  const onSubmit = async (data: AccountFormData) => {
    setLoading(true);
    try {
      await onSubmitData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Crear wallets mock para el selector
  const availableWallets: MappedWallet[] = useMemo(
    () => [
      {
        id: 'bank',
        type: 'bank',
        accountName: 'Banco',
        currency: 'ARS',
        status: true,
        details: [{ type: 'bank' } as any],
      },
      {
        id: 'crypto',
        type: 'receiver_crypto',
        accountName: 'Crypto (USDT)',
        currency: 'USDT',
        status: true,
        details: [{ type: 'receiver_crypto' } as any],
      },
      {
        id: 'paypal',
        type: 'paypal',
        accountName: 'PayPal',
        currency: 'USD',
        status: true,
        details: [{ type: 'virtual_bank' } as any],
      },
      { id: 'pix', type: 'pix', accountName: 'PIX', currency: 'BRL', status: true, details: [{ type: 'pix' } as any] },
      {
        id: 'payoneerUSD',
        type: 'payoneer_usd',
        accountName: 'Payoneer USD',
        currency: 'USD',
        status: true,
        details: [{ type: 'virtual_bank' } as any],
      },
      {
        id: 'payoneerEUR',
        type: 'payoneer_eur',
        accountName: 'Payoneer EUR',
        currency: 'EUR',
        status: true,
        details: [{ type: 'virtual_bank' } as any],
      },
      {
        id: 'wiseUSD',
        type: 'wise_usd',
        accountName: 'Wise USD',
        currency: 'USD',
        status: true,
        details: [{ type: 'virtual_bank' } as any],
      },
      {
        id: 'wiseEUR',
        type: 'wise_eur',
        accountName: 'Wise EUR',
        currency: 'EUR',
        status: true,
        details: [{ type: 'virtual_bank' } as any],
      },
    ],
    [],
  );

  const handleWalletChange = (walletId: string) => {
    if (walletId === 'none') {
      setWalletType('');
      return;
    }
    setWalletType(walletId);
  };

  // Preparar defaultValues desde initialData
  const getDefaultValues = () => {
    if (!editMode || !initialData) return undefined;

    const detail = initialData.details[0];
    if (!detail) return undefined;

    return {
      accountName: initialData.accountName,
      firstName: detail.firstName,
      lastName: detail.lastName,
      // Bank fields
      bankName: detail.bankName,
      document_value: detail.documentValue,
      send_method_value: detail.sendMethodValue,
      currency: detail.currency,
      // Virtual bank fields
      email: detail.emailAccount || detail.email,
      // Crypto fields
      wallet: detail.wallet,
      network: detail.network,
      // PIX fields
      pix_value: detail.pixValue,
      cpf: detail.cpf?.toString(),
    };
  };

  const renderFields = () => {
    if (!walletType) return null;
    const defaultValues = getDefaultValues();

    switch (walletType) {
      case 'paypal':
        return (
          <PaymentFields
            register={register}
            errors={errors}
            currency="USD"
            type="paypal"
            defaultValues={defaultValues}
          />
        );
      case 'crypto':
      case 'receiver_crypto':
        return <CryptoFields register={register} errors={errors} control={control} defaultValues={defaultValues} />;
      case 'pix':
        return <PixFields register={register} errors={errors} defaultValues={defaultValues} />;
      case 'payoneerUSD':
        return (
          <PaymentFields
            register={register}
            errors={errors}
            currency="USD"
            type="payoneer"
            defaultValues={defaultValues}
          />
        );
      case 'payoneerEUR':
        return (
          <PaymentFields
            register={register}
            errors={errors}
            currency="EUR"
            type="payoneer"
            defaultValues={defaultValues}
          />
        );
      case 'wiseUSD':
        return (
          <PaymentFields register={register} errors={errors} currency="USD" type="wise" defaultValues={defaultValues} />
        );
      case 'wiseEUR':
        return (
          <PaymentFields register={register} errors={errors} currency="EUR" type="wise" defaultValues={defaultValues} />
        );
      case 'bank':
        return <BankFields register={register} errors={errors} defaultValues={defaultValues} />;
      default:
        return null;
    }
  };

  // Configurar walletType en modo edición
  useEffect(() => {
    if (editMode && initialData && isOpen) {
      const detail = initialData.details[0];
      const provider = detail?.virtualBankType || detail?.type;
      const normalizedType = normalizeType(initialData.type, provider, initialData.currency);

      // Mapear el tipo normalizado a los IDs de availableWallets
      const typeMapping: Record<string, string> = {
        wise_usd: 'wiseUSD',
        wise_eur: 'wiseEUR',
        payoneer_usd: 'payoneerUSD',
        payoneer_eur: 'payoneerEUR',
        tether: 'crypto',
        receiver_crypto: 'crypto',
        paypal: 'paypal',
        pix: 'pix',
        bank: 'bank',
      };

      const mappedType = typeMapping[normalizedType] || normalizedType;
      setWalletType(mappedType);
    }
  }, [editMode, initialData, isOpen, setWalletType]);

  // Reset form with values when modal opens in edit mode
  useEffect(() => {
    if (editMode && initialData && isOpen) {
      reset(formDefaultValues);
    }
  }, [editMode, initialData, isOpen, reset, formDefaultValues]);

  // Limpiar formulario al cerrar
  useEffect(() => {
    if (!isOpen) {
      reset();
      setWalletType('');
    }
  }, [isOpen, reset, setWalletType]);

  return (
    <DialogContent className={clsx('mx-auto flex h-min w-full max-w-md flex-col rounded-2xl !p-0 scrollbar-hide')}>
      <form onSubmit={handleSubmit(onSubmit)} className="z-50 flex h-full flex-col gap-6">
        <h2 className="w-full text-center font-textFont text-2xl font-semibold text-custom-blue dark:text-custom-whiteD xs-phone:text-4xl">
          {editMode ? 'Editar cuenta' : 'Añadir cuenta'}
        </h2>

        <div className="flex flex-col gap-4">
          {!editMode && (
            <WalletTypeSelector
              filteredWallets={availableWallets}
              selectedWalletId={walletType}
              onChange={handleWalletChange}
              isOpen={isSelectOpen}
              setIsOpen={setIsSelectOpen}
            />
          )}
          <span className="text-xs text-gray-500">
            Agrega los datos de la cuenta para que sea mas facil en el momento de envio de dinero{' '}
          </span>
          {!isSelectOpen && walletType && <div className="flex flex-col gap-2 p-6">{renderFields()}</div>}
        </div>

        <div className={`flex w-full ${walletType ? 'justify-between' : 'justify-center'}`}>
          <ButtonBack onClick={() => setOpen(false)} isDark={isDark} className="!m-0" />
          {walletType && (
            <ButtonAuth
              disabled={!isDirty || !isValid}
              loading={loading}
              variant="primary"
              label={editMode ? 'Actualizar' : 'Agregar'}
              isDark={isDark}
              className="w-full max-w-[270px]"
            />
          )}
        </div>
      </form>
    </DialogContent>
  );
}
