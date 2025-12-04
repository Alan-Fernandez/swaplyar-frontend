/**
 * Bank Accounts - Cuentas bancarias
 */

export interface BankAccountDetailResponseDto {
  fieldKey: string; // Clave del campo
  fieldLabel: string; // Etiqueta del campo
  fieldValue: string; // Valor del campo
  isEncrypted: boolean; // Si está encriptado
}

export interface BankAccountResponseDto {
  bankAccountId: string; // UUID
  userId: string; // UUID del usuario propietario
  paymentProviderId: string; // UUID del proveedor de pago usado
  countryCode: string; // Código de país (ARG, BRA, etc.)
  holderName: string; // Nombre del titular
  documentType: string; // DNI, PASSPORT, CE, etc.
  documentValue: string; // Número de documento
  bankName: string; // Nombre del banco
  accountNumber: string; // Número de cuenta
  iban?: string; // IBAN (opcional)
  swift?: string; // Código SWIFT (opcional)
  currency: string; // ARS, USD, BRL, etc.
  ownerType: 'user' | 'business'; // Por defecto 'user'
  isActive: boolean;
  createdAt: string; // Timestamp ISO
  createdById: string; // Usuario que creó la cuenta
  details: BankAccountDetailResponseDto[]; // Array de detalles adicionales
}

export interface CreateBankAccountRequest {
  paymentProviderId: string;
  countryCode: string;
  holderName: string;
  documentType: string;
  documentValue: string;
  bankName: string;
  accountNumber: string;
  iban?: string;
  swift?: string;
  currency: string;
  details?: Array<{ fieldKey: string; fieldValue: string }>;
}
