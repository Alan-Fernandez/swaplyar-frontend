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
import { MappedWallet } from '@/types/wallets';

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
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty, isValid },
    control,
    reset,
  } = useForm<AccountFormData>({ mode: 'onChange' });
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
  const availableWallets: MappedWallet[] = useMemo(() => [
    { id: 'bank', type: 'bank', accountName: 'Banco', currency: 'ARS', status: true, details: [{ type: 'bank' } as any] },
    { id: 'crypto', type: 'receiver_crypto', accountName: 'Crypto (USDT)', currency: 'USDT', status: true, details: [{ type: 'receiver_crypto' } as any] },
    { id: 'paypal', type: 'paypal', accountName: 'PayPal', currency: 'USD', status: true, details: [{ type: 'virtual_bank' } as any] },
    { id: 'pix', type: 'pix', accountName: 'PIX', currency: 'BRL', status: true, details: [{ type: 'pix' } as any] },
    { id: 'payoneerUSD', type: 'payoneer_usd', accountName: 'Payoneer USD', currency: 'USD', status: true, details: [{ type: 'virtual_bank' } as any] },
    { id: 'payoneerEUR', type: 'payoneer_eur', accountName: 'Payoneer EUR', currency: 'EUR', status: true, details: [{ type: 'virtual_bank' } as any] },
    { id: 'wiseUSD', type: 'wise_usd', accountName: 'Wise USD', currency: 'USD', status: true, details: [{ type: 'virtual_bank' } as any] },
    { id: 'wiseEUR', type: 'wise_eur', accountName: 'Wise EUR', currency: 'EUR', status: true, details: [{ type: 'virtual_bank' } as any] },
  ], []);

  const handleWalletChange = (walletId: string) => {
    if (walletId === 'none') {
      setWalletType('');
      return;
    }
    setWalletType(walletId);
  };

  const renderFields = () => {
    if (!walletType) return null;
    switch (walletType) {
      case 'paypal':
        return <PaymentFields register={register} errors={errors} currency="USD" type="paypal" />;
      case 'crypto':
      case 'receiver_crypto':
        return <CryptoFields register={register} errors={errors} control={control} />;
      case 'pix':
        return <PixFields register={register} errors={errors} />;
      case 'payoneerUSD':
        return <PaymentFields register={register} errors={errors} currency="USD" type="payoneer" />;
      case 'payoneerEUR':
        return <PaymentFields register={register} errors={errors} currency="EUR" type="payoneer" />;
      case 'wiseUSD':
        return <PaymentFields register={register} errors={errors} currency="USD" type="wise" />;
      case 'wiseEUR':
        return <PaymentFields register={register} errors={errors} currency="EUR" type="wise" />;
      case 'bank':
        return <BankFields register={register} errors={errors} />;
      default:
        return null;
    }
  };

  // Pre-llenar formulario en modo edición
  useEffect(() => {
    if (editMode && initialData && isOpen) {
      const detail = initialData.details[0];
      if (detail) {
        reset({
          // Campos comunes
          nombre: detail.firstName,
          apellido: detail.lastName,
          // Bank fields
          nombreBanco: detail.bankName,
          dni: detail.documentValue,
          cvu: detail.sendMethodValue,
          // Virtual bank fields
          correo: detail.emailAccount || detail.email,
          // Crypto fields
          wallet: detail.wallet,
          currency: detail.currency,
          red: detail.network,
          // PIX fields
          pix_key: detail.pixValue,
          cpf: detail.cpf?.toString(),
        });
        setWalletType(initialData.type);
      }
    }
  }, [editMode, initialData, isOpen, reset, setWalletType]);

  useEffect(() => {
    if (!isOpen && !editMode) {
      reset();
      setWalletType('');
    }
  }, [isOpen, reset, setWalletType, editMode]);

  return (
    <DialogContent
      className={clsx(
        'mx-auto flex w-full h-min max-w-md flex-col rounded-2xl !p-0 scrollbar-hide')}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="flex h-full flex-col gap-6 z-50">
        <h2 className="w-full text-center font-textFont text-custom-blue dark:text-custom-whiteD text-2xl xs-phone:text-4xl font-semibold">
          {editMode ? 'Editar cuentas' : 'Añadir cuentas'}
        </h2>

        <div className="flex flex-col gap-4">
          <WalletTypeSelector
            filteredWallets={availableWallets}
            selectedWalletId={walletType}
            onChange={handleWalletChange}
            isOpen={isSelectOpen}
            setIsOpen={setIsSelectOpen}
          />
          <span className='text-xs text-gray-500'>Agrega los datos de la cuenta para que sea mas facil en el momento de envio de dinero </span>
          {!isSelectOpen && walletType &&
            <div className='flex flex-col p-6 gap-2'>
              {renderFields()}
            </div>
          }
        </div>

        <div className={`flex w-full ${walletType ? 'justify-between' : 'justify-center'}`}>
          <ButtonBack
            onClick={() => setOpen(false)}
            isDark={isDark}
            className='!m-0'
          />
          {walletType &&
            <ButtonAuth
              disabled={!isDirty || !isValid}
              loading={loading}
              variant="primary"
              label={editMode ? 'Actualizar' : 'Agregar'}
              isDark={isDark}
              className='w-full max-w-[270px]'
            />
          }
        </div>
      </form>
    </DialogContent>
  );
}
