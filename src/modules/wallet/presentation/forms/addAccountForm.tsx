'use client';

import { useForm } from 'react-hook-form';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { useEffect, useState, useMemo } from 'react';
import clsx from 'clsx';
import { Button, LoaderSvg } from '@/src/modules/shared/presentation/components/ui/Button';
import ButtonBack from '@/src/modules/shared/presentation/components/ui/ButtonBack';
import { MappedWallet } from '@/src/modules/wallet/domain/types/wallets';
import { normalizeType } from '@/src/modules/user/application/utils/normalizeType';
import PaymentFields from './PaymentFields';
import CryptoFields from './cryptoFields';
import PixFields from './pixFields';
import BankFields from './bankFields';
import WalletTypeSelector from '../components/WalletTypeSelector';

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
  pix_value?: string;
  cpf?: string;
  accountType?: string;
  type?: string;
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
      bankName: detail.bankName,
      document_value: detail.documentValue,
      send_method_value: detail.sendMethodValue,
      currency: detail.currency,
      email: detail.emailAccount || detail.email,
      wallet: detail.wallet,
      network: detail.network,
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

  const getDefaultValues = () => {
    if (!editMode || !initialData) return undefined;
    const detail = initialData.details[0];
    if (!detail) return undefined;
    return {
      accountName: initialData.accountName,
      firstName: detail.firstName,
      lastName: detail.lastName,
      bankName: detail.bankName,
      document_value: detail.documentValue,
      send_method_value: detail.sendMethodValue,
      currency: detail.currency,
      email: detail.emailAccount || detail.email,
      wallet: detail.wallet,
      network: detail.network,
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

  useEffect(() => {
    if (editMode && initialData && isOpen) {
      const detail = initialData.details[0];
      const provider = detail?.virtualBankType || detail?.type;
      const normalizedType = normalizeType(initialData.type, provider, initialData.currency);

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
      reset(formDefaultValues);
    }
  }, [editMode, initialData, isOpen, setWalletType, reset, formDefaultValues]);

  useEffect(() => {
    if (!isOpen) {
      reset();
      setWalletType('');
    }
  }, [isOpen, reset, setWalletType]);

  // ✅ CAMBIO CLAVE: Eliminado DialogContent envolvente
  return (
    <div className={clsx('mx-auto flex h-min w-full flex-col rounded-2xl p-0 scrollbar-hide')}>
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
            Agrega los datos de la cuenta para que sea mas facil en el momento de envio de dinero
          </span>
          {!isSelectOpen && walletType && <div className="flex flex-col gap-4 p-0">{renderFields()}</div>}
        </div>

        <div className={`flex w-full ${walletType ? 'justify-between' : 'justify-center'}`}>
          <ButtonBack onClick={() => setOpen(false)} isDark={isDark} className="!m-0" />
          {walletType && (
            <Button
              type="submit"
              disabled={!isValid || loading}
              variant="action"
              size="responsive"
              className="w-full max-w-[300px]"
              loading={loading}
            >
              {editMode ? 'Actualizar' : 'Agregar'}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
