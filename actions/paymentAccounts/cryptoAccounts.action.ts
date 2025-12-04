'use server';

import type {
  CryptoAccountResponseDto,
  CreateCryptoAccountRequest,
  ApiErrorResponse,
} from '@/types/paymentAccounts';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

/**
 * Obtener todas las cuentas de criptomonedas del usuario
 * GET /crypto-accounts/my-accounts
 * Requiere autenticación
 */
export async function getMyCryptoAccounts(
  token: string
): Promise<CryptoAccountResponseDto[]> {
  try {
    const res = await fetch(`${BACKEND_URL}/crypto-accounts/my-accounts`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      cache: 'no-store',
    });

    if (!res.ok) {
      if (res.status === 401 || res.status === 403) {
        throw new Error('Unauthorized');
      }
      if (res.status === 404) {
        return [];
      }
      const error = (await res.json()) as ApiErrorResponse;
      throw new Error(error.message || 'Error al obtener cuentas de criptomonedas');
    }

    const accounts: CryptoAccountResponseDto[] = await res.json();
    return accounts;
  } catch (error) {
    console.error('Error en getMyCryptoAccounts:', error);
    throw error;
  }
}

/**
 * Obtener una cuenta de criptomonedas específica por ID
 * GET /crypto-accounts/:id
 * Requiere autenticación
 */
export async function getCryptoAccountById(
  accountId: string,
  token: string
): Promise<CryptoAccountResponseDto> {
  try {
    const res = await fetch(`${BACKEND_URL}/crypto-accounts/${accountId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      cache: 'no-store',
    });

    if (!res.ok) {
      if (res.status === 401 || res.status === 403) {
        throw new Error('Unauthorized');
      }
      const error = (await res.json()) as ApiErrorResponse;
      throw new Error(error.message || 'Error al obtener la cuenta de criptomonedas');
    }

    const account: CryptoAccountResponseDto = await res.json();
    return account;
  } catch (error) {
    console.error('Error en getCryptoAccountById:', error);
    throw error;
  }
}

/**
 * Crear una nueva cuenta de criptomonedas
 * POST /crypto-accounts
 * Requiere autenticación
 */
export async function createCryptoAccount(
  data: CreateCryptoAccountRequest,
  token: string
): Promise<CryptoAccountResponseDto> {
  try {
    const res = await fetch(`${BACKEND_URL}/crypto-accounts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const error = (await res.json()) as ApiErrorResponse;
      throw new Error(error.message || 'Error al crear la cuenta de criptomonedas');
    }

    const account: CryptoAccountResponseDto = await res.json();
    return account;
  } catch (error) {
    console.error('Error en createCryptoAccount:', error);
    throw error;
  }
}

/**
 * Actualizar una cuenta de criptomonedas
 * PUT /crypto-accounts/:id
 * Requiere autenticación
 */
export async function updateCryptoAccount(
  accountId: string,
  data: Partial<CreateCryptoAccountRequest>,
  token: string
): Promise<CryptoAccountResponseDto> {
  try {
    const res = await fetch(`${BACKEND_URL}/crypto-accounts/${accountId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const error = (await res.json()) as ApiErrorResponse;
      throw new Error(error.message || 'Error al actualizar la cuenta de criptomonedas');
    }

    const account: CryptoAccountResponseDto = await res.json();
    return account;
  } catch (error) {
    console.error('Error en updateCryptoAccount:', error);
    throw error;
  }
}

/**
 * Eliminar una cuenta de criptomonedas
 * DELETE /crypto-accounts/:id
 * Requiere autenticación
 */
export async function deleteCryptoAccount(
  accountId: string,
  token: string
): Promise<void> {
  try {
    const res = await fetch(`${BACKEND_URL}/crypto-accounts/${accountId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res.ok) {
      const error = (await res.json()) as ApiErrorResponse;
      throw new Error(error.message || 'Error al eliminar la cuenta de criptomonedas');
    }
  } catch (error) {
    console.error('Error en deleteCryptoAccount:', error);
    throw error;
  }
}
