/**
 * Exportaciones centralizadas para utilidades de wallets/billeteras
 */

// Logos y estilos
export { getWalletLogos, getWalletLogoForTheme } from '@/src/modules/wallet/infrastructure/mappers/getWalletLogos';
export type { WalletLogosPair } from '@/src/modules/wallet/infrastructure/mappers/getWalletLogos';

// Tipos de pago y utilidades
export { getAccountTypeName, getNormalizedPaymentType } from '../../src/modules/wallet/infrastructure/utils/paymentTypeUtils';

// Mapeo de wallets desde API
export { mapWalletFromApi } from '@/src/modules/wallet/infrastructure/mappers/mapWalletFromApi';
export { mapWalletDetails } from '@/src/modules/wallet/infrastructure/mappers/mapWalletDetails';
