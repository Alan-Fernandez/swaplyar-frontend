import { 
  RequestAccountDeletionDto, 
  AccountDeletionConfirmPayload,
  UserSummaryResponse 
} from '../interfaces/account-deletion.types';

const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v2';

export const accountDeletionService = {
  getUserSummary: async (token: string): Promise<UserSummaryResponse> => {
    const res = await fetch(`${API_URL}/users/me/summary`, { 
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!res.ok) throw new Error('Error al obtener resumen');
    return res.json();
  },

  // 2. Solicitar borrado (envía email)
  requestDeletion: async (data: RequestAccountDeletionDto, token: string) => {
    const res = await fetch(`${API_URL}/users/delete/request`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Error al solicitar eliminación');
    return res.json();
  },

  // 3. Confirmar con código (borrado real)
  confirmDeletion: async (payload: AccountDeletionConfirmPayload, token: string) => {
    const res = await fetch(`${API_URL}/users/delete/confirm`, {
      method: 'POST',
    
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(payload)
    });
    
    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || 'Código inválido');
    }
    return res.json();
  },
  resendDeletionCode: async (token: string) => {
    const res = await fetch(`${API_URL}/users/delete/request/resend`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    if (!res.ok) throw new Error('Error al reenviar el código');
    return res.json();
  }
};
