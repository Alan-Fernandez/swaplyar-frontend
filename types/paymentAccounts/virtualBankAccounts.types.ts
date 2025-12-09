/**
 * Virtual Bank Accounts - PayPal, Wise, Payoneer, etc.
 */

import type { PaymentProvidersDto } from '../paymentProviders.types';
import { User } from '../user';

export interface VirtualBankAccountResponseDto {
  virtualBankAccountId: string; // UUID
  user: User; // Usuario propietario
  paymentProvider: PaymentProvidersDto; // Objeto del proveedor
  emailAccount: string; // Email de la cuenta
  accountAlias?: string; // Alias de la cuenta (opcional)
  currency?: string; // Código de moneda (opcional)
  ownerType: 'individual' | 'business'; // Por defecto 'individual'
  isActive: boolean;
  createdAt: string; // Timestamp ISO
}

export interface CreateVirtualBankAccountRequest {
  paymentProviderId: string;
  emailAccount: string;
  accountAlias?: string;
  currency?: string;
}
