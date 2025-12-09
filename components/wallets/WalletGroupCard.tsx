'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import Image from 'next/image';
import { useDarkTheme } from '@/components/ui/theme-Provider/themeProvider';
import ReusableWalletCard from './walletCard';
import { mapWalletDetails } from '@/utils/wallet/mapWalletDetails';
import type { PaymentAccount } from '@/types/paymentAccounts';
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
  type: string; // Este es el providerCode (paypal, bank, wise_eur, tether, etc.)
  wallets: PaymentAccount[];
  onDelete: (accountId: string) => void;
  onEdit?: (accountId: string) => void;
  onToggleFavorite?: (walletId: string) => void;
  isFavorite?: (walletId: string) => boolean;
}

const getWalletLogos = (providerCode: string) => {
  switch (providerCode) {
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

export default function WalletGroupCard({ type: providerCode, wallets, onDelete, onEdit, onToggleFavorite, isFavorite }: WalletGroupCardProps) {
  const { isDark } = useDarkTheme();
  const [expanded, setExpanded] = useState(false);
  const toggleExpand = () => setExpanded(!expanded);

  // Obtener el logo del provider del primer wallet (todos del mismo proveedor tendrán el mismo logo)
  const firstWallet = wallets[0];
  const providerLogoUrl = firstWallet?.details?.paymentProvider?.logoUrl;
  
  // Fallback a logos hardcodeados si no hay logoUrl del backend
  const { logo: fallbackLogo, logoDark: fallbackLogoDark } = getWalletLogos(providerCode);
  
  // Usar logoUrl del provider si existe, sino usar fallback basado en providerCode
  const logoToUse = providerLogoUrl || (isDark ? fallbackLogoDark : fallbackLogo);

  // Obtener el nombre de la primera cuenta para mostrar en la vista contraída
  const accountDisplayName = firstWallet?.accountName || 'Sin nombre';
  const isFav = isFavorite ? isFavorite(firstWallet?.id || '') : false;


  return (
    <Card
      className="relative w-full max-w-[800px] overflow-hidden rounded-xl bg-custom-whiteD-100 dark:bg-custom-grayD-800 shadow-infoCard border-0 transition-shadow md-phone:cursor-default cursor-pointer"
      onClick={toggleExpand}
    >
      <CardContent className="p-2.5">
        <div className="relative">
          {/* Header con logo y botón de expandir (solo en móvil) */}
          <div className="flex justify-between items-center mb-2">
            <div className="pt-2 flex w-full md-phone:justify-center items-center gap-3">
              <Image
                src={logoToUse}
                alt={providerCode}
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
          <div className={`pt-3 pb-3 md-phone:hidden ${expanded ? 'hidden' : 'block'}`}>
            <div className="flex items-start gap-2">
              <Star
                className={`size-6 mt-2 flex-shrink-0 ${isFav
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'text-gray-400 dark:text-gray-500'
                  }`}
                strokeWidth={1.5}
              />
              <div className="flex flex-col">
                <span className="text-xs text-[#535862] dark:text-custom-grayD-100">
                  Cuenta
                </span>
                <span className="text-sm italic font-light text-custom-grayD-800 dark:text-white">
                  {accountDisplayName}
                </span>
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
                  className={wallets.length > 1 && index < wallets.length - 1 ? 'border-b border-gray-200 dark:border-gray-700' : ''}
                >
                  <ReusableWalletCard
                    accountId={wallet.id}
                    details={mapWalletDetails(wallet)}
                    type={wallet.accountType}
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
