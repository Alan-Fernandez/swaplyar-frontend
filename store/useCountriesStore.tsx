import { create } from 'zustand';
import { getCountries } from '@/actions/countries/countries.action';
import type { CountryResponseDto } from '@/types/countries';

interface CountriesStoreState {
  // Data
  countries: CountryResponseDto[] | null;
  
  // UI state
  isLoading: boolean;
  error: string | null;

  // Actions
  loadCountries: (token: string) => Promise<void>;
  ensureCountriesLoaded: (token: string) => Promise<void>;
  getCountryById: (id: string) => CountryResponseDto | undefined;
  getCountryByCode: (code: string) => CountryResponseDto | undefined;
  getCountriesByCurrency: (currency: string) => CountryResponseDto[];
  
  // Utility
  setError: (error: string | null) => void;
  clearError: () => void;
  reset: () => void;
}

export const useCountriesStore = create<CountriesStoreState>(
  (set, get) => ({
    // Initial state
    countries: null,
    isLoading: false,
    error: null,

    // Load countries (force reload)
    loadCountries: async (token: string) => {
      set({ isLoading: true, error: null });
      try {
        const countries = await getCountries(token);
        set({ countries, isLoading: false });
      } catch (error) {
        console.error('Error loading countries:', error);
        set({
          isLoading: false,
          error: 'Error al cargar países',
        });
        throw error;
      }
    },

    // Ensure countries are loaded (lazy-load)
    ensureCountriesLoaded: async (token: string) => {
      const { countries } = get();
      if (countries !== null) return; // Already loaded

      await get().loadCountries(token);
    },

    // Get country by ID
    getCountryById: (id: string) => {
      const { countries } = get();
      if (!countries) return undefined;

      return countries.find((c) => c.country_id === id);
    },

    // Get country by code
    getCountryByCode: (code: string) => {
      const { countries } = get();
      if (!countries) return undefined;

      return countries.find((c) => c.code === code);
    },

    // Get countries by currency
    getCountriesByCurrency: (currency: string) => {
      const { countries } = get();
      if (!countries) return [];

      return countries.filter((c) => c.currency_default === currency);
    },

    // Utility
    setError: (error) => set({ error }),
    clearError: () => set({ error: null }),
    reset: () => set({ countries: null, isLoading: false, error: null }),
  })
);
