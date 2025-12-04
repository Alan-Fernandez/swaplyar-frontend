/**
 * Payment Platforms - Plataformas de pago disponibles
 */

export interface PaymentPlatformResponseDto {
  paymentPlatformId: string; // UUID
  code: string; // 'bank', 'pix', 'virtual_bank', 'crypto'
  title: string;
  description: string;
  isActive: boolean;
  createdAt: string; // ISO timestamp
  updatedAt: string; // ISO timestamp
}
