/**
 * Crypto Accounts - Criptodivisas
 */

import type { PaymentProvidersDto } from '../paymentProviders.types';

export interface CryptoNetworkDto {
  cryptoNetworkId: string;
  code: string; // 'arbitrum', 'bnb', 'tron', 'TRC20', etc.
  title: string; // 'Arbitrum One', 'BNB Chain (BEP-20)', 'Tron (TRC20)', etc.
  logoUrl: string;
  description: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CryptoAccountResponseDto {
  cryptoAccountId: string; // UUID
  user: {
    userId: string;
    email: string;
  };
  paymentProvider: PaymentProvidersDto; // Objeto del proveedor
  cryptoNetwork: CryptoNetworkDto; // Red criptográfica
  walletAddress: string; // Dirección del wallet
  tagOrMemo?: string; // Tag o memo (opcional, para algunos protocolos)
  ownerType: 'user' | 'business'; // Por defecto 'user'
  isActive: boolean;
  createdAt: string; // Timestamp ISO
}

export interface CreateCryptoAccountRequest {
  paymentProviderId: string;
  cryptoNetworkId: string;
  walletAddress: string;
  tagOrMemo?: string;
}
