'use server';
const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001/api/v2';

export const requestLoginCode = async (email: string) => {
  try {
    const response = await fetch(`${BACKEND_URL}/login/client/email/send`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
      cache: 'no-store',
    });

    const data = await response.json();
    if (!response.ok) {
      return {
        ok: false,
        message: data.message || 'Error al enviar el correo. Verifica que el usuario exista.',
      };
    }

    return { ok: true, message: 'Código enviado correctamente' };
  } catch (error) {
    console.error('Error de conexión:', error);
    return { ok: false, message: 'No se pudo conectar con el servidor.' };
  }
};
