'use client';

import { Controller } from 'react-hook-form';
import CustomInput from '@/components/ui/Input/CustomInput';
import SelectRed from '@/components/request/form/inputs/SelectRed';
import { useState, useEffect } from 'react';

interface CryptoFieldsProps {
  register: any;
  errors: any;
  control: any;
  defaultValues?: {
    accountName?: string;
    firstName?: string;
    lastName?: string;
    wallet?: string;
    currency?: string;
    network?: string;
  };
}

const CryptoFields = ({ register, errors, control, defaultValues }: CryptoFieldsProps) => {
  const [selectedRed, setSelectedRed] = useState<{ value: string; label: string; image: JSX.Element } | null>(null);

  // Sincronizar el valor inicial con el defaultValue
  useEffect(() => {
    if (defaultValues?.network) {
      const networkMap: { [key: string]: { value: string; label: string } } = {
        'tron': { value: 'tron', label: 'Tron (TRC20)' },
        'arbitrum': { value: 'arbitrum', label: 'Arbitrum One' },
        'bnb': { value: 'bnb', label: 'BNB Chain (BEP-20)' },
        'optimism': { value: 'optimism', label: 'Optimism' }
      };
      
      const network = networkMap[defaultValues.network.toLowerCase()];
      if (network) {
        setSelectedRed({ ...network, image: <></> });
      }
    }
  }, [defaultValues?.network]);

  return (
    <>
      <CustomInput
        label="Nombre de la cuenta"
        type="text"
        name="accountName"
        register={register}
        validation={{ required: 'El nombre de la cuenta es obligatorio' }}
        error={errors.accountName?.message}
        placeholder="Nombre de la cuenta"
        defaultValue={defaultValues?.accountName || ''}
      />

      <CustomInput
        label="Dirección de billetera"
        type="text"
        name="wallet"
        register={register}
        validation={{ required: 'La dirección de billetera es obligatoria' }}
        error={errors.wallet?.message}
        placeholder="Dirección de billetera"
        defaultValue={defaultValues?.wallet || ''}
      />

      <div className="pb-10">
        <Controller
          name="network"
          control={control}
          rules={{ required: 'La red es obligatoria' }}
          defaultValue={defaultValues?.network?.toLowerCase() || ''}
          render={({ field }) => (
            <>
              <SelectRed
                selectedRed={selectedRed!}
                setSelectedRed={(option) => {
                  setSelectedRed(option!);
                  field.onChange(option!.value);
                }}
                errors={errors}
                blockAll={false}
              />
              <input type="hidden" {...field} />
            </>
          )}
        />
      </div>

      <input type="hidden" {...register('accountType')} value="receiver_crypto" />
      <input type="hidden" {...register('currency')} value="USDT" />
    </>
  );
};

export default CryptoFields;