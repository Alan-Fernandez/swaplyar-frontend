import { create } from 'zustand';
import { getPaymentProviders } from '../../infrastructure/actions/paymentProviders.action';
import { BackendPaymentProvider } from '../../domain/types/paymentProviders.type';

const PROVIDER_BUSINESS_RULES: Record<string, { minAmount: number }> = {
  payoneer: { minAmount: 50 },
  paypal: { minAmount: 10 },
  bank: { minAmount: 10 },
  pix: { minAmount: 10 },
};

interface ProvidersState {
  providers: BackendPaymentProvider[];
  isLoadingProviders: boolean;
  fetchProviders: () => Promise<void>;
  getMinAmountForProvider: (providerCode: string) => number;
}

export const useProvidersStore = create<ProvidersState>((set, get) => ({
  providers: [],
  isLoadingProviders: false,

  fetchProviders: async () => {
    set({ isLoadingProviders: true });
    const data = await getPaymentProviders();
    set({ providers: data.filter((p) => p.isActive), isLoadingProviders: false });
  },

  getMinAmountForProvider: (providerCode: string) => {
    return PROVIDER_BUSINESS_RULES[providerCode]?.minAmount || 10;
  },
}));
