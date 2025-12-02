'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import { useDarkTheme } from '@/components/ui/theme-Provider/themeProvider';
import CustomInput from '@/components/ui/Input/CustomInput';
import { normalizeType } from '@/components/admin/utils/normalizeType';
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
} from '@/utils/assets/imgDatabaseCloudinary';
import { MappedWallet } from '@/types/wallets';

interface WalletSelectProps {
  filteredWallets: MappedWallet[];
  selectedWalletId: string | null;
  onChange: (walletId: string) => void;
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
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
      return { logo: BankImg, logoDark: BankDarkImg };
    default:
      return { logo: '/icons/default.svg', logoDark: '/icons/default.svg' };
  }
};

export default function WalletTypeSelector({ filteredWallets, selectedWalletId, onChange, isOpen, setIsOpen }: WalletSelectProps) {
  const { isDark } = useDarkTheme();
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Solo buscar wallet si selectedWalletId tiene un valor válido (no vacío)
  const selectedWallet = selectedWalletId && selectedWalletId.trim() !== '' 
    ? filteredWallets.find((w) => w.id === selectedWalletId)
    : null;

  // Detect clicks outside the dropdown to close it
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleOptionClick = (walletId: string) => {
    onChange(walletId);
    setIsOpen(false);
  };

  return (
    <div ref={dropdownRef} className="relative w-full">
      <div
        className="relative w-full cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <CustomInput
          label="Seleccione una Billetera"
          value={!isOpen ? selectedWallet?.accountName ?? '' : ''}
          readOnly
          isSelect={true}
          classNameInput={clsx('cursor-pointer', selectedWallet && 'text-transparent')}
        >
          <>
            {selectedWallet && (
              <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center justify-center">
                <Image
                  src={
                    isDark
                      ? getWalletLogos(
                          normalizeType(selectedWallet.type, selectedWallet.details?.[0]?.virtualBankType || selectedWallet.details?.[0]?.type, selectedWallet.currency),
                        ).logoDark
                      : getWalletLogos(
                          normalizeType(selectedWallet.type, selectedWallet.details?.[0]?.virtualBankType || selectedWallet.details?.[0]?.type, selectedWallet.currency),
                        ).logo
                  }
                  alt={selectedWallet.accountName}
                  width={120}
                  height={50}
                  className="h-auto w-[70px] md:w-[80px] object-contain"
                />
              </div>
            )}
            <ChevronDown
              className={`absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
            />
          </>
        </CustomInput>
      </div>

      {/* Dropdown con opciones */}
      {isOpen && (
        <motion.ul
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          className={`scrollable-list relative top-full mt-1 z-10 w-full max-h-64 overflow-y-auto rounded-[32px] pl-2 ${isDark ? 'bg-custom-grayD-800' : 'bg-custom-whiteD'}`}
        >
          {filteredWallets.map((wallet) => {
            const normalizedWalletType = normalizeType(wallet.type, wallet.details?.[0]?.virtualBankType || wallet.details?.[0]?.type, wallet.currency);
            const { logo, logoDark } = getWalletLogos(normalizedWalletType);

            return (
              <li
                key={wallet.id}
                onClick={() => handleOptionClick(wallet.id)}
                className={clsx(
                  'scrollable-list flex cursor-pointer items-center justify-center gap-2 my-2 mx-2 rounded-full font-textFont px-2 py-2',
                  isDark ? 'text-custom-whiteD hover:bg-custom-grayD-700' : 'text-inputLight hover:bg-custom-whiteD-500',
                  {
                    [isDark ? 'bg-custom-grayD-700 text-custom-whiteD' : 'bg-custom-whiteD-500']:
                      selectedWalletId === wallet.id,
                  },
                )}
              >
                <Image
                  src={isDark ? logoDark : logo}
                  alt={wallet.accountName}
                  width={120}
                  height={60}
                  className="h-auto w-[120px] object-contain"
                />
              </li>
            );
          })}
        </motion.ul>
      )}
    </div>
  );
}
