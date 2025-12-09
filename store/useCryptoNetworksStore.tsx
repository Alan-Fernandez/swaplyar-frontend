import { create } from 'zustand';
import { getCryptoNetworks } from '@/actions/paymentAccounts/cryptoNetworks.action';
import { CryptoNetworkDto } from '@/types/paymentAccounts/cryptoNetworks/cryptoNetworks.types';

interface CryptoNetworksStoreState {
  // Data
  networks: CryptoNetworkDto[] | null;
  
  // UI state
  isLoading: boolean;
  error: string | null;

  // Actions
  loadNetworks: (token: string) => Promise<void>;
  ensureNetworksLoaded: (token: string) => Promise<void>;
  getNetworkByCode: (code: string) => CryptoNetworkDto | undefined;
  getNetworkById: (networkId: string) => CryptoNetworkDto | undefined;
  getActiveNetworks: () => CryptoNetworkDto[];
  
  // Utility
  setError: (error: string | null) => void;
  clearError: () => void;
  reset: () => void;
}

export const useCryptoNetworksStore = create<CryptoNetworksStoreState>(
  (set, get) => ({
    // Initial state
    networks: null,
    isLoading: false,
    error: null,

    // Load networks (force reload)
    loadNetworks: async (token) => {
      set({ isLoading: true, error: null });
      try {
        const networks = await getCryptoNetworks(token);
        set({ networks, isLoading: false });
      } catch (error) {
        console.error('Error loading crypto networks:', error);
        set({
          isLoading: false,
          error: 'Error al cargar redes de criptomonedas',
        });
        throw error;
      }
    },

    // Ensure networks are loaded (lazy-load)
    ensureNetworksLoaded: async (token: string) => {
      const { networks } = get();
      if (networks !== null) return; // Already loaded

      await get().loadNetworks(token);
    },

    // Get network by code (e.g., 'tron', 'arbitrum', 'bnb')
    getNetworkByCode: (code: string) => {
      const { networks } = get();
      if (!networks) return undefined;

      return networks.find((n) => n.code.toLowerCase() === code.toLowerCase());
    },

    // Get network by ID
    getNetworkById: (networkId: string) => {
      const { networks } = get();
      if (!networks) return undefined;

      return networks.find((n) => n.cryptoNetworkId === networkId);
    },

    // Get only active networks
    getActiveNetworks: () => {
      const { networks } = get();
      if (!networks) return [];

      return networks.filter((n) => n.isActive);
    },

    // Utility
    setError: (error) => set({ error }),
    clearError: () => set({ error: null }),
    reset: () => set({ networks: null, isLoading: false, error: null }),
  })
);
