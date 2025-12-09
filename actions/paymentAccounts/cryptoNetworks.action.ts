'use server';

import { ApiErrorResponse } from '@/types/paymentAccounts';
import type { CryptoNetworkDto } from '@/types/paymentAccounts/cryptoNetworks/cryptoNetworks.types';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

/**
 * Obtener todas las redes de criptomonedas disponibles
 * GET /crypto-networks
 * No requiere autenticación (datos públicos)
 */
export async function getCryptoNetworks(token: string): Promise<CryptoNetworkDto[]> {
  try {
    const res = await fetch(`${BACKEND_URL}/crypto-networks`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      cache: 'no-store',
    });

    if (!res.ok) {
      if (res.status === 404) {
        return [];
      }
      const error = (await res.json()) as ApiErrorResponse;
      throw new Error(error.message || 'Error al obtener redes de criptomonedas');
    }

    const networks: CryptoNetworkDto[] = await res.json();
    return networks;
  } catch (error) {
    console.error('Error en getCryptoNetworks:', error);
    throw error;
  }
}

/**
 * Obtener una red de criptomonedas específica por ID
 * GET /crypto-networks/:id
 * No requiere autenticación (datos públicos)
 */
export async function getCryptoNetworkById(networkId: string): Promise<CryptoNetworkDto> {
  try {
    const res = await fetch(`${BACKEND_URL}/crypto-networks/${networkId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    if (!res.ok) {
      const error = (await res.json()) as ApiErrorResponse;
      throw new Error(error.message || 'Error al obtener la red de criptomonedas');
    }

    const network: CryptoNetworkDto = await res.json();
    return network;
  } catch (error) {
    console.error('Error en getCryptoNetworkById:', error);
    throw error;
  }
}
