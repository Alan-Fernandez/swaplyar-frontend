import { create } from 'zustand';
import { getPaymentPlatforms } from '@/actions/paymentAccounts/paymentPlatforms.action';
import { PaymentPlatformResponseDto } from '@/types/paymentPlatforms.types';

interface PaymentPlatformsStoreState {
  // Data
  platforms: PaymentPlatformResponseDto[] | null;
  
  // UI state
  isLoading: boolean;
  error: string | null;

  // Actions
  loadPlatforms: () => Promise<void>;
  ensurePlatformsLoaded: () => Promise<void>;
  getPlatformByCode: (code: string) => PaymentPlatformResponseDto | undefined;
  getPlatformById: (id: string) => PaymentPlatformResponseDto | undefined;
  
  // Utility
  setError: (error: string | null) => void;
  clearError: () => void;
  reset: () => void;
}

export const usePaymentPlatformsStore = create<PaymentPlatformsStoreState>(
  (set, get) => ({
    // Initial state
    platforms: null,
    isLoading: false,
    error: null,

    // Load platforms (force reload)
    loadPlatforms: async () => {
      set({ isLoading: true, error: null });
      try {
        const platforms = await getPaymentPlatforms();
        set({ platforms, isLoading: false });
      } catch (error) {
        console.error('Error loading payment platforms:', error);
        set({
          isLoading: false,
          error: 'Error al cargar plataformas de pago',
        });
        throw error;
      }
    },

    // Ensure platforms are loaded (lazy-load)
    ensurePlatformsLoaded: async () => {
      const { platforms } = get();
      if (platforms !== null) return; // Already loaded

      await get().loadPlatforms();
    },

    // Get platform by code
    getPlatformByCode: (code: string) => {
      const { platforms } = get();
      if (!platforms) return undefined;

      return platforms.find((p) => p.code === code);
    },

    // Get platform by ID
    getPlatformById: (id: string) => {
      const { platforms } = get();
      if (!platforms) return undefined;

      return platforms.find((p) => p.paymentPlatformId === id);
    },

    // Utility
    setError: (error) => set({ error }),
    clearError: () => set({ error: null }),
    reset: () => set({ platforms: null, isLoading: false, error: null }),
  })
);
