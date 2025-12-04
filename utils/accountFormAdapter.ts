'use client';

import type {
  CreateBankAccountRequest,
  CreateVirtualBankAccountRequest,
  CreateCryptoAccountRequest,
} from '@/types/paymentAccounts';
import type { AccountFormData } from '@/types/forms';

/**
 * Adaptador para convertir datos del formulario AddAccountForm
 * al nuevo sistema de Payment Accounts
 *
 * No maneja lógica de store - solo convierte datos.
 * El store se maneja en el componente que lo consume.
 */

/**
 * Detecta el tipo de cuenta basado en los datos del formulario
 * Útil cuando el tipo no viene explícitamente del selector
 */
export function detectAccountType(
  formData: AccountFormData
): 'bank' | 'virtual_bank' | 'crypto' | null {
  // Si tiene campos bancarios específicos
  if (formData.bankName || formData.nombreBanco || formData.accountNumber) {
    return 'bank';
  }

  // Si tiene campos de email o virtual bank
  if (formData.email || formData.correo || formData.emailAccount) {
    return 'virtual_bank';
  }

  // Si tiene campos de criptomoneda
  if (formData.wallet || formData.walletAddress || formData.cryptoNetworkId) {
    return 'crypto';
  }

  return null;
}

/**
 * Convierte AccountFormData a CreateBankAccountRequest
 */
export function convertFormDataToBankRequest(
  formData: AccountFormData
): CreateBankAccountRequest {
  return {
    paymentProviderId: formData.paymentProviderId || '',
    countryCode: formData.countryCode || 'ARG',
    holderName: `${formData.nombre || ''} ${formData.apellido || ''}`.trim(),
    documentType: formData.documentType || 'DNI',
    documentValue: formData.dni || formData.document_value || '',
    bankName: formData.nombreBanco || formData.bankName || '',
    accountNumber: formData.numeroCuenta || formData.accountNumber || '',
    currency: formData.currency || 'ARS',
    iban: formData.iban,
    swift: formData.swift,
    details: Array.isArray(formData.details)
      ? formData.details
      : undefined,
  };
}

/**
 * Convierte AccountFormData a CreateVirtualBankAccountRequest
 */
export function convertFormDataToVirtualBankRequest(
  formData: AccountFormData
): CreateVirtualBankAccountRequest {
  return {
    paymentProviderId: formData.paymentProviderId || '',
    emailAccount: formData.correo || formData.email || formData.emailAccount || '',
    accountAlias: formData.accountName || formData.nombre,
    currency: formData.currency,
  };
}

/**
 * Convierte AccountFormData a CreateCryptoAccountRequest
 */
export function convertFormDataToCryptoRequest(
  formData: AccountFormData
): CreateCryptoAccountRequest {
  return {
    paymentProviderId: formData.paymentProviderId || '',
    cryptoNetworkId: formData.cryptoNetworkId || formData.network || '',
    walletAddress: formData.wallet || formData.walletAddress || '',
    tagOrMemo: formData.tagOrMemo,
  };
}
