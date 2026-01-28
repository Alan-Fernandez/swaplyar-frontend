import { MappedWallet } from '@/src/modules/wallet/domain/types/wallets';

interface DetailItem {
  label: string;
  value: string;
  align?: 'right' | 'center' | 'left';
}

export function mapWalletDetails(wallet: MappedWallet): DetailItem[][] {
  const safe = (val: any) => (val !== undefined && val !== null ? String(val) : '-');

  if (!wallet.details || wallet.details.length === 0) {
    return [[{ label: 'Sin información', value: '-' }]];
  }

  return wallet.details.map((detail) => {
    const titular = `${detail.firstName || ''} ${detail.lastName || ''}`.trim() || wallet.accountName;

    switch (wallet.type) {
      case 'virtual_bank':
      case 'paypal':
      case 'payoneer':
      case 'wise':
        return [
          { label: 'Titular', value: safe(titular) },
          { label: 'Correo electrónico', value: safe(detail.emailAccount) },
        ];

      case 'bank':
        return [
          { label: 'Titular', value: safe(titular) },
          { label: 'DNI | CUIL', value: safe(detail.documentValue) },
          { label: 'Nombre del banco', value: safe(detail.bankName) },
          { label: 'CBU | CVU | ALIAS', value: safe(detail.sendMethodValue) },
        ];

      case 'receiver_crypto':
        return [
          { label: 'Red', value: safe(detail.network) },
          { label: 'Dirección de billetera', value: safe(detail.wallet) },
        ];

      case 'pix':
        return [
          { label: 'Titular', value: safe(titular) },
          { label: 'Clave PIX', value: safe(detail.pixValue) },
          { label: 'CPF', value: safe(detail.cpf) },
        ];

      default:
        return [{ label: 'Cuenta', value: safe(wallet.accountName) }];
    }
  });
}
