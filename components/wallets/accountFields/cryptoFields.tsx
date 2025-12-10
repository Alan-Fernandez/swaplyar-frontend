'use client';

import { Controller } from 'react-hook-form';
import CustomInput from '@/components/ui/Input/CustomInput';
import SelectRed from '@/components/request/form/inputs/SelectRed';
import { useState, useEffect, useMemo } from 'react';
import { useCryptoNetworksStore } from '@/store/useCryptoNetworksStore';
import { fallbackCryptoNetworks, getCryptoNetworkIcon } from '@/utils/cryptoNetworksFallback';
import { useSession } from 'next-auth/react';

interface CryptoFieldsProps {
  register: any;
  errors: any;
  control: any;
  defaultValues?: {
    accountName?: string;
    wallet?: string;
    tagOrMemo?: string;
    cryptoNetworkId?: string;
  };
}

const CryptoFields = ({ register, errors, control, defaultValues }: CryptoFieldsProps) => {
  const [selectedRed, setSelectedRed] = useState<{ value: string; label: string; image: JSX.Element } | null>(null);
    const { data: session } = useSession();
  
  // Store para redes de criptomonedas
  const { networks, ensureNetworksLoaded, getNetworkByCode } = useCryptoNetworksStore();

  // Lazy load networks
  useEffect(() => {
    if (session?.accessToken) {
      ensureNetworksLoaded(session.accessToken).catch((err) => {
        console.warn('Failed to load crypto networks, using fallback:', err);
      });
    }
  }, [ensureNetworksLoaded, session?.accessToken]);

  // Sincronizar el valor inicial con el defaultValue usando el store
  useEffect(() => {
    if (defaultValues?.cryptoNetworkId && networks) {
      // Buscar por ID
      const network = networks.find(n => n.cryptoNetworkId === defaultValues.cryptoNetworkId);
      
      if (network) {
        setSelectedRed({
          value: network.code.toLowerCase(),
          label: network.title,
          image: getCryptoNetworkIcon(network.code),
        });
      }
    } else if (defaultValues?.cryptoNetworkId) {
      // Fallback: buscar en fallbackCryptoNetworks
      const network = fallbackCryptoNetworks.find(n => n.cryptoNetworkId === defaultValues.cryptoNetworkId);
      
      if (network) {
        setSelectedRed({
          value: network.code.toLowerCase(),
          label: network.title,
          image: getCryptoNetworkIcon(network.code),
        });
      }
    }
  }, [defaultValues?.cryptoNetworkId, networks]);

  return (
    <>
      <CustomInput
        label="Nombre de la cuenta"
        type="text"
        name="tagOrMemo"
        register={register}
        validation={{ required: 'El nombre de la cuenta es obligatorio' }}
        error={errors.tagOrMemo?.message}
        placeholder="Nombre de la cuenta"
        defaultValue={defaultValues?.accountName}
      />

      <CustomInput
        label="Dirección de billetera"
        type="text"
        name="wallet"
        register={register}
        validation={{ required: 'La dirección de billetera es obligatoria' }}
        error={errors.wallet?.message}
        placeholder="Dirección de billetera"
        defaultValue={defaultValues?.wallet}
      />

      <div className="pb-10">
        <Controller
          name="cryptoNetworkId"
          control={control}
          rules={{ required: 'La red es obligatoria' }}
          defaultValue={defaultValues?.cryptoNetworkId || ""}
          render={({ field }) => (
            <>
              <SelectRed
                selectedRed={selectedRed!}
                setSelectedRed={(option) => {
                  if (!option) return;
                  setSelectedRed(option);
                  
                  // Buscar el cryptoNetworkId correspondiente al code
                  const networkCode = option.value;
                  let network = networks ? getNetworkByCode(networkCode) : null;
                  
                  if (!network) {
                    // Usar fallback
                    network = fallbackCryptoNetworks.find(n => n.code.toLowerCase() === networkCode);
                  }
                  
                  // Guardar el cryptoNetworkId (UUID) en el form
                  if (network) {
                    field.onChange(network.cryptoNetworkId);
                  }
                }}
                errors={errors}
                blockAll={false}
                token={session?.accessToken}
              />
              <input type="hidden" {...field} />
            </>
          )}
        />
      </div>
    </>
  );
};

export default CryptoFields;
