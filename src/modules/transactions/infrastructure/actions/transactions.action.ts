'use server';
import { Transaction } from '../../domain/types/transaction.types';
import { mapBackendTransaction } from '../mappers/transaction-response.mapper';

const NEXT_PUBLIC_BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

export const updateStatusClient = async (transactionId: string, status: string, token: string) => {
  try {
    const response = await fetch(`${NEXT_PUBLIC_BACKEND_URL}/transactionStatus/${transactionId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to update transaction client');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('❌ Error updating transaction status:', error);
    return { success: false, message: 'Error updating transaction', error };
  }
};

export async function getTransactionById(transactionId: string, token: string): Promise<Transaction | null> {
  try {
    const response = await fetch(`${NEXT_PUBLIC_BACKEND_URL}/transactions/${transactionId}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    if (!response.ok) {
      if (response.status === 404) {
        console.warn(`Transacción no encontrada en ruta estándar.`);
      }
      throw new Error(`Error: ${response.status} ${response.statusText}`);
    }

    const json = await response.json();

    return mapBackendTransaction(json.data || json);
  } catch (error) {
    console.error('Error fetching transaction:', error);
    return null;
  }
}
