'use client';

import { useEffect, useState } from 'react';
import { usePaymentAccountsStore } from '@/store/usePaymentAccountsStore';
import type { PaymentProvidersDto } from '@/types/paymentAccounts';

/**
 * Hook para usar Payment Accounts en formularios
 * Maneja lazy-loading de plataformas, proveedores y países
 */
export function usePaymentAccountsForm() {
  const store = usePaymentAccountsStore();
  const [isLoadingData, setIsLoadingData] = useState(false);

  // Cargar datos base (plataformas, proveedores, países)
  useEffect(() => {
    const loadAllData = async () => {
      setIsLoadingData(true);
      try {
        await Promise.all([
          store.ensurePaymentPlatformsLoaded(),
          store.ensurePaymentProvidersLoaded(),
          store.ensureCountriesLoaded(),
        ]);
      } catch (error) {
        console.error('Error cargando datos de pago:', error);
      } finally {
        setIsLoadingData(false);
      }
    };

    loadAllData();
  }, [store]);

  // Obtener proveedores para un tipo específico
  const getProvidersForType = (accountType: string): PaymentProvidersDto[] => {
    if (!store.paymentProviders) return [];

    const typeMap: Record<string, string> = {
      'bank': 'bank',
      'virtual_bank': 'virtual_bank',
      'crypto': 'crypto',
    };

    const platformCode = typeMap[accountType];
    if (!platformCode) return [];

    return store.paymentProviders.filter((p) =>
      p.paymentPlatform.code === platformCode
    );
  };

  return {
    paymentPlatforms: store.paymentPlatforms,
    paymentProviders: store.paymentProviders,
    countries: store.countries,
    isLoadingData,
    getProvidersForType,
    ensurePaymentPlatformsLoaded: store.ensurePaymentPlatformsLoaded,
    ensurePaymentProvidersLoaded: store.ensurePaymentProvidersLoaded,
    ensureCountriesLoaded: store.ensureCountriesLoaded,
  };
}
