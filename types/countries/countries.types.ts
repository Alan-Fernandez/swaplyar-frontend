/**
 * Countries - Tipos para gestión de países
 */

export interface CountryResponseDto {
  country_id: string;
  code: string; // ISO 3166 (ARG, BRA, CHL, VES, etc.)
  name: string;
  currency_default: string; // ARS, BRL, CLP, VES, etc.
  created_at: string;
}

export interface CountryDto {
  country_id: string;
  code: string; // ISO 3166 (ARG, BRA, CHL, VES, etc.)
  name: string;
  currency_default: string; // ARS, BRL, CLP, VES, etc.
  created_at: string;
}
