import IconArbitrum from '@/components/ui/IconsRed/IconArbitrum';
import IconBnb from '@/components/ui/IconsRed/IconBnb';
import IconOptimism from '@/components/ui/IconsRed/IconOptimism';
import IconTron from '@/components/ui/IconsRed/IconTron';

/**
 * Fallback data para crypto networks
 * Se usa cuando el backend no está disponible o falla la request
 */
export const fallbackCryptoNetworks = [
  {
    cryptoNetworkId: '0d0a689e-b424-4054-ab22-23707cb07194',
    code: 'arbitrum',
    title: 'Arbitrum One',
    logoUrl: 'https://cdn.example.com/logos/arbitrum.png',
    description: 'Solución de escalado de Ethereum con baja latencia y altos rendimientos.',
    isActive: true,
    createdAt: '2025-12-05T13:49:02.020Z',
    updatedAt: '2025-12-05T13:49:02.020Z',
  },
  {
    cryptoNetworkId: '04502867-7c64-4294-bcc3-623566eb04f5',
    code: 'bnb',
    title: 'BNB Chain (BEP-20)',
    logoUrl: 'https://cdn.example.com/logos/bnb.png',
    description: 'Red compatible con Ethereum con transacciones rápidas y económicas.',
    isActive: true,
    createdAt: '2025-12-05T13:49:08.292Z',
    updatedAt: '2025-12-05T13:49:08.292Z',
  },
  {
    cryptoNetworkId: '089e5932-b001-4968-937c-255b0c7538c9',
    code: 'tron',
    title: 'Tron (TRC20)',
    logoUrl: 'https://cdn.example.com/logos/tron.png',
    description: 'Red de blockchain de alto rendimiento para transferencias de criptomonedas.',
    isActive: true,
    createdAt: '2025-12-05T13:49:13.396Z',
    updatedAt: '2025-12-05T13:49:13.396Z',
  },
  {
    cryptoNetworkId: 'fdf496c9-6401-4b90-aa9a-77fd215daf0c',
    code: 'optimism',
    title: 'Optimism',
    logoUrl: 'https://cdn.example.com/logos/optimism.png',
    description: 'Solución de escalado de Ethereum que utiliza optimistic rollups.',
    isActive: true,
    createdAt: '2025-12-05T13:49:18.163Z',
    updatedAt: '2025-12-05T13:49:18.163Z',
  },
];

/**
 * Obtiene el ícono correspondiente para una red de criptomoneda
 */
export const getCryptoNetworkIcon = (code: string): JSX.Element => {
  const normalizedCode = code.toLowerCase();
  
  switch (normalizedCode) {
    case 'arbitrum':
      return <IconArbitrum className="h-7 w-7" />;
    case 'bnb':
      return <IconBnb className="h-7 w-7" />;
    case 'tron':
    case 'trc20':
      return <IconTron className="h-7 w-7" />;
    case 'optimism':
      return <IconOptimism className="h-7 w-7" />;
    default:
      return <IconTron className="h-7 w-7" />; // Default fallback
  }
};
