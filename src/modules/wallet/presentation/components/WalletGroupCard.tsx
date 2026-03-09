'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, Star } from 'lucide-react';
import { Card, CardContent } from '@/src/modules/shared/presentation/components/ui/Card';
import Image from 'next/image';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import ReusableWalletCard from './walletCard';
import { mapWalletDetails } from '@/src/modules/wallet/infrastructure/mappers/mapWalletDetails';
import { MappedWallet } from '@/src/modules/wallet/domain/types/wallets';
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
} from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';

interface WalletGroupCardProps {
  type: string;
  wallets: MappedWallet[];
  onDelete: (accountId: string) => void;
  onEdit?: (accountId: string) => void;
  onToggleFavorite?: (walletId: string) => void;
  isFavorite?: (walletId: string) => boolean;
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

export default function WalletGroupCard({
  type,
  wallets,
  onDelete,
  onEdit,
  onToggleFavorite,
  isFavorite,
}: WalletGroupCardProps) {
  const { isDark } = useDarkTheme();
  const [expanded, setExpanded] = useState(false);
  const toggleExpand = () => setExpanded(!expanded);

  const { logo, logoDark } = getWalletLogos(type);

  // Obtener el nombre de la primera cuenta para mostrar en la vista contraída
  const firstWallet = wallets[0];
  const accountDisplayName = firstWallet?.accountName || 'Sin nombre';
  const isFav = isFavorite ? isFavorite(firstWallet?.id || '') : false;

  return (
    <Card
      role="listitem"
      aria-label={`Seleccionar cuenta de ${accountDisplayName}`}
      className="liquid-glass relative w-full max-w-[800px] cursor-pointer overflow-hidden rounded-xl border-0 shadow-infoCard transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:shadow-none dark:hover:bg-white/5 md-phone:cursor-default"
      onClick={toggleExpand}
    >
      <CardContent className="p-2.5">
        <div className="relative">
          {/* Header con logo y botón de expandir (solo en móvil) */}
          <div className="mb-2 flex items-center justify-between">
            <div className="flex w-full items-center gap-3 pt-2 md-phone:justify-center">
              <Image
                src={isDark ? logoDark : logo}
                alt={`Logo de ${type}`}
                width={120}
                height={40}
                className="h-10 w-[120px] object-contain"
              />
            </div>
            {/* Botón de expandir solo en móvil */}
            <div className="flex justify-end md-phone:hidden">
              <button className="text-custom-blue transition-all dark:text-[#EBE7E0]">
                {expanded ? (
                  <ChevronUp className="size-5 hover:text-[#2a68fe] dark:hover:text-[#323232]" />
                ) : (
                  <ChevronDown className="size-5 hover:text-[#2a68fe] dark:hover:text-[#323232]" />
                )}
              </button>
            </div>
          </div>

          {/* Vista contraída - solo visible en móvil cuando NO está expandido */}
          <div className={`pb-3 pt-3 md-phone:hidden ${expanded ? 'hidden' : 'block'}`}>
            <div className="flex items-start gap-2">
              <Star
                className={`mt-2 size-6 flex-shrink-0 ${isFav ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400 dark:text-gray-500'
                  }`}
                strokeWidth={1.5}
              />
              <div className="flex flex-col">
                <span className="text-xs text-[#535862] dark:text-custom-grayD-100">Cuenta</span>
                <h2 className="text-sm font-light italic text-custom-grayD-800 dark:text-white">
                  {accountDisplayName}
                </h2>
              </div>
            </div>
          </div>

          {/* Vista expandida con todas las cuentas */}
          {/* En móvil: solo se muestra si expanded=true */}
          {/* En md-phone y mayor: siempre se muestra */}
          <div onClick={(e) => e.stopPropagation()}>
            <div className={`md-phone:block ${expanded ? 'block' : 'hidden'}`}>
              {wallets.map((wallet, index) => (
                <div
                  key={wallet.id}
                  className={
                    wallets.length > 1 && index < wallets.length - 1
                      ? 'border-b border-gray-200 dark:border-gray-700'
                      : ''
                  }
                >
                  <ReusableWalletCard
                    accountId={wallet.id}
                    details={mapWalletDetails(wallet)}
                    type={wallet.type}
                    onDelete={onDelete}
                    onEdit={onEdit}
                    onToggleFavorite={onToggleFavorite}
                    isFavorite={isFavorite}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
