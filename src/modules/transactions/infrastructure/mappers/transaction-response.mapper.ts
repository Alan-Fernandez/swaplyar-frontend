import type { Transaction } from '@/src/modules/transactions/domain/types/transaction.types';
import type { TransactionData } from '@/src/modules/transactions/application/stores/transaction';
import { emptyNote } from '@/src/modules/transactions/domain/constants/transaction.initial-states';

type UnknownRecord = Record<string, unknown>;

const asRecord = (value: unknown): UnknownRecord =>
  value && typeof value === 'object' ? (value as UnknownRecord) : {};

const asString = (value: unknown, fallback = ''): string => (typeof value === 'string' ? value : fallback);

const asBoolean = (value: unknown, fallback = false): boolean => (typeof value === 'boolean' ? value : fallback);

const normalizeFinalStatus = (value: unknown): TransactionData['finalStatus'] => {
  const status = asString(value, 'pending');
  const allowed: TransactionData['finalStatus'][] = [
    'completed',
    'approved',
    'in_transit',
    'refund_in_transit',
    'pending',
    'review_payment',
    'modified',
    'discrepancy',
    'rejected',
    'cancelled',
    'canceled',
    'refunded',
  ];

  return allowed.includes(status as TransactionData['finalStatus'])
    ? (status as TransactionData['finalStatus'])
    : 'pending';
};

const inferProviderId = (account: UnknownRecord): string => {
  const paymentProvider = asRecord(account.paymentProvider);
  return asString(paymentProvider.paymentProviderId || paymentProvider.id);
};

const normalizeMethodType = (value: string): string => {
  if (value === 'virtual-bank') return 'virtual_bank';
  return value;
};

const buildSenderPaymentMethod = (senderAccount: UnknownRecord) => {
  const publicAccount = asRecord(senderAccount.publicAccount);
  const publicAccountType = asString(senderAccount.publicAccountType);

  return {
    id: asString(senderAccount.publicAccountId),
    platformId: inferProviderId(publicAccount),
    method: normalizeMethodType(publicAccountType),
    type: publicAccountType,
  };
};

const buildReceiverPaymentMethod = (financialAccounts: UnknownRecord) => {
  const referenceType = asString(financialAccounts.referenceType);

  return {
    id: asString(financialAccounts.referenceId),
    tipo:
      referenceType === 'crypto'
        ? 'Cripto'
        : referenceType === 'virtual-bank'
          ? 'Banco Virtual'
          : referenceType === 'bank'
            ? 'Banco'
            : 'Desconocido',
    method: normalizeMethodType(referenceType),
    currency: '',
    bankName: '',
    sendMethodKey: '',
    sendMethodValue: '',
    documentType: '',
    documentValue: '',
    cuenta: asString(financialAccounts.referenceId),
    documentTypeLegacy: '',
    documento: '',
    wallet: referenceType === 'crypto' ? asString(financialAccounts.referenceId) : '',
    red: '',
    email: '',
    codigoTransferencia: '',
    cpf: '',
    valor: '',
    plataformId: asString(financialAccounts.paymentPlatformId),
    platformId: asString(financialAccounts.paymentPlatformId),
    network: '',
    emailAccount: '',
    transferCode: '',
    pixValue: '',
  };
};

export const mapBackendTransaction = (rawTransaction: unknown): Transaction & TransactionData => {
  const transaction = asRecord(rawTransaction);
  const senderAccount = asRecord(transaction.senderAccount);
  const financialAccounts = asRecord(transaction.financialAccounts);
  const proofs = Array.isArray(transaction.proofsOfPayment) ? transaction.proofsOfPayment : [];
  const firstProof = asRecord(proofs[0]);
  const amount = asRecord(transaction.amount);
  const user = asRecord(senderAccount.user);

  return {
    id: asString(transaction.id),
    countryTransaction: asString(transaction.countryTransaction),
    message: asString(transaction.message),
    createdAt: asString(transaction.createdAt),
    createdBy: asString(user.email),
    finalStatus: normalizeFinalStatus(transaction.finalStatus),
    senderAccount: {
      id: asString(senderAccount.senderAccountId || senderAccount.id),
      firstName: asString(senderAccount.firstName),
      lastName: asString(senderAccount.lastName),
      createdBy: asString(user.email),
      phoneNumber: asString(senderAccount.phoneNumber),
      paymentMethod: buildSenderPaymentMethod(senderAccount),
    },
    receiverAccount: {
      id: asString(financialAccounts.financialAccountId || financialAccounts.id),
      firstName: '',
      lastName: '',
      paymentMethod: buildReceiverPaymentMethod(financialAccounts),
    },
    userId: asString(financialAccounts.userId) || null,
    proofOfPayment: {
      id: asString(firstProof.id),
      imgUrl: asString(firstProof.imgUrl),
      createAt: asString(firstProof.createdAt || firstProof.createAt),
    },
    proofsOfPayment: proofs.map((proof) => {
      const proofRecord = asRecord(proof);
      return {
        id: asString(proofRecord.id),
        imgUrl: asString(proofRecord.imgUrl),
        createAt: asString(proofRecord.createdAt || proofRecord.createAt),
      };
    }),
    amount: {
      id: asString(amount.id),
      amountSent: String(amount.amountSent ?? ''),
      currencySent: asString(amount.currencySent),
      amountReceived: String(amount.amountReceived ?? ''),
      currencyReceived: asString(amount.currencyReceived),
      received: asBoolean(amount.isReceived ?? amount.received),
    },
    regret_id: asString(asRecord(transaction.regret).id) || null,
    regret: transaction.regret ? (transaction.regret as Transaction['regret']) : null,
    note: transaction.note ? (transaction.note as NonNullable<Transaction['note']>) : emptyNote,
    isNoteVerified: asBoolean(transaction.isNoteVerified),
    noteVerificationExpiresAt: asString(transaction.noteVerificationExpiresAt),
    amountReceived: String(amount.amountReceived ?? ''),
    currencyReceived: asString(amount.currencyReceived),
    amountSent: String(amount.amountSent ?? ''),
    currencySent: asString(amount.currencySent),
  };
};

export const mapBackendTransactions = (rawTransactions: unknown): Array<Transaction & TransactionData> =>
  Array.isArray(rawTransactions) ? rawTransactions.map(mapBackendTransaction) : [];
