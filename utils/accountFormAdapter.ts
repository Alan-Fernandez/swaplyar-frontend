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
  if (formData.bankName || formData.accountNumber) {
    return 'bank';
  }

  // Si tiene campos de email o virtual bank
  if (formData.emailAccount || formData.accountAlias) {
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
  // Combinar firstName y lastName en holderName
  const holderName = `${formData.firstName || formData.nombre || ''} ${formData.lastName || formData.apellido || ''}`.trim();
  
  return {
    paymentProviderId: formData.paymentProviderId || '',
    countryId: formData.countryId || '',
    holderName,
    documentType: formData.documentType || 'DNI',
    documentValue: formData.documentValue || '',
    bankName: formData.bankName || '',
    accountNumber: formData.accountNumber || '',
    currency: formData.currency || 'ARS',
    ownerType: formData.ownerType || 'individual',
    isActive: formData.isActive !== undefined ? formData.isActive : true,
    iban: formData.iban || '',
    swift: formData.swift || '',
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
    emailAccount: formData.emailAccount || '',
    accountAlias: formData.accountAlias || '',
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

/**
 * Función unificada para procesar datos de formulario según el tipo de cuenta
 * Útil para eliminar duplicación en create/update
 */
export function processAccountFormData(
  formData: AccountFormData,
  accountType: 'bank' | 'virtual_bank' | 'crypto'
): CreateBankAccountRequest | CreateVirtualBankAccountRequest | CreateCryptoAccountRequest {
  switch (accountType) {
    case 'bank':
      return convertFormDataToBankRequest(formData);
    case 'virtual_bank':
      return convertFormDataToVirtualBankRequest(formData);
    case 'crypto':
      return convertFormDataToCryptoRequest(formData);
    default:
      throw new Error(`Tipo de cuenta no soportado: ${accountType}`);
  }
}

/**
 * Extrae valores por defecto de un PaymentAccount para pre-llenar el formulario de edición
 */
export function getAccountDefaultValues(account: any): Partial<AccountFormData> {
  const base = {
    paymentProviderId: account.details.paymentProvider?.paymentProviderId || '',
    accountName: account.accountName || '',
  };

  switch (account.accountType) {
    case 'bank': {
      const details = account.details as any;
      return {
        ...base,
        countryId: details.countryId,
        firstName: details.holderName?.split(' ')[0] || '',
        lastName: details.holderName?.split(' ').slice(1).join(' ') || '',
        documentValue: details.documentValue,
        documentType: details.documentType,
        bankName: details.bankName,
        accountNumber: details.accountNumber,
        currency: details.currency || account.currency,
        iban: details.iban,
        swift: details.swift,
      };
    }
    case 'virtual_bank': {
      const details = account.details as any;
      return {
        ...base,
        emailAccount: details.emailAccount,
        accountAlias: details.accountAlias,
        currency: details.currency || account.currency,
      };
    }
    case 'crypto': {
      const details = account.details as any;
      return {
        ...base,
        cryptoNetworkId: details.cryptoNetwork?.cryptoNetworkId || '',
        wallet: details.walletAddress,
        tagOrMemo: details.tagOrMemo,
      };
    }
    default:
      return base;
  }
}
