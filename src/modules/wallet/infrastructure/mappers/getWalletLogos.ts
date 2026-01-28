/**
 * Utilidad para obtener logos de billeteras basado en el tipo normalizado
 * Soporta ambos modos claro y oscuro
 */

import {
  PaypalDarkImg,
  PayoneerUsdImg,
  PayoneerUsdDarkImg,
  WiseUsdImg,
  WiseUsdDarkImg,
  TetherImg,
  TetherDarkImg,
  PixImg,
  BankDarkImg,
  BankImg,
  PaypalImg,
  WiseEurImg,
  WiseEurDarkImg,
  PayoneerEurImg,
  PayoneerEurDarkImg,
  PixDarkImg,
} from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';

export interface WalletLogosPair {
  logo: string;
  logoDark: string;
}

/**
 * Obtiene el par de logos (claro/oscuro) basado en el tipo de billetera normalizado
 * @param normalizedType - El tipo normalizado (ej: 'paypal', 'wise_usd', 'receiver_crypto', etc.)
 * @returns Objeto con { logo, logoDark } para el tipo especificado
 */
export function getWalletLogos(normalizedType: string): WalletLogosPair {
  switch (normalizedType.toLowerCase()) {
    case 'paypal':
      return { logo: PaypalImg, logoDark: PaypalDarkImg };
    case 'payoneer_eur':
      return { logo: PayoneerEurImg, logoDark: PayoneerEurDarkImg };
    case 'payoneer_usd':
      return { logo: PayoneerUsdImg, logoDark: PayoneerUsdDarkImg };
    case 'wise_eur':
      return { logo: WiseEurImg, logoDark: WiseEurDarkImg };
    case 'wise_usd':
      return { logo: WiseUsdImg, logoDark: WiseUsdDarkImg };
    case 'tether':
    case 'receiver_crypto':
      return { logo: TetherImg, logoDark: TetherDarkImg };
    case 'pix':
      return { logo: PixImg, logoDark: PixDarkImg };
    case 'bank':
      return { logo: BankImg, logoDark: BankDarkImg };
    default:
      return { logo: '/icons/default.svg', logoDark: '/icons/default.svg' };
  }
}

/**
 * Obtiene el logo apropiado (claro u oscuro) basado en el tema
 * @param normalizedType - El tipo normalizado
 * @param isDark - Si está activado el modo oscuro
 * @returns La ruta del logo apropiado
 */
export function getWalletLogoForTheme(normalizedType: string, isDark: boolean): string {
  const logos = getWalletLogos(normalizedType);
  return isDark ? logos.logoDark : logos.logo;
}
