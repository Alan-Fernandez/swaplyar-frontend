import IconArbitrum from '../../icons/IconsRed/IconArbitrum';
import IconBnb from '../../icons/IconsRed/IconBnb';
import IconOptimism from '../../icons/IconsRed/IconOptimism';
import IconTron from '../../icons/IconsRed/IconTron';
import { qrDark, qrLight } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';

const NETWORKS_DATA = {
  arbitrum: {
    name: 'Arbitrum One',
    label: 'Arbitrum One',
    qrLight: qrLight,
    qrDark: qrDark,
    wallet: process.env.NEXT_PUBLIC_WALLET_ARBITRUM || '0x1234...ARBI',
    image: <IconArbitrum className="h-7 w-7" />,
    value: 'arbitrum',
    currency: 'ARB',
  },
  bnb: {
    name: 'BNB Chain (BEP-20)',
    label: 'BNB Chain (BEP-20)',
    qrLight: qrLight,
    qrDark: qrDark,
    wallet: process.env.NEXT_PUBLIC_WALLET_BNB || '0x1234...BNB',
    image: <IconBnb className="h-7 w-7" />,
    value: 'bnb',
    currency: 'BNB',
  },
  tron: {
    name: 'Tron (TRC20)',
    label: 'Tron (TRC20)',
    qrLight: qrLight,
    qrDark: qrDark,
    wallet: process.env.NEXT_PUBLIC_WALLET_TRON || 'TABC1234TRON',
    image: <IconTron className="h-7 w-7" />,
    value: 'tron',
    currency: 'TRX',
  },
  optimism: {
    name: 'Optimism',
    label: 'Optimism',
    qrLight: qrLight,
    qrDark: qrDark,
    wallet: process.env.NEXT_PUBLIC_WALLET_OPTIMISM || '0x1234...OPTI',
    image: <IconOptimism className="h-7 w-7" />,
    value: 'optimism',
    currency: 'OP',
  },
} as const;

export default NETWORKS_DATA;
