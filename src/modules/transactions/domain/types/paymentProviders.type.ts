export interface BackendCurrency {
  currencyId: string;
  code: string;
  name: string;
  symbol: string;
}

export interface BackendPaymentProvider {
  id: string;
  name: string;
  code: string; 
  logoUrl: string;
  logoDarkUrl: string;
  supportedCurrencies: BackendCurrency[];
  isActive: boolean;
}