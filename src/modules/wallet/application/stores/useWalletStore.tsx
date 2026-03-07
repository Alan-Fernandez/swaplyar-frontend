import { create } from 'zustand';
import {
  getMyWalletAccounts,
  createWalletAccount,
  deleteWalletAccount,
} from '@/src/modules/wallet/infrastructure/api/virtualWallets.action';
import { mapWalletFromApi } from '@/src/modules/wallet/infrastructure/mappers/mapWalletFromApi';
import {
  detectarTipoPixKey,
  getTaxIdentificationType,
  getTransferIdentificationType,
} from '@/src/modules/wallet/domain/validators/validationUtils';
import { MappedWallet } from '@/src/modules/wallet/domain/types/wallets';

interface WalletStoreState {
  wallets: MappedWallet[];
  selectedWallet: MappedWallet | null;
  isLoading: boolean;
  error?: string | null;
  // Pagination state (visual only, used by components)
  currentPage: number;
  perPage: number;
  // Favorites state (stored in localStorage)
  favoriteWallets: Set<string>;
  // Actions
  setSelectedWallet: (wallet: MappedWallet | null) => void;
  clearSelectedWallet: () => void;
  fetchAndSetWallets: (token: string) => Promise<void>;
  addWallet: (wallet: MappedWallet) => void;
  deleteWallet: (walletId: string) => void;
  updateWallet: (walletId: string, updatedWallet: Partial<MappedWallet>) => void;
  setError: (error: string | null) => void;
  createWallet: (formData: any, walletType: string | null, token: string) => Promise<void>;
  removeWallet: (walletId: string, token: string) => Promise<void>;
  // Pagination actions
  setCurrentPage: (page: number) => void;
  setPerPage: (perPage: number) => void;
  // Favorites actions
  toggleFavorite: (walletId: string) => void;
  isFavorite: (walletId: string) => boolean;
  loadFavoritesFromStorage: () => void;
}

const FAVORITES_STORAGE_KEY = 'wallet_favorites';

const loadFavoritesFromLocalStorage = (): Set<string> => {
  if (typeof window === 'undefined') return new Set();
  try {
    const stored = localStorage.getItem(FAVORITES_STORAGE_KEY);
    return stored ? new Set(JSON.parse(stored)) : new Set();
  } catch {
    return new Set();
  }
};

const saveFavoritesToLocalStorage = (favorites: Set<string>) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(Array.from(favorites)));
  } catch (error) {
    console.error('Error saving favorites to localStorage:', error);
  }
};

