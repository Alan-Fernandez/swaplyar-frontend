'use server';

import { signIn } from '@/src/modules/auth/auth'; // Asegúrate que la ruta sea correcta

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

/**
 * PASO 1: Solicitar el código de verificación al Backend.
 * Esto NO inicia sesión en NextAuth, solo dispara el email.
 */
export const requestLoginCode = async (email: string) => {
  try {
    console.log("🚀 [Action] Solicitando código para:", email);

    // Ajusta '/auth/login' al endpoint exacto de tu NestJS que envía el email
    const response = await fetch(`${BACKEND_URL}/auth/login`, { 
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
      cache: 'no-store'
    });

    const data = await response.json();
    console.log("📡 [Action] Respuesta Backend:", data);

    if (!response.ok) {
      return { ok: false, message: data.message || 'Error al enviar el código.' };
    }

    return { ok: true, message: 'Código enviado correctamente' };
  } catch (error: any) {
    console.error("❌ [Action] Error de red:", error);
    return { ok: false, message: 'Error de conexión con el servidor.' };
  }
};

/**
 * PASO 2: Verificar el código e iniciar sesión con NextAuth.
 */
export const login = async (email: string, verificationCode: string) => {
  try {
    console.log("🔐 [Action] Verificando código en NextAuth...");
    
    // Aquí llamamos a NextAuth que internamente llamará a tu backend para validar
    const result = await signIn('credentials', {
      email,
      verificationCode,
      redirect: false,
    });

    if (result?.error) {
      return { ok: false, message: result.error };
    }

    return { ok: true };
  } catch (error: any) {
    // NextAuth lanza un error cuando es exitoso a veces si redirect es true, 
    // pero con redirect: false suele lanzar AuthError si falla.
    if (error.type === 'CredentialsSignin') {
        return { ok: false, message: 'Código inválido.' };
    }
    return { ok: false, message: error.message || 'Error al verificar credenciales.' };
  }
};