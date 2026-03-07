import { Note, Transaction, TransactionResponse } from '../types/transaction.types';
import { TransactionArray, TransactionTypeSingle } from '../types/legacy-transaction.types';

export const emptyTransactionResponse: TransactionResponse = {
  meta: {
    totalPages: 0,
    page: 0,
    perPage: 0,
    totalTransactions: 0,
  },
  data: [],
};

export const emptyNote: Note = {
  note_id: '',
  img_url: '',
  message: '',
  createdAt: '',
};

export const emptyTransaction: Transaction = {
  id: '',
  countryTransaction: '',
  message: '',
  createdAt: '',
  createdBy: '',
  finalStatus: '',
  senderAccount: {
    id: '',
    firstName: '',
    lastName: '',
    phoneNumber: '',
    createdBy: null,
  },
  receiverAccount: {
    id: '',
    paymentMethod: {
      id: '',
      platformId: '',
      method: '',
      currency: '',
      bankName: '',
      sendMethodKey: '',
      sendMethodValue: '',
      documentType: '',
      documentValue: '',
      cpf: '',
      pixValue: '',
      wallet: '',
      network: '',
      emailAccount: '',
      transferCode: '',
    },
  },
  userId: null,
  proofOfPayment: {
    id: '',
    imgUrl: '',
    createAt: '',
  },
  amount: {
    id: '',
    amountSent: '',
    currencySent: '',
    amountReceived: '',
    currencyReceived: '',
    received: false,
  },
  regret: null,
  note: emptyNote,
  isNoteVerified: false,
  noteVerificationExpiresAt: '',
  amountReceived: '',
  currencyReceived: '',
  amountSent: '',
  currencySent: '',
};

// --- LEGACY CONSTANTS ---

export const emptyLegacyTransactionArray: TransactionArray = {
  meta: {
    totalPages: 0,
    page: 0,
    perPage: 0,
  },
  data: [],
};

export const emptyLegacyTransaction: TransactionTypeSingle = {
  transaction: {
    transaction_id: '',
    sender_accounts_id: '',
    receiver_accounts_id: '',
    country_transaction: '',
    message: '',
    created_at: '',
    user_id: null,
    status: '',
    idAdmin: null,
    regret_id: null,
    note_id: null,
  },
  sender: {
    first_name: '',
    last_name: '',
    identification: '',
    phone_number: '',
    email: '',
    payment_method_id: '',
  },
  receiver: {
    first_name: '',
    last_name: '',
    payment_method_id: '',
  },
  payment_method: {
    sender: {
      value: '',
      details: {
        email_account: '',
        transfer_code: '',
      },
    },
    receiver: {
      value: '',
      details: {
        bank_name: '',
        sender_method_key: '',
        sender_method_value: '',
        document_type: '',
        document_value: '',
      },
    },
  },
  amounts: {
    sent: {
      amount: '',
      currency: '',
    },
    received: {
      amount: '',
      currency: '',
    },
  },
  status: '',
  proof_of_payment: {
    img_transaction: '',
  },
};
