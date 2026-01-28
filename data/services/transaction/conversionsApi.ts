// services/conversionsApi.ts
export interface TotalRequest {
  amount: number;
  from: 'USD' | 'EUR' | 'ARS' | 'BRL';
  to: 'USD' | 'EUR' | 'ARS' | 'BRL';
  fromPlatformId: string; 
  toPlatformId: string; 
}

export interface TotalResponse {
  from: string;
  to: string;
  amount: number; 
  convertedAmount: number; 
  rateUsed: number; 
  message: string;
  commission?: {
    fromPlatform: string;
    toPlatform: string;
    amount: number; 
    commissionRate: number; 
    commissionValue: number;
    finalAmount: number; 
    message: string;
  };
  totalReceived: number; 
  fromPlatform: string;
  toPlatform: string;
}

const BASE = process.env.NEXT_PUBLIC_BACKEND_URL!;

export async function postTotal(payload: TotalRequest): Promise<TotalResponse> {
  const res = await fetch(`${BASE}/conversions/total`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    let errorMessage = `Error al calcular la conversión (${res.status})`;
    try {
      const errorData = await res.json();
      if (errorData.message) {
        // A veces el mensaje es un array de errores
        errorMessage = Array.isArray(errorData.message) 
            ? errorData.message.join(', ') 
            : errorData.message;
      }
    } catch {
      const text = await res.text().catch(() => '');
      if (text) errorMessage += `: ${text}`;
    }
    throw new Error(errorMessage);
  }
  return res.json();
}