import { create } from 'zustand';
import { getPaymentPlatforms } from '@/actions/paymentAccounts/paymentPlatforms.action';
import { getPaymentProviders } from '@/actions/paymentAccounts/paymentProviders.action';
import { getCountries } from '@/actions/countries/countries.action';
import {
  getMyBankAccounts,
  createBankAccount,
  deleteBankAccount,
  updateBankAccount,
} from '@/actions/paymentAccounts/bankAccounts.action';
import {
  getMyVirtualBankAccounts,
  createVirtualBankAccount,
  deleteVirtualBankAccount,
  updateVirtualBankAccount,
} from '@/actions/paymentAccounts/virtualBankAccounts.action';
import {
  getMyCryptoAccounts,
  createCryptoAccount,
  deleteCryptoAccount,
  updateCryptoAccount,
} from '@/actions/paymentAccounts/cryptoAccounts.action';
import type {
  PaymentPlatformResponseDto,
  PaymentProvidersDto,
  BankAccountResponseDto,
  VirtualBankAccountResponseDto,
  CryptoAccountResponseDto,
  PaymentAccount,
  CreateBankAccountRequest,
  CreateVirtualBankAccountRequest,
  CreateCryptoAccountRequest,
} from '@/types/paymentAccounts';
import type { CountryResponseDto } from '@/types/countries';

interface PaymentAccountsStoreState {
  // Data bases - lazy loaded
  paymentPlatforms: PaymentPlatformResponseDto[] | null;
  paymentProviders: PaymentProvidersDto[] | null;
  countries: CountryResponseDto[] | null;

  // User accounts
  bankAccounts: BankAccountResponseDto[];
  virtualBankAccounts: VirtualBankAccountResponseDto[];
  cryptoAccounts: CryptoAccountResponseDto[];

  // UI state
  isLoading: boolean;
  error: string | null;

  // Pagination and favorites
  currentPage: number;
  perPage: number;
  favoriteAccounts: Set<string>;

  // Actions - lazy load (cargar solo cuando se necesite)
  ensurePaymentPlatformsLoaded: () => Promise<void>;
  ensurePaymentProvidersLoaded: () => Promise<void>;
  ensureCountriesLoaded: () => Promise<void>;

  // Fetch user accounts
  fetchUserBankAccounts: (token: string) => Promise<void>;
  fetchUserVirtualBankAccounts: (token: string) => Promise<void>;
  fetchUserCryptoAccounts: (token: string) => Promise<void>;
  fetchAllUserAccounts: (token: string) => Promise<void>;

  // CRUD operations
  createBank: (data: CreateBankAccountRequest, token: string) => Promise<void>;
  createVirtualBank: (
    data: CreateVirtualBankAccountRequest,
    token: string
  ) => Promise<void>;
  createCrypto: (data: CreateCryptoAccountRequest, token: string) => Promise<void>;

  updateBank: (
    accountId: string,
    data: Partial<CreateBankAccountRequest>,
    token: string
  ) => Promise<void>;
  updateVirtualBank: (
    accountId: string,
    data: Partial<CreateVirtualBankAccountRequest>,
    token: string
  ) => Promise<void>;
  updateCrypto: (
    accountId: string,
    data: Partial<CreateCryptoAccountRequest>,
    token: string
  ) => Promise<void>;

  deleteBank: (accountId: string, token: string) => Promise<void>;
  deleteVirtualBank: (accountId: string, token: string) => Promise<void>;
  deleteCrypto: (accountId: string, token: string) => Promise<void>;

  // Pagination
  setCurrentPage: (page: number) => void;
  setPerPage: (perPage: number) => void;

  // Favorites
  toggleFavorite: (accountId: string) => void;
  isFavorite: (accountId: string) => boolean;
  loadFavoritesFromStorage: () => void;

  // Utility
  setError: (error: string | null) => void;
  clearError: () => void;

  // Get all accounts as unified PaymentAccount[]
  getAllAccounts: () => PaymentAccount[];
}

const FAVORITES_STORAGE_KEY = 'payment_accounts_favorites';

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

export const usePaymentAccountsStore = create<PaymentAccountsStoreState>(
  (set, get) => ({
    // Initial state
    paymentPlatforms: null,
    paymentProviders: null,
    countries: null,
    bankAccounts: [],
    virtualBankAccounts: [],
    cryptoAccounts: [],
    isLoading: false,
    error: null,
    currentPage: 1,
    perPage: 5,
    favoriteAccounts: new Set(),

    // ========== LAZY LOAD METHODS ==========

    ensurePaymentPlatformsLoaded: async () => {
      const { paymentPlatforms } = get();
      if (paymentPlatforms !== null) return; // Ya está cargado

      set({ isLoading: true, error: null });
      try {
        const platforms = await getPaymentPlatforms();
        set({ paymentPlatforms: platforms, isLoading: false });
      } catch (error) {
        console.error('Error loading payment platforms:', error);
        set({
          isLoading: false,
          error: 'Error al cargar plataformas de pago',
        });
        throw error;
      }
    },

    ensurePaymentProvidersLoaded: async () => {
      const { paymentProviders } = get();
      if (paymentProviders !== null) return; // Ya está cargado

      set({ isLoading: true, error: null });
      try {
        const providers = await getPaymentProviders();
        set({ paymentProviders: providers, isLoading: false });
      } catch (error) {
        console.error('Error loading payment providers:', error);
        set({
          isLoading: false,
          error: 'Error al cargar proveedores de pago',
        });
        throw error;
      }
    },

    ensureCountriesLoaded: async () => {
      const { countries } = get();
      if (countries !== null) return; // Ya está cargado

      set({ isLoading: true, error: null });
      try {
        const countriesList = await getCountries();
        set({ countries: countriesList, isLoading: false });
      } catch (error) {
        console.error('Error loading countries:', error);
        set({
          isLoading: false,
          error: 'Error al cargar países',
        });
        throw error;
      }
    },

    // ========== FETCH USER ACCOUNTS ==========

    fetchUserBankAccounts: async (token: string) => {
      set({ isLoading: true, error: null });
      try {
        const accounts = await getMyBankAccounts(token);
        set({ bankAccounts: accounts, isLoading: false });
      } catch (error) {
        console.error('Error fetching bank accounts:', error);
        set({
          isLoading: false,
          error: 'Error al cargar cuentas bancarias',
        });
        throw error;
      }
    },

    fetchUserVirtualBankAccounts: async (token: string) => {
      set({ isLoading: true, error: null });
      try {
        const accounts = await getMyVirtualBankAccounts(token);
        set({ virtualBankAccounts: accounts, isLoading: false });
      } catch (error) {
        console.error('Error fetching virtual bank accounts:', error);
        set({
          isLoading: false,
          error: 'Error al cargar cuentas virtuales',
        });
        throw error;
      }
    },

    fetchUserCryptoAccounts: async (token: string) => {
      set({ isLoading: true, error: null });
      try {
        const accounts = await getMyCryptoAccounts(token);
        set({ cryptoAccounts: accounts, isLoading: false });
      } catch (error) {
        console.error('Error fetching crypto accounts:', error);
        set({
          isLoading: false,
          error: 'Error al cargar cuentas de criptomonedas',
        });
        throw error;
      }
    },

    fetchAllUserAccounts: async (token: string) => {
      set({ isLoading: true, error: null });
      try {
        const [bankAccts, virtualAccts, cryptoAccts] = await Promise.all([
          getMyBankAccounts(token),
          getMyVirtualBankAccounts(token),
          getMyCryptoAccounts(token),
        ]);

        set({
          bankAccounts: bankAccts,
          virtualBankAccounts: virtualAccts,
          cryptoAccounts: cryptoAccts,
          isLoading: false,
          currentPage: 1,
        });
      } catch (error) {
        console.error('Error fetching all user accounts:', error);
        set({
          isLoading: false,
          error: 'Error al cargar cuentas de pago',
        });
        throw error;
      }
    },

    // ========== CREATE OPERATIONS ==========

    createBank: async (data: CreateBankAccountRequest, token: string) => {
      set({ isLoading: true, error: null });
      try {
        const account = await createBankAccount(data, token);
        set((state) => ({
          bankAccounts: [...state.bankAccounts, account],
          isLoading: false,
        }));
      } catch (error) {
        console.error('Error creating bank account:', error);
        set({
          isLoading: false,
          error: 'Error al crear cuenta bancaria',
        });
        throw error;
      }
    },

    createVirtualBank: async (
      data: CreateVirtualBankAccountRequest,
      token: string
    ) => {
      set({ isLoading: true, error: null });
      try {
        const account = await createVirtualBankAccount(data, token);
        set((state) => ({
          virtualBankAccounts: [...state.virtualBankAccounts, account],
          isLoading: false,
        }));
      } catch (error) {
        console.error('Error creating virtual bank account:', error);
        set({
          isLoading: false,
          error: 'Error al crear cuenta virtual',
        });
        throw error;
      }
    },

    createCrypto: async (data: CreateCryptoAccountRequest, token: string) => {
      set({ isLoading: true, error: null });
      try {
        const account = await createCryptoAccount(data, token);
        set((state) => ({
          cryptoAccounts: [...state.cryptoAccounts, account],
          isLoading: false,
        }));
      } catch (error) {
        console.error('Error creating crypto account:', error);
        set({
          isLoading: false,
          error: 'Error al crear cuenta de criptomonedas',
        });
        throw error;
      }
    },

    // ========== UPDATE OPERATIONS ==========

    updateBank: async (
      accountId: string,
      data: Partial<CreateBankAccountRequest>,
      token: string
    ) => {
      set({ isLoading: true, error: null });
      try {
        const updated = await updateBankAccount(accountId, data, token);
        set((state) => ({
          bankAccounts: state.bankAccounts.map((acc) =>
            acc.bankAccountId === accountId ? updated : acc
          ),
          isLoading: false,
        }));
      } catch (error) {
        console.error('Error updating bank account:', error);
        set({
          isLoading: false,
          error: 'Error al actualizar cuenta bancaria',
        });
        throw error;
      }
    },

    updateVirtualBank: async (
      accountId: string,
      data: Partial<CreateVirtualBankAccountRequest>,
      token: string
    ) => {
      set({ isLoading: true, error: null });
      try {
        const updated = await updateVirtualBankAccount(accountId, data, token);
        set((state) => ({
          virtualBankAccounts: state.virtualBankAccounts.map((acc) =>
            acc.virtualBankAccountId === accountId ? updated : acc
          ),
          isLoading: false,
        }));
      } catch (error) {
        console.error('Error updating virtual bank account:', error);
        set({
          isLoading: false,
          error: 'Error al actualizar cuenta virtual',
        });
        throw error;
      }
    },

    updateCrypto: async (
      accountId: string,
      data: Partial<CreateCryptoAccountRequest>,
      token: string
    ) => {
      set({ isLoading: true, error: null });
      try {
        const updated = await updateCryptoAccount(accountId, data, token);
        set((state) => ({
          cryptoAccounts: state.cryptoAccounts.map((acc) =>
            acc.cryptoAccountId === accountId ? updated : acc
          ),
          isLoading: false,
        }));
      } catch (error) {
        console.error('Error updating crypto account:', error);
        set({
          isLoading: false,
          error: 'Error al actualizar cuenta de criptomonedas',
        });
        throw error;
      }
    },

    // ========== DELETE OPERATIONS ==========

    deleteBank: async (accountId: string, token: string) => {
      const previousAccounts = get().bankAccounts;
      set((state) => ({
        bankAccounts: state.bankAccounts.filter(
          (acc) => acc.bankAccountId !== accountId
        ),
      }));

      try {
        await deleteBankAccount(accountId, token);
      } catch (error) {
        console.error('Error deleting bank account:', error);
        set({
          bankAccounts: previousAccounts,
          error: 'Error al eliminar cuenta bancaria',
        });
        throw error;
      }
    },

    deleteVirtualBank: async (accountId: string, token: string) => {
      const previousAccounts = get().virtualBankAccounts;
      set((state) => ({
        virtualBankAccounts: state.virtualBankAccounts.filter(
          (acc) => acc.virtualBankAccountId !== accountId
        ),
      }));

      try {
        await deleteVirtualBankAccount(accountId, token);
      } catch (error) {
        console.error('Error deleting virtual bank account:', error);
        set({
          virtualBankAccounts: previousAccounts,
          error: 'Error al eliminar cuenta virtual',
        });
        throw error;
      }
    },

    deleteCrypto: async (accountId: string, token: string) => {
      const previousAccounts = get().cryptoAccounts;
      set((state) => ({
        cryptoAccounts: state.cryptoAccounts.filter(
          (acc) => acc.cryptoAccountId !== accountId
        ),
      }));

      try {
        await deleteCryptoAccount(accountId, token);
      } catch (error) {
        console.error('Error deleting crypto account:', error);
        set({
          cryptoAccounts: previousAccounts,
          error: 'Error al eliminar cuenta de criptomonedas',
        });
        throw error;
      }
    },

    // ========== PAGINATION ==========

    setCurrentPage: (page) => set({ currentPage: page }),
    setPerPage: (perPage) => set({ perPage, currentPage: 1 }),

    // ========== FAVORITES ==========

    loadFavoritesFromStorage: () => {
      const favorites = loadFavoritesFromLocalStorage();
      set({ favoriteAccounts: favorites });
    },

    toggleFavorite: (accountId: string) => {
      const { favoriteAccounts } = get();
      const newFavorites = new Set(favoriteAccounts);

      if (newFavorites.has(accountId)) {
        newFavorites.delete(accountId);
      } else {
        newFavorites.add(accountId);
      }

      saveFavoritesToLocalStorage(newFavorites);
      set({ favoriteAccounts: newFavorites });
    },

    isFavorite: (accountId: string) => {
      return get().favoriteAccounts.has(accountId);
    },

    // ========== UTILITY ==========

    setError: (error) => set({ error }),
    clearError: () => set({ error: null }),

    // ========== HELPERS ==========

    getAllAccounts: (): PaymentAccount[] => {
      const { bankAccounts, virtualBankAccounts, cryptoAccounts } = get();

      const enriched: PaymentAccount[] = [
        ...bankAccounts.map((acc) => ({
          id: acc.bankAccountId,
          accountType: 'bank' as const,
          accountName: acc.holderName,
          currency: acc.currency,
          status: acc.isActive,
          isActive: acc.isActive,
          createdAt: acc.createdAt,
          details: acc,
        })),
        ...virtualBankAccounts.map((acc) => ({
          id: acc.virtualBankAccountId,
          accountType: 'virtual_bank' as const,
          accountName: acc.accountAlias || acc.emailAccount,
          currency: acc.currency || 'USD',
          status: acc.isActive,
          isActive: acc.isActive,
          providerName: acc.paymentProvider.name,
          createdAt: acc.createdAt,
          details: acc,
        })),
        ...cryptoAccounts.map((acc) => ({
          id: acc.cryptoAccountId,
          accountType: 'crypto' as const,
          accountName: acc.cryptoNetwork.name,
          currency: acc.cryptoNetwork.code,
          status: acc.isActive,
          isActive: acc.isActive,
          providerName: acc.paymentProvider.name,
          createdAt: acc.createdAt,
          details: acc,
        })),
      ];

      return enriched;
    },
  })
);
