import { BackendPaymentProvider } from '../../domain/types/paymentProviders.type';

const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_API_URL;

export const getPaymentProviders = async (): Promise<BackendPaymentProvider[]> => {
  const res = await fetch(`${API_URL}/payment-providers/public`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });

  if (!res.ok) {
    throw new Error('No se pudieron obtener los proveedores de pago.');
  }

  return await res.json();
};
