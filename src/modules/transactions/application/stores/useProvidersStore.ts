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
  hasFetchedProviders: boolean;
  providersError: string | null;
  fetchProviders: (options?: { force?: boolean }) => Promise<BackendPaymentProvider[]>;
  getMinAmountForProvider: (providerCode: string) => number;
}

let fetchProvidersPromise: Promise<BackendPaymentProvider[]> | null = null;

export const useProvidersStore = create<ProvidersState>((set, get) => ({
  providers: [],
  isLoadingProviders: false,
  hasFetchedProviders: false,
  providersError: null,

  fetchProviders: async (options) => {
    const force = options?.force ?? false;
    const { isLoadingProviders, providers, hasFetchedProviders } = get();

    if (isLoadingProviders && fetchProvidersPromise) {
      return fetchProvidersPromise;
    }

    if (!force && hasFetchedProviders && providers.length > 0) {
      return providers;
    }

    set({ isLoadingProviders: true, providersError: null });

    fetchProvidersPromise = (async () => {
      try {
        const data = await getPaymentProviders();
        const activeProviders = data.filter((p) => p.isActive);
        set({
          providers: activeProviders,
          isLoadingProviders: false,
          hasFetchedProviders: true,
          providersError: null,
        });

        return activeProviders;
      } catch (error) {
        const message = error instanceof Error ? error.message : 'No se pudieron cargar los proveedores de pago.';

        console.error('Error fetching providers:', error);

        set((state) => ({
          providers: state.providers,
          isLoadingProviders: false,
          hasFetchedProviders: false,
          providersError: message,
        }));

        return get().providers;
      } finally {
        fetchProvidersPromise = null;
      }
    })();

    return fetchProvidersPromise;
  },

  getMinAmountForProvider: (providerCode: string) => {
    return PROVIDER_BUSINESS_RULES[providerCode]?.minAmount || 10;
  },
}));
