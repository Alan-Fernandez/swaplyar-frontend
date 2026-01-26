import { create } from 'zustand';
import auth from '@/src/modules/auth/auth';
import { getTransactionById } from '@/actions/transactions/transactions.action';
import { getRegretById } from '@/actions/repentance/repentanceForm.action';
import { TransactionV2, emptyTransactionV2 } from '@/data/types/transactions/transactionsType';
import { RegretTypeSingle, emptyRegret } from '@/data/types/transactions/regretsType';

interface TransactionStoreState {
  
  trans: TransactionV2;
  regretCancel: RegretTypeSingle;
  
  
  isLoading: boolean;
  status: string;

  // Actions
  fetchTransaction: (transId: string) => Promise<void>;
  fetchRegret: (regretId: string) => Promise<void>;
  setStatus: (status: string) => void;
}

export const useTransactionStore = create<TransactionStoreState>((set) => ({
  trans: emptyTransactionV2,
  regretCancel: emptyRegret,
  isLoading: true,
  status: 'pending',

  fetchTransaction: async (transId) => {
    set({ isLoading: true });
    try {
      const session = await auth();
      if (!session?.accessToken) {
        console.warn('No session token found');
        return;
      }
      
      const token = session.accessToken;
      
      const trans = await getTransactionById(transId, token);
      
      if (trans) {
        set({ 
          trans,
          status: trans.finalStatus || trans.finalStatus || 'pending' 
        });
      }
    } catch (error) {
      console.error('Error fetching transaction:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  fetchRegret: async (idRegret: string) => {
    if (!idRegret) return;
    try {
      const { regret } = await getRegretById(idRegret);
      if (regret) {
        set({ regretCancel: regret });
      }
    } catch (error) {
      console.error('Error al obtener el rechazo:', error);
    }
  },

  setStatus: (status) => {
    set({ status });
  },
}));