/**
 * Payment Providers - Proveedores de pago
 */

import type { PaymentPlatformResponseDto } from './paymentPlatforms.types';
import type { CountryDto } from './countries/countries.types';

export interface PaymentProvidersDto {
  paymentProviderId: string; // UUID
  name: string; // 'PayPal', 'Wise', 'Mercado Pago', etc.
  code: string; // Código único
  paymentPlatform: PaymentPlatformResponseDto; // Relación con plataforma
  country: CountryDto; // País donde opera
  countryId: string; // UUID del país
  logoUrl: string; // URL del logo
  operationType: 'send' | 'receive' | 'both'; // Tipo de operación
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
