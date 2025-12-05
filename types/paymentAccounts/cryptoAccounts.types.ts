/**
 * Crypto Accounts - Criptodivisas
 */

import type { PaymentProvidersDto } from '../paymentProviders.types';

export interface CryptoNetworkDto {
  cryptoNetworkId: string;
  name: string; // 'Bitcoin', 'Ethereum', 'Tron', etc.
  code: string; // 'BTC', 'ETH', 'TRX', etc.
  isActive: boolean;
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
