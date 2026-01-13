'use client';

import Image from 'next/image';
import { Wallet } from '@/data/types/wallets';
import { getWalletLogos, getAccountTypeName, getNormalizedPaymentType } from '@/lib/wallet';
import { useDarkTheme } from '@/context/theme-Provider/themeProvider';

interface LogoProps {
  wallet: Wallet;
  size?: 'sm' | 'md' | 'lg';
}

const sizeMap = {
  sm: { width: 40, height: 40, className: 'w-[40px]' },
  md: { width: 60, height: 60, className: 'w-[60px]' },
  lg: { width: 80, height: 80, className: 'w-[80px]' },
};

export function WalletLogo({ wallet, size = 'lg' }: LogoProps) {
  const { isDark } = useDarkTheme();
  const paymentMethod = wallet.financialAccount.paymentMethod;

  const imgProps = {
    width: sizeMap[size].width,
    height: sizeMap[size].height,
    className: sizeMap[size].className,
    unoptimized: true,
  };

  // Obtener el tipo normalizado
  const normalizedType = getNormalizedPaymentType(
    paymentMethod.method,
    paymentMethod.emailAccount,
    paymentMethod.currency,
  );

  // Obtener los logos para el tipo normalizado
  const { logo, logoDark } = getWalletLogos(normalizedType);

  return <Image src={isDark ? logoDark : logo} alt={normalizedType} {...imgProps} />;
}

/**
 * Re-exportar getAccountTypeName para usar desde el mismo archivo
 * Mantiene la API consistente
 */
export { getAccountTypeName };