const useWalletStore = create<WalletStoreState>((set, get) => ({
  wallets: [],
  selectedWallet: null,
  isLoading: false,
  error: null,
  currentPage: 1,
  perPage: 5,
  favoriteWallets: new Set(),

  setSelectedWallet: (wallet) => set({ selectedWallet: wallet }),
  clearSelectedWallet: () => set({ selectedWallet: null }),
  setError: (error) => set({ error }),

  setCurrentPage: (page) => set({ currentPage: page }),
  setPerPage: (perPage) => set({ perPage, currentPage: 1 }),

  loadFavoritesFromStorage: () => {
    const favorites = loadFavoritesFromLocalStorage();
    set({ favoriteWallets: favorites });
  },

  toggleFavorite: (walletId: string) => {
    const { favoriteWallets } = get();
    const newFavorites = new Set(favoriteWallets);

    if (newFavorites.has(walletId)) {
      newFavorites.delete(walletId);
    } else {
      newFavorites.add(walletId);
    }

    saveFavoritesToLocalStorage(newFavorites);
    set({ favoriteWallets: newFavorites });
  },

  isFavorite: (walletId: string) => {
    return get().favoriteWallets.has(walletId);
  },

  addWallet: (wallet) =>
    set((state) => ({
      wallets: [...state.wallets, wallet],
    })),

  deleteWallet: (walletId) =>
    set((state) => ({
      wallets: state.wallets.filter((w) => w.id !== walletId),
    })),

  updateWallet: (walletId, updatedWallet) =>
    set((state) => ({
      wallets: state.wallets.map((w) => (w.id === walletId ? { ...w, ...updatedWallet } : w)),
    })),

  fetchAndSetWallets: async (token: string) => {
    set({ isLoading: true, error: null });
    try {
      const rawResponse = await getMyWalletAccounts(token);

      if (!Array.isArray(rawResponse)) {
        console.error('La respuesta de la API no es un array:', rawResponse);
        set({ wallets: [], isLoading: false, currentPage: 1 });
        return;
      }

      const mapped = rawResponse.map(mapWalletFromApi).filter((wallet): wallet is MappedWallet => wallet !== null);

      set({
        wallets: mapped,
        isLoading: false,
        currentPage: 1,
      });
    } catch (error) {
      console.error('ERROR en fetchAndSetWallets:', error);
      set({ isLoading: false, error: 'Failed to fetch wallets' });
    }
  },

  createWallet: async (formData: any, walletType: string | null, token: string) => {
    set({ isLoading: true, error: null });

    const extractVirtualBankType = (type: string) => {
      const lower = type.toLowerCase();
      if (lower.startsWith('wise')) return 'wise';
      if (lower.startsWith('payoneer')) return 'payoneer';
      if (lower.startsWith('paypal')) return 'paypal';
      return '';
    };

    const extractCurrency = (type: string) => {
      const lower = type.toLowerCase();
      if (lower.endsWith('eur')) return 'EUR';
      if (lower.endsWith('ars')) return 'ARS';
      return 'USD';
    };

    try {
      let payload: any = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        accountName: formData.accountName,
      };

      switch (walletType) {
        case 'bank':
          payload.platformId = 'bank';
          payload.method = 'bank';
          payload.bank = {
            currency: formData.currency || 'ARS',
            bankName: formData.bankName,
            sendMethodKey: getTransferIdentificationType(formData.send_method_value),
            sendMethodValue: formData.send_method_value,
            documentType: getTaxIdentificationType(formData.document_value),
            documentValue: formData.document_value,
          };
          break;

        case 'pix':
          payload.platformId = 'pix';
          payload.method = 'pix';
          payload.pix = {
            pixId: formData.pix_id,
            pixKey: detectarTipoPixKey(formData.pix_value),
            pixValue: formData.pix_value,
            cpf: formData.cpf,
          };
          break;

        case 'crypto':
        case 'receiver_crypto':
          payload.platformId = 'receiver_crypto';
          payload.method = 'receiver-crypto';
          payload.receiverCrypto = {
            currency: formData.currency,
            network: formData.network,
            wallet: formData.wallet,
          };
          break;

        case 'paypal':
        case 'payoneerUSD':
        case 'payoneerEUR':
        case 'wiseUSD':
        case 'wiseEUR':
          payload.platformId = 'virtual_bank';
          payload.method = 'virtual-bank';
          payload.type = extractVirtualBankType(walletType);
          payload.virtualBank = {
            currency: extractCurrency(walletType),
            emailAccount: formData.email,
          };
          break;

        default:
          console.error('Tipo de cuenta no manejado:', walletType);
          set({ isLoading: false, error: 'Tipo de cuenta no válido' });
          return;
      }

      console.log('Payload final a enviar:', payload);

      await createWalletAccount(payload, token);

      // Refrescar la lista completa desde el backend
      await get().fetchAndSetWallets(token);

      set({ isLoading: false });
    } catch (error) {
      console.error('Error al agregar la cuenta:', error);
      set({ isLoading: false, error: 'Error al crear la wallet' });
      throw error;
    }
  },

  removeWallet: async (userAccountId: string, token: string) => {
    set({ isLoading: true, error: null });

    // Guardar estado anterior para rollback
    const previousWallets = get().wallets;

    // Optimistic update
    const filtered = get().wallets.filter((w) => w.id !== userAccountId);

    set({
      wallets: filtered,
    });

    try {
      await deleteWalletAccount(userAccountId, token);
      set({ isLoading: false });
    } catch (error) {
      console.error('Error al eliminar wallet:', error);
      // Rollback en caso de error
      set({
        wallets: previousWallets,
        isLoading: false,
        error: 'Error al eliminar la wallet',
      });
      throw error;
    }
  },
}));

export default useWalletStore;
