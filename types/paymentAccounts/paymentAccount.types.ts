/**
 * Unified Payment Account - Para usar en la UI
 */

import type { BankAccountResponseDto } from './bankAccounts.types';
import type { VirtualBankAccountResponseDto } from './virtualBankAccounts.types';
import type { CryptoAccountResponseDto } from './cryptoAccounts.types';

export type PaymentAccountDetails =
  | BankAccountResponseDto
  | VirtualBankAccountResponseDto
  | CryptoAccountResponseDto;

export interface PaymentAccount {
  id: string; // UUID unificado
  accountType: 'bank' | 'virtual_bank' | 'crypto'; // Discriminador
  accountName: string; // Nombre de la cuenta
  currency: string; // Moneda
  status: boolean; // Estado activo/inactivo
  isActive: boolean;
  providerName?: string; // Nombre del proveedor (para virtual/crypto)
  createdAt: string;
  details: PaymentAccountDetails; // Datos específicos según tipo
}
