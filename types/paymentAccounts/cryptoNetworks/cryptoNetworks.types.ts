/**
 * Crypto Networks Types
 * Tipos para las redes de criptomonedas disponibles en la aplicación
 */

export interface CryptoNetworkDto {
  cryptoNetworkId: string;
  code: string;
  title: string;
  logoUrl: string;
  description: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}