'use server';

import type {
  ApiErrorResponse,
} from '@/types/paymentAccounts';
import { PaymentPlatformResponseDto } from '@/types/paymentPlatforms.types';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

/**
 * Obtener todas las plataformas de pago disponibles
 * GET /payment-platforms
 * No requiere autenticación
 */
export async function getPaymentPlatforms(): Promise<PaymentPlatformResponseDto[]> {
  try {
    const res = await fetch(`${BACKEND_URL}/payment-platforms`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    if (!res.ok) {
      const error = (await res.json()) as ApiErrorResponse;
      throw new Error(error.message || 'Error al obtener plataformas de pago');
    }

    const platforms: PaymentPlatformResponseDto[] = await res.json();
    return platforms;
  } catch (error) {
    console.error('Error en getPaymentPlatforms:', error);
    throw error;
  }
}

/**
 * Obtener una plataforma específica por ID
 * GET /payment-platforms/:id
 */
export async function getPaymentPlatformById(
  platformId: string
): Promise<PaymentPlatformResponseDto> {
  try {
    const res = await fetch(`${BACKEND_URL}/payment-platforms/${platformId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    if (!res.ok) {
      const error = (await res.json()) as ApiErrorResponse;
      throw new Error(error.message || 'Error al obtener la plataforma');
    }

    const platform: PaymentPlatformResponseDto = await res.json();
    return platform;
  } catch (error) {
    console.error('Error en getPaymentPlatformById:', error);
    throw error;
  }
}
