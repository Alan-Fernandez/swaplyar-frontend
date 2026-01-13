import { getRegretById } from '@/actions/repentance/repentanceForm.action';
import { getNoteById } from '@/actions/transactions/notes.action';
import {
  getStatusTransactionAdmin,
  getTransactionById,
  postStatusInAdmin,
} from '@/actions/transactions/transactions.action';
import auth from '@/auth';
import { RegretTypeSingle, emptyRegret } from '@/data/types/transactions/regretsType';
import { Note, TransactionV2, emptyTransactionV2, emptyNote } from '@/data/types/transactions/transactionsType';
import { convertTransactionState, getComponentStatesFromStatus } from '@/data/mappers/transactionStatesConverser';
import { create } from 'zustand';

interface TransactionState {
  trans: TransactionV2;
  noteEdit: Note;
  regretCancel: RegretTypeSingle;
  isLoading: boolean;
  transIdAdmin: string;
  status: string;
  componentStates: {
    aprooveReject: 'stop' | 'accepted' | 'canceled' | null;
    confirmTransButton: boolean | null;
    discrepancySection: boolean | null;
    transferRealized: boolean;
  };

  hasFetchedStatus: boolean;

  selected: 'stop' | 'accepted' | 'canceled' | null;

  fetchTransaction: (transId: string) => Promise<void>;

  fetchRegret: (regretId: string) => Promise<void>;
  setComponentStates: (key: keyof TransactionState['componentStates'], value: any) => void;
  setStatus: (status: string) => void;
  updateTransactionStatusFromStore: (transId: string, trans: any) => Promise<void>;
  setSelected: (selected: 'stop' | 'accepted' | 'canceled' | null) => void;
  updateStatusFromComponents: () => void;
  getStatusClient: (transId: string, trans: any) => Promise<void>;
  setHasFetchedStatus: (value: boolean) => void;
}

export const useTransactionStore = create<TransactionState>((set, get) => ({
  trans: emptyTransactionV2,
  noteEdit: emptyNote,
  regretCancel: emptyRegret,
  isLoading: true,
  transIdAdmin: '',
  status: 'pending',

  componentStates: {
    aprooveReject: null,
    confirmTransButton: null,
    discrepancySection: null,
    transferRealized: false,
  },
  selected: null,
  hasFetchedStatus: false,
  setHasFetchedStatus: (value: boolean) => set({ hasFetchedStatus: value }),

  fetchTransaction: async (transId) => {
    set({ isLoading: true });
    const session = await auth();
    if (!session?.accessToken) return;
    const token = session?.accessToken;
    try {
      const trans = await getTransactionById(transId, token);
      const existOnAdmin: any = await getStatusTransactionAdmin(transId);
      if (trans) {
        if (existOnAdmin?.success) {
          const stat = convertTransactionState(existOnAdmin.data?.status);
          const comps = getComponentStatesFromStatus(existOnAdmin.data?.status);
          const idAdminTrans = existOnAdmin.data?.transaction_admin_id;
          set({ status: stat, componentStates: comps, transIdAdmin: idAdminTrans });
        } else {
          postStatusInAdmin(transId, '1', token);
        }
        set({ trans });
      }
    } catch (error) {
      console.error('Error fetching transactions:', error);
    } finally {
      set({ isLoading: false });
    }
  },
  updateTransactionStatusFromStore: async (transId, trans) => {
    const { status } = get();

    if (!status || !trans) {
      console.warn('⚠️ Estado no definido, cancelando actualización.');
      return;
    }
    try {
      const session = await auth();
      if (!session?.accessToken) return;
      const token = session?.accessToken;
      const trans = await getTransactionById(transId, token);

      if (trans?.finalStatus) {
        set({ status: trans.finalStatus });
      } else {
        console.warn('⚠️ No se recibió un nuevo estado en la respuesta.');
      }
    } catch (error) {
      console.error('❌ Error al actualizar el estado desde el store:', error);
    }
  },
  getStatusClient: async (transId, trans) => {
    if (!trans) {
      throw new Error('error');
    }
    try {
      const response = await getStatusTransactionAdmin(transId);

      if (response?.data?.status) {
        set({ status: response?.data?.status });
      } else {
        console.warn('⚠️ No se recibió un nuevo estado en la respuesta.');
      }
    } catch (error) {
      console.error('❌ Error al actualizar el estado desde el store:', error);
    }
  },

  fetchRegret: async (idRegret: string) => {
    try {
      const { regret } = await getRegretById(idRegret);
      if (regret) {
        set({ regretCancel: regret });
      }
    } catch (error) {
      console.error('Error al obtener el rechazo:', error);
    }
  },

  setComponentStates: (key, value) => {
    set((state) => ({
      componentStates: { ...state.componentStates, [key]: value },
    }));
    get().updateStatusFromComponents();
  },

  updateStatusFromComponents: () => {
    const { componentStates, setStatus } = get();
    let newStatus = 'pending';

    if (componentStates.aprooveReject === 'canceled') {
      newStatus = 'canceled';
    }

    if (componentStates.aprooveReject === 'stop' && componentStates.discrepancySection) {
      newStatus = 'discrepancy';
    } else if (componentStates.aprooveReject === 'stop' && !componentStates.discrepancySection) {
      newStatus = 'review_payment';
    } else if (
      componentStates.aprooveReject === 'accepted' &&
      !componentStates.discrepancySection &&
      !componentStates.transferRealized
    ) {
      newStatus = 'in_transit';
    } else if (
      componentStates.aprooveReject === 'accepted' &&
      !componentStates.discrepancySection &&
      componentStates.transferRealized
    ) {
      newStatus = 'completed';
    }

    setStatus(newStatus);
  },

  setStatus: (status) => {
    set({ status });
  },

  setSelected: (selected) => set({ selected }),
}));
