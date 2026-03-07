export interface Regret {
  id: string;
  description: string;
  email: string;
  last_name: string;
  phone_number: string;
}

export interface PaymentMethodSender {
  id: string;
  platformId: string;
  method: string;
  type?: string;
}

export interface PaymentMethodReceiver {
  id: string;
  platformId: string;
  method: string;
  currency: string;
  bankName: string;
  sendMethodKey: string;
  sendMethodValue: string;
  documentType: string;
  documentValue: string;
  type?: string;
  cpf: string;
  pixValue?: string;
  wallet?: string;
  network?: string;
  emailAccount?: string;
  transferCode?: string;
}

export interface SenderAccount {
  id: string;
  firstName: string;
  lastName: string;
  createdBy: string | null;
  phoneNumber: string;
  paymentMethod?: PaymentMethodSender;
}

export interface ReceiverAccount {
  id: string;
  paymentMethod: PaymentMethodReceiver;
}

export interface ProofOfPayment {
  id: string;
  imgUrl: string;
  createAt: string;
}

export interface Amount {
  id: string;
  amountSent: string;
  currencySent: string;
  amountReceived: string;
  currencyReceived: string;
  received: boolean;
}

export interface Note {
  note_id: string;
  img_url: string;
  message: string;
  createdAt: string;
}

// Renombramos TransactionV2 a Transaction (Clean Code)
export interface Transaction {
  id: string;
  countryTransaction: string;
  message: string;
  createdAt: string;
  createdBy: string;
  finalStatus: string;
  senderAccount: SenderAccount;
  receiverAccount: ReceiverAccount;
  userId: string | null;
  proofOfPayment: ProofOfPayment;
  amount: Amount;
  regret_id?: string | null;
  regret?: Regret | null;
  note?: Note;
  isNoteVerified: boolean;
  noteVerificationExpiresAt: string;
  amountReceived: string;
  currencyReceived: string;
  amountSent: string;
  currencySent: string;
}

export interface TransactionResponse {
  meta: {
    totalPages: number;
    page: number;
    perPage: number;
    totalTransactions: number;
  };
  data: Transaction[];
}
