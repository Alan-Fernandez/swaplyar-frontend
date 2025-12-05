/**
 * Payment Platforms - Plataformas de pago disponibles
 */

import { PaymentProvidersDto } from "./paymentProviders.types";

export interface PaymentPlatformResponseDto {
  paymentPlatformId: string; // UUID
  code: string; // 'bank', 'pix', 'virtual_bank', 'crypto'
  title: string;
  description: string;
  isActive: boolean;
  createdAt: string; // ISO timestamp
  updatedAt: string; // ISO timestamp
  providers: PaymentProvidersDto[]; // Proveedores asociados
}
