/**
 * Virtual Bank Accounts - PayPal, Wise, Payoneer, etc.
 */

import type { PaymentProvidersDto } from '../paymentProviders.types';

export interface VirtualBankAccountResponseDto {
  virtualBankAccountId: string; // UUID
  user: {
    userId: string;
    email: string;
  };
  paymentProvider: PaymentProvidersDto; // Objeto del proveedor
  emailAccount: string; // Email de la cuenta
  accountAlias?: string; // Alias de la cuenta (opcional)
  currency?: string; // Código de moneda (opcional)
  ownerType: 'user' | 'business'; // Por defecto 'user'
  isActive: boolean;
  createdAt: string; // Timestamp ISO
}

export interface CreateVirtualBankAccountRequest {
  paymentProviderId: string;
  emailAccount: string;
  accountAlias?: string;
  currency?: string;
}
