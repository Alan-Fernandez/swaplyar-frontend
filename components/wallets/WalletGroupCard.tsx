'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import Image from 'next/image';
import { useDarkTheme } from '@/components/ui/theme-Provider/themeProvider';
import ReusableWalletCard from './walletCard';
import { mapWalletDetails } from '@/utils/wallet/mapWalletDetails';
import { MappedWallet } from '@/types/wallets';
import {
  PaypalImg,
  PaypalDarkImg,
  PayoneerUsdImg,
  PayoneerUsdDarkImg,
  WiseUsdImg,
  WiseUsdDarkImg,
  TetherImg,
  TetherDarkImg,
  PixImg,
  PixDarkImg,
  BankImg,
  BankDarkImg,
  WiseEurImg,
  WiseEurDarkImg,
  PayoneerEurImg,
  PayoneerEurDarkImg,
} from '@/utils/assets/imgDatabaseCloudinary';

interface WalletGroupCardProps {
  type: string;
  wallets: MappedWallet[];
  onDelete: (accountId: string) => void;
  onEdit?: (accountId: string) => void;
}

const getWalletLogos = (type: string) => {
  switch (type) {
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
    case 'transferencia':
      return { logo: BankImg, logoDark: BankDarkImg };
    default:
      return { logo: BankImg, logoDark: BankDarkImg };
  }
};

export default function WalletGroupCard({ type, wallets, onDelete, onEdit }: WalletGroupCardProps) {
  const { isDark } = useDarkTheme();
  const [expanded, setExpanded] = useState(false);
  const toggleExpand = () => setExpanded(!expanded);

  const { logo, logoDark } = getWalletLogos(type);

  // Obtener el nombre de la primera cuenta para mostrar en la vista contraída
  const firstWallet = wallets[0];
  const accountDisplayName = firstWallet?.accountName || 'Sin nombre';

  return (
    <Card
      className="relative w-full max-w-[1000px] overflow-hidden rounded-xl bg-custom-whiteD-500 dark:bg-custom-grayD-800 shadow-md border-0 transition-shadow cursor-pointer"
      onClick={toggleExpand}
    >
      <CardContent className="p-2.5">
        <div className="relative">
          {/* Header con logo y botón de expandir */}
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-3">
              <Image
                src={isDark ? logoDark : logo}
                alt={type}
                width={120}
                height={40}
                className="h-auto w-[120px] object-contain"
              />
            </div>
            <div className="flex justify-end">
              <button className="text-custom-blue transition-all dark:text-[#EBE7E0]">
                {expanded ? (
                  <ChevronUp className="size-5 hover:text-[#2a68fe] dark:hover:text-[#323232]" />
                ) : (
                  <ChevronDown className="size-5 hover:text-[#2a68fe] dark:hover:text-[#323232]" />
                )}
              </button>
            </div>
          </div>

          {/* Vista contraída - móvil: estrella + nombre, desktop: más info */}
          <div className={`pt-3 pb-3 ${expanded ? 'hidden' : 'block'}`}>
            {/* Vista móvil */}
            <div className="block md:hidden">
              <div className="flex items-start gap-2 px-2">
                <Star className="size-4 mt-1 flex-shrink-0 text-yellow-500 fill-yellow-500" />
                <div className="flex flex-col">
                  <span className="text-xs text-custom-grayD-800 dark:text-custom-grayD-100">
                    Nombre de Cuenta
                  </span>
                  <span className="text-sm font-medium text-custom-grayD-800 dark:text-white">
                    {accountDisplayName}
                  </span>
                </div>
              </div>
            </div>

            {/* Vista desktop */}
            <div className="hidden md:grid grid-cols-2 gap-y-1 px-4 text-sm md:text-base">
              <div className="text-custom-grayD-800 dark:text-white">Nombre de Cuenta</div>
              <div className="text-right text-custom-grayD-800 dark:text-white">
                {accountDisplayName}
              </div>
              <div className="text-custom-grayD-800 dark:text-white">Total de Cuentas</div>
              <div className="text-right text-custom-grayD-800 dark:text-white">
                {wallets.length} {wallets.length === 1 ? 'cuenta' : 'cuentas'}
              </div>
            </div>
          </div>

          {/* Vista expandida con todas las cuentas */}
          <div onClick={(e) => e.stopPropagation()}>
            {expanded && (
              <div className="pt-2 space-y-4">
                {wallets.map((wallet) => (
                  <div key={wallet.id}>
                    <ReusableWalletCard
                      accountId={wallet.id}
                      details={mapWalletDetails(wallet)}
                      type={wallet.type}
                      onDelete={onDelete}
                      onEdit={onEdit}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
