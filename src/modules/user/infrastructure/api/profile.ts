import { logout } from '@/src/modules/auth/infrastructure/actions/logout';
import {
  UpdateProfileResponse,
  UpdatePhoneResponse,
  UpdatePictureResponse,
  ProfileResponse,
} from '@/src/modules/user/domain/types/profileServices';

const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

async function apiRequest<T>(
  endpoint: string,
  method: string,
  token: string,
  body?: any,
  isFormData = false,
): Promise<T> {
  const headers: HeadersInit = isFormData
    ? { Authorization: `Bearer ${token}` }
    : {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      };

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method,
    headers,
    body: isFormData ? body : body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    const errorText = await res.text();
    if (res.status === 401) {
      logout();
    }
    throw new Error(`❌ Error ${res.status} ${res.statusText}: ${errorText || 'Unknown'}`);
  }

  return res.json();
}

/** Obtener perfil */
export const getProfile = (token: string) => {
  return apiRequest<ProfileResponse>(`/users/profiles/my-profile`, 'GET', token);
};

/** Editar perfil */
export const updateProfile = (token: string, nickname?: string, location?: { country: string; department: string }) =>
  apiRequest<UpdateProfileResponse>(`/users/profiles/my-profile`, 'PUT', token, {
    ...(nickname && { nickname }), // solo si existe
    ...(location && { location }), // solo si existe
  });

/** Editar teléfono */
export const updatePhone = (token: string, phone: string) =>
  apiRequest<UpdatePhoneResponse>(`/users/profiles/my-profile/phone`, 'PUT', token, { phone });

/** Editar foto de perfil */
export const updatePicture = async (token: string, file: File): Promise<UpdatePictureResponse> => {
  const formData = new FormData();
  formData.append('file', file);

  return apiRequest(`/users/profiles/my-profile/picture`, 'PUT', token, formData, true);
};

/** Editar email (solo admins por ahora)*/
export const updateEmail = (token: string, email: string) =>
  apiRequest(`/users/profiles/my-profile/email`, 'PUT', token, { email });

/** Modificar redes sociales */
export const updateSocialAccounts = (token: string, socialAccounts: Record<string, string | null>) => {
  return apiRequest(`/users/profiles/socials`, 'PATCH', token, socialAccounts);
};
