export interface ExchangeRate {
  blue: {
    value_buy: number;
  };
}

export interface System {
  id: string;
  name: string;
  logo: string;
  logoDark: string;
  isDisabled: boolean;
  coin: string;
  paymentMethod: string;
  coinSign: string;
  originalProviderId?: string;
  originalPaymentPlatformId?: string;
}

export type FormValues = {
  Nombre: string;
  Apellido: string;
  email: string;
  message: string;
};

export type RequestSearch = {
  transactionId: string;
  lastNameRequest: string;
};
