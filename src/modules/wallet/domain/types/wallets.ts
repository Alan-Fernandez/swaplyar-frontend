// Enum para tipos de pago
export enum PaymentType {
  BANK = 'bank',
  WISE = 'wise',
  PIX = 'pix',
  PAYONEER = 'payoneer',
  RECEIVER_CRYPTO = 'receiver_crypto',
  VIRTUAL_BANK = 'virtual_bank',
  PAYPAL = 'paypal',
}

// Enum para tipos de moneda
export enum Currency {
  ARS = 'ARS',
  USD = 'USD',
  BRL = 'BRL',
  USDT = 'USDT',
}

// Enum para tipos de documento
export enum DocumentType {
  DNI = 'DNI',
  PASSPORT = 'PASSPORT',
  CE = 'CE',
}

// Enum para redes de criptomonedas
export enum CryptoNetwork {
  TRC20 = 'TRC20',
  ERC20 = 'ERC20',
  BSC = 'BSC',
}

// Interface para el método de pago
export interface PaymentMethod {
  id: string;
  platformId: string;
  method: string;
  currency?: string;
  // Bank fields
  bankName?: string;
  sendMethodKey?: string;
  sendMethodValue?: string;
  documentType?: string;
  documentValue?: string;
  // Virtual bank fields (PayPal, Wise, Payoneer)
  emailAccount?: string;
  transferCode?: number;
  // PIX fields
  pixId?: string;
  pixKey?: string;
  pixValue?: string;
  cpf?: string;
  // Crypto fields
  wallet?: string;
  network?: string;
  iban?: string;
  bic?: string;
}

// Interface para la cuenta financiera
export interface FinancialAccount {
  id: string;
  firstName: string;
  lastName: string;
  paymentMethod: PaymentMethod;
}

// Interface para la cuenta de usuario
export interface UserAccount {
  accountId: string;
  accountName: string;
  createdAt: string;
  updatedAt: string;
  status: boolean;
  userId: string;
}

// Interface base para wallet (respuesta real del backend)
export interface Wallet {
  accountName: string;
  financialAccount: FinancialAccount;
  userAccount: UserAccount;
}

// Interface para wallet después del mapeo (usado internamente en la app)
export interface MappedWallet {
  id: string;
  type: string;
  accountName: string;
  currency: string;
  status: boolean;
  details: AccountDetails[];
}

// Interface para el array de wallets (respuesta del backend)
export interface WalletsResponse {
  wallets: Wallet[];
}

// Legacy interfaces para mantener compatibilidad (deprecated)
export interface AccountDetails {
  detailId?: string;
  currency?: Currency;
  bank_name?: string;
  send_method_key?: string;
  send_method_value?: string;
  document_type?: DocumentType;
  document_value?: string;
  iban?: string;
  bic?: string;
  email?: string;
  emailAccount?: string;
  firstName?: string;
  lastName?: string;
  transfer_code?: number;
  wise_id?: string;
  pix_key?: string;
  pixKey?: string;
  pix_value?: string;
  pixValue?: string;
  cpf?: string;
  receiver_crypto?: string;
  network?: CryptoNetwork;
  wallet?: string;
  userAccount?: UserAccount;
  type?: PaymentType;
  virtualBankType?: string | null; // 'wise', 'paypal', 'payoneer', etc.
  bankName?: string;
  sendMethodKey?: string;
  sendMethodValue?: string;
  documentType?: string;
  documentValue?: string;
}
