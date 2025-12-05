import { create } from 'zustand';
import { getPaymentProviders } from '@/actions/paymentAccounts/paymentProviders.action';
import { PaymentProvidersDto } from '@/types/paymentProviders.types';

interface PaymentProvidersStoreState {
  // Data
  providers: PaymentProvidersDto[] | null;
  
  // UI state
  isLoading: boolean;
  error: string | null;

  // Actions
  loadProviders: () => Promise<void>;
  ensureProvidersLoaded: () => Promise<void>;
  getProvidersByPlatformCode: (platformCode: string) => PaymentProvidersDto[];
  getProviderById: (providerId: string) => PaymentProvidersDto | undefined;
  
  // Utility
  setError: (error: string | null) => void;
  clearError: () => void;
  reset: () => void;
}

export const usePaymentProvidersStore = create<PaymentProvidersStoreState>(
  (set, get) => ({
    // Initial state
    providers: null,
    isLoading: false,
    error: null,

    // Load providers (force reload)
    loadProviders: async () => {
      set({ isLoading: true, error: null });
      try {
        const providers = await getPaymentProviders();
        set({ providers, isLoading: false });
      } catch (error) {
        console.error('Error loading payment providers:', error);
        set({
          isLoading: false,
          error: 'Error al cargar proveedores de pago',
        });
        throw error;
      }
    },

    // Ensure providers are loaded (lazy-load)
    ensureProvidersLoaded: async () => {
      const { providers } = get();
      if (providers !== null) return; // Already loaded

      await get().loadProviders();
    },

    // Get providers filtered by platform code
    getProvidersByPlatformCode: (platformCode: string) => {
      const { providers } = get();
      if (!providers) return [];

      return providers.filter((p) => p.paymentPlatform.code === platformCode);
    },

    // Get provider by ID
    getProviderById: (providerId: string) => {
      const { providers } = get();
      if (!providers) return undefined;

      return providers.find((p) => p.paymentProviderId === providerId);
    },

    // Utility
    setError: (error) => set({ error }),
    clearError: () => set({ error: null }),
    reset: () => set({ providers: null, isLoading: false, error: null }),
  })
);
