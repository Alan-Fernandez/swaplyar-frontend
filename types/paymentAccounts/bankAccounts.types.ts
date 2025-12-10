/**
 * Bank Accounts - Cuentas bancarias
 */

import { User } from "../user";
import { PaymentProvidersDto } from "../paymentProviders.types";
import { CountryDto } from "../countries/countries.types";

export interface BankAccountDetailResponseDto {
  fieldKey: string; // Clave del campo
  fieldLabel: string; // Etiqueta del campo
  fieldValue: string; // Valor del campo
  isEncrypted: boolean; // Si está encriptado
}

export interface BankAccountResponseDto {
  bankAccountId: string; // UUID
  user: User; // Usuario propietario
  paymentProvider: PaymentProvidersDto; // Proveedor de pago completo
  country: CountryDto; // País completo
  countryId: string; // UUID del país
  holderName: string; // Nombre del titular
  documentType: string; // DNI, PASSPORT, CE, etc.
  documentValue: string; // Número de documento
  bankName: string; // Nombre del banco
  accountNumber: string; // Número de cuenta
  iban?: string | null; // IBAN (opcional)
  swift?: string | null; // Código SWIFT (opcional)
  currency: string; // ARS, USD, BRL, etc.
  ownerType: 'individual' | 'business'; // user o business
  isActive: boolean;
  details: BankAccountDetailResponseDto[]; // Array de detalles adicionales
  createdAt: string; // Timestamp ISO
  updatedAt: string; // Timestamp ISO
}

export interface CreateBankAccountRequest {
  paymentProviderId: string;
  countryId: string;
  holderName: string;
  documentType: string;
  documentValue: string;
  bankName: string;
  accountNumber: string;
  iban?: string;
  swift?: string;
  currency: string;
  ownerType: 'individual' | 'business';
  isActive?: boolean;
  details?: BankAccountDetailResponseDto[]; // Array de detalles adicionales
}
