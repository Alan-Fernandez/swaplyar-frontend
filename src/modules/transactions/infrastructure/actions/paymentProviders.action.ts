import { BackendPaymentProvider } from "../../domain/types/paymentProviders.type";

const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_API_URL;

export const getPaymentProviders = async (): Promise<BackendPaymentProvider[]> => {
  try {
    const res = await fetch(`${API_URL}/payment-providers/public`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });

    if (!res.ok) throw new Error('Error al obtener proveedores de pago');
    
    return await res.json();
  } catch (error) {
    console.error('Error fetching providers:', error);
    return [];
  }
};