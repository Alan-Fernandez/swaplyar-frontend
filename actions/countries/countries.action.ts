'use server';

import { CountryResponseDto,  } from '@/types/countries';
import { ApiErrorResponse } from '@/types/paymentAccounts';


const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL;

/**
 * Obtener todos los países disponibles
 * GET /countries
 * No requiere autenticación
 */
export async function getCountries(): Promise<CountryResponseDto[]> {
  try {
    const res = await fetch(`${BACKEND_URL}/countries`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    if (!res.ok) {
      const error = (await res.json()) as ApiErrorResponse;
      throw new Error(error.message || 'Error al obtener países');
    }

    const countries: CountryResponseDto[] = await res.json();
    return countries;
  } catch (error) {
    console.error('Error en getCountries:', error);
    throw error;
  }
}

/**
 * Obtener un país específico por ID
 * GET /countries/:id
 */
export async function getCountryById(countryId: string): Promise<CountryResponseDto> {
  try {
    const res = await fetch(`${BACKEND_URL}/countries/${countryId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    });

    if (!res.ok) {
      const error = (await res.json()) as ApiErrorResponse;
      throw new Error(error.message || 'Error al obtener el país');
    }

    const country: CountryResponseDto = await res.json();
    return country;
  } catch (error) {
    console.error('Error en getCountryById:', error);
    throw error;
  }
}
