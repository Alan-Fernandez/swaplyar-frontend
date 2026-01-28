import { create } from 'zustand';
import { getSession } from 'next-auth/react'; // 👈 Necesitamos esto para el token

import { Transaction, Regret } from '../../domain/types/transaction.types';
import { emptyTransaction } from '../../domain/constants/transaction.initial-states';
import { getTransactionById } from '../../infrastructure/actions/transactions.action';
// import { getRegretById } from '../../infrastructure/actions/repentance.action'; // Descomentar cuando exista

interface TransactionStoreState {
  trans: Transaction;
  regretCancel: Regret | null;
  isLoading: boolean;
  status: string;

  // Actions
  fetchTransaction: (transId: string) => Promise<void>;
  fetchRegret: (regretId: string) => Promise<void>;
  setStatus: (status: string) => void;
}

export const useTransactionStore = create<TransactionStoreState>((set) => ({
  trans: emptyTransaction,
  regretCancel: null,
  isLoading: true,
  status: '',

  fetchTransaction: async (transId: string) => {
    try {
        set({ isLoading: true });

        // 1. Obtenemos la sesión "al vuelo" para sacar el token
        const session = await getSession();
        const token = (session as any)?.accessToken as string | undefined;

        if (!token) {
            console.error("No authentication token found in store");
            return;
        }

        // 2. Ahora sí pasamos los DOS parámetros requeridos
        const result = await getTransactionById(transId, token); 

        if (result) {
            set({ trans: result });
        }
        
        console.log("Transaction fetched:", result);
    } catch (error) {
        console.error("Error fetching transaction in store:", error);
    } finally {
        set({ isLoading: false });
    }
  },

  fetchRegret: async (regretId: string) => {
     set({ isLoading: true });
     try {
        // Mismo patrón para regrets si necesita token
        // const session = await getSession();
        // const token = (session as any)?.accessToken;
        // const data = await getRegretById(regretId, token);
        // set({ regretCancel: data });
     } catch (error) {
         console.error(error);
     } finally {
         set({ isLoading: false });
     }
  },

  setStatus: (status: string) => set({ status }),
}));