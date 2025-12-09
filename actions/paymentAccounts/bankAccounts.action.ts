'use server';

import type {
  BankAccountResponseDto,
  CreateBankAccountRequest,
  ApiErrorResponse,
} from '@/types/paymentAccounts';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

/**
 * Obtener todas las cuentas bancarias del usuario
 * GET /bank-accounts/my-accounts
 * Requiere autenticación
 */
export async function getMyBankAccounts(
  token: string
): Promise<BankAccountResponseDto[]> {
  try {
    const res = await fetch(`${BACKEND_URL}/bank-accounts/my-accounts`, {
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
      throw new Error(error.message || 'Error al obtener cuentas bancarias');
    }

    const accounts: BankAccountResponseDto[] = await res.json();
    return accounts;
  } catch (error) {
    console.error('Error en getMyBankAccounts:', error);
    throw error;
  }
}

/**
 * Obtener una cuenta bancaria específica por ID
 * GET /bank-accounts/:id
 * Requiere autenticación
 */
export async function getBankAccountById(
  accountId: string,
  token: string
): Promise<BankAccountResponseDto> {
  try {
    const res = await fetch(`${BACKEND_URL}/bank-accounts/${accountId}`, {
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
      throw new Error(error.message || 'Error al obtener la cuenta bancaria');
    }

    const account: BankAccountResponseDto = await res.json();
    return account;
  } catch (error) {
    console.error('Error en getBankAccountById:', error);
    throw error;
  }
}

/**
 * Crear una nueva cuenta bancaria
 * POST /bank-accounts
 * Requiere autenticación
 */
export async function createBankAccount(
  data: CreateBankAccountRequest,
  token: string
): Promise<BankAccountResponseDto> {
  try {
    console.log("Creating bank account with data:", data)
    const res = await fetch(`${BACKEND_URL}/bank-accounts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    console.log("response action", res)

    if (!res.ok) {
      const error = (await res.json()) as ApiErrorResponse;
      throw new Error(error.message || 'Error al crear la cuenta bancaria');
    }

    const account: BankAccountResponseDto = await res.json();
    return account;
  } catch (error) {
    console.error('Error en createBankAccount:', error);
    throw error;
  }
}

/**
 * Actualizar una cuenta bancaria
 * PUT /bank-accounts/:id
 * Requiere autenticación
 */
export async function updateBankAccount(
  accountId: string,
  data: Partial<CreateBankAccountRequest>,
  token: string
): Promise<BankAccountResponseDto> {
  try {
    const res = await fetch(`${BACKEND_URL}/bank-accounts/${accountId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const error = (await res.json()) as ApiErrorResponse;
      throw new Error(error.message || 'Error al actualizar la cuenta bancaria');
    }

    const account: BankAccountResponseDto = await res.json();
    return account;
  } catch (error) {
    console.error('Error en updateBankAccount:', error);
    throw error;
  }
}

/**
 * Eliminar una cuenta bancaria
 * DELETE /bank-accounts/:id
 * Requiere autenticación
 */
export async function deleteBankAccount(
  accountId: string,
  token: string
): Promise<void> {
  try {
    const res = await fetch(`${BACKEND_URL}/bank-accounts/${accountId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });

    if (!res.ok) {
      const error = (await res.json()) as ApiErrorResponse;
      throw new Error(error.message || 'Error al eliminar la cuenta bancaria');
    }
  } catch (error) {
    console.error('Error en deleteBankAccount:', error);
    throw error;
  }
}
