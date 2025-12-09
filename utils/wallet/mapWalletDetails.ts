import type { PaymentAccount } from '@/types/paymentAccounts';
import type { BankAccountResponseDto } from '@/types/paymentAccounts/bankAccounts.types';
import type { VirtualBankAccountResponseDto } from '@/types/paymentAccounts/virtualBankAccounts.types';
import type { CryptoAccountResponseDto } from '@/types/paymentAccounts/cryptoAccounts.types';

interface DetailItem {
  label: string;
  value: string;
  align?: 'right' | 'center' | 'left';
}

export function mapWalletDetails(account: PaymentAccount): DetailItem[][] {
  const safe = (val: any) => (val !== undefined && val !== null ? String(val) : '-');

  switch (account.accountType) {
    case 'bank': {
      const details = account.details as BankAccountResponseDto;
      return [[
        { label: 'Titular', value: safe(details.holderName) },
        { label: 'DNI | CUIL', value: safe(details.documentValue) },
        { label: 'Nombre del banco', value: safe(details.bankName) },
        { label: 'CBU | CVU | ALIAS', value: safe(details.accountNumber) },
      ]];
    }

    case 'virtual_bank': {
      const details = account.details as VirtualBankAccountResponseDto;
      return [[
        { label: 'Titular', value: safe(account.accountName) },
        { label: 'Correo electrónico', value: safe(details.emailAccount) },
      ]];
    }

    case 'crypto': {
      const details = account.details as CryptoAccountResponseDto;
      return [[
        { label: 'Red', value: safe(details.cryptoNetwork?.title) },
        { label: 'Dirección de billetera', value: safe(details.walletAddress) },
      ]];
    }

    default:
      return [[{ label: 'Cuenta', value: safe(account.accountName) }]];
  }
}
