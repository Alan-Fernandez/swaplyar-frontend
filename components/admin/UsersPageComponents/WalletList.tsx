'use client';

import { Wallet } from '@/data/types/wallets';
import { WalletLogo, getAccountTypeName } from './walletLogos';

interface WalletsListProps {
  wallets: Wallet[];
  onSelectWallet: (wallet: Wallet) => void;
}

export function WalletsList({ wallets, onSelectWallet }: WalletsListProps) {
  return (
    <div className="divide-y">
      {wallets.map((wallet, index) => {
        const key = wallet.financialAccount.id ?? index;
        return (
          <div
            key={key}
            className="cursor-pointer p-4 transition-colors hover:bg-gray-50 dark:hover:bg-gray-700/50"
            onClick={() => onSelectWallet(wallet)}
          >
            <div className="flex items-start justify-between">
              <div className="flex gap-3">
                <div className="flex items-center justify-center">
                  <WalletLogo wallet={wallet} size="lg" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-medium">{wallet.accountName}</p>
                  </div>
                  <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
                    {getAccountTypeName(
                      wallet.financialAccount.paymentMethod.method,
                      wallet.financialAccount.paymentMethod.emailAccount,
                    )}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <span
                      className={`inline-block h-2 w-2 rounded-full ${
                        wallet.userAccount.status ? 'bg-green-500' : 'bg-red-500'
                      }`}
                    ></span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {wallet.userAccount.status ? 'Activa' : 'Inactiva'}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                {wallet.financialAccount.paymentMethod.currency && (
                  <div className="flex items-center justify-center rounded-full bg-blue-50 p-1.5 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                    <span className="text-xs font-medium">{wallet.financialAccount.paymentMethod.currency}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
