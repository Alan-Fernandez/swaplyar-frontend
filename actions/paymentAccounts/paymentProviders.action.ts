'use server';

import type {
  ApiErrorResponse,
} from '@/types/paymentAccounts';
import { PaymentProvidersDto } from '@/types/paymentProviders.types';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

/**
 * Obtener todos los proveedores de pago
 * GET /payment-providers
 * No requiere autenticación
 */
export async function getPaymentProviders(): Promise<PaymentProvidersDto[]> {
  try {
    const res = await fetch(`${BACKEND_URL}/payment-providers`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    if (!res.ok) {
      const error = (await res.json()) as ApiErrorResponse;
      throw new Error(error.message || 'Error al obtener proveedores de pago');
    }

    const providers: PaymentProvidersDto[] = await res.json();
    return providers;
  } catch (error) {
    console.error('Error en getPaymentProviders:', error);
    throw error;
  }
}

/**
 * Obtener un proveedor específico por ID
 * GET /payment-providers/:id
 */
export async function getPaymentProviderById(
  providerId: string
): Promise<PaymentProvidersDto> {
  try {
    const res = await fetch(`${BACKEND_URL}/payment-providers/${providerId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    if (!res.ok) {
      const error = (await res.json()) as ApiErrorResponse;
      throw new Error(error.message || 'Error al obtener el proveedor');
    }

    const provider: PaymentProvidersDto = await res.json();
    return provider;
  } catch (error) {
    console.error('Error en getPaymentProviderById:', error);
    throw error;
  }
}

/**
 * Obtener proveedores por plataforma
 * GET /payment-providers?platformId=:id
 */
export async function getPaymentProvidersByPlatform(
  platformId: string
): Promise<PaymentProvidersDto[]> {
  try {
    const res = await fetch(
      `${BACKEND_URL}/payment-providers?platformId=${platformId}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        cache: 'no-store',
      }
    );

    if (!res.ok) {
      const error = (await res.json()) as ApiErrorResponse;
      throw new Error(error.message || 'Error al obtener los proveedores');
    }

    const providers: PaymentProvidersDto[] = await res.json();
    return providers;
  } catch (error) {
    console.error('Error en getPaymentProvidersByPlatform:', error);
    throw error;
  }
}
