export interface BackendCurrency {
  currencyId: string;
  code: string;
  name: string;
  symbol: string;
}

export interface BackendPaymentPlatform {
  paymentPlatformId: string;
  code: string;
  title: string;
}

// 1. Definimos la forma de cada tipo de cuenta del Admin
export interface VirtualBankAccount {
  emailAccount?: string | null;
  accountAlias?: string | null;
  virtualBankAccountId?: string | null;
}

export interface CryptoAccount {
  walletAddress?: string | null;
  networkName?: string | null;
  cryptoAccountId?: string | null;
}

export interface BankAccount {
  cbu?: string | null;
  alias?: string | null;
  accountNumber?: string | null;
  bankAccountId?: string | null;
}

// 2. Actualizamos tu interfaz principal
export interface BackendPaymentProvider {
  id: string;
  name: string;
  code: string;
  logoUrl: string;
  logoDarkUrl: string;
  paymentPlatform?: BackendPaymentPlatform | null;
  supportedCurrencies: BackendCurrency[]; // Asumo que esta ya la tienes definida
  isActive: boolean;
  paymentProviderId: string;
  // 👇 ¡Aquí conectamos las nuevas propiedades!
  virtualBankAccounts?: VirtualBankAccount[];
  cryptoAccounts?: CryptoAccount[];
  bankAccounts?: BankAccount[];
}
