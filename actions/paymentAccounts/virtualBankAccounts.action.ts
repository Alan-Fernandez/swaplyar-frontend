'use server';

import type {
  VirtualBankAccountResponseDto,
  CreateVirtualBankAccountRequest,
  ApiErrorResponse,
} from '@/types/paymentAccounts';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

/**
 * Obtener todas las cuentas virtuales del usuario (PayPal, Wise, Payoneer, etc.)
 * GET /virtual-bank-accounts/my-accounts
 * Requiere autenticación
 */
export async function getMyVirtualBankAccounts(
  token: string
): Promise<VirtualBankAccountResponseDto[]> {
  try {
    const res = await fetch(`${BACKEND_URL}/virtual-bank-accounts/my-accounts`, {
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
      throw new Error(error.message || 'Error al obtener cuentas virtuales');
    }

    const accounts: VirtualBankAccountResponseDto[] = await res.json();
    return accounts;
  } catch (error) {
    console.error('Error en getMyVirtualBankAccounts:', error);
    throw error;
  }
}

/**
 * Obtener una cuenta virtual específica por ID
 * GET /virtual-bank-accounts/:id
 * Requiere autenticación
 */
export async function getVirtualBankAccountById(
  accountId: string,
  token: string
): Promise<VirtualBankAccountResponseDto> {
  try {
    const res = await fetch(`${BACKEND_URL}/virtual-bank-accounts/${accountId}`, {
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
      throw new Error(error.message || 'Error al obtener la cuenta virtual');
    }

    const account: VirtualBankAccountResponseDto = await res.json();
    return account;
  } catch (error) {
    console.error('Error en getVirtualBankAccountById:', error);
    throw error;
  }
}

/**
 * Crear una nueva cuenta virtual
 * POST /virtual-bank-accounts
 * Requiere autenticación
 */
export async function createVirtualBankAccount(
  data: CreateVirtualBankAccountRequest,
  token: string
): Promise<VirtualBankAccountResponseDto> {
  try {
    const res = await fetch(`${BACKEND_URL}/virtual-bank-accounts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const error = (await res.json()) as ApiErrorResponse;
      throw new Error(error.message || 'Error al crear la cuenta virtual');
    }

    const account: VirtualBankAccountResponseDto = await res.json();
    return account;
  } catch (error) {
    console.error('Error en createVirtualBankAccount:', error);
    throw error;
  }
}

/**
 * Actualizar una cuenta virtual
 * PUT /virtual-bank-accounts/:id
 * Requiere autenticación
 */
export async function updateVirtualBankAccount(
  accountId: string,
  data: Partial<CreateVirtualBankAccountRequest>,
  token: string
): Promise<VirtualBankAccountResponseDto> {
  try {
    const res = await fetch(`${BACKEND_URL}/virtual-bank-accounts/${accountId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const error = (await res.json()) as ApiErrorResponse;
      throw new Error(error.message || 'Error al actualizar la cuenta virtual');
    }

    const account: VirtualBankAccountResponseDto = await res.json();
    return account;
  } catch (error) {
    console.error('Error en updateVirtualBankAccount:', error);
    throw error;
  }
}

/**
 * Eliminar una cuenta virtual
 * DELETE /virtual-bank-accounts/:id
 * Requiere autenticación
 */
export async function deleteVirtualBankAccount(
  accountId: string,
  token: string
): Promise<void> {
  try {
    const res = await fetch(`${BACKEND_URL}/virtual-bank-accounts/${accountId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res.ok) {
      const error = (await res.json()) as ApiErrorResponse;
      throw new Error(error.message || 'Error al eliminar la cuenta virtual');
    }
  } catch (error) {
    console.error('Error en deleteVirtualBankAccount:', error);
    throw error;
  }
}
