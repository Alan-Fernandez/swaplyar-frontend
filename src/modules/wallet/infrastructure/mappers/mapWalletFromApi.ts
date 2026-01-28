import { MappedWallet } from '@/src/modules/wallet/domain/types/wallets';

export function mapWalletFromApi(apiWallet: any): MappedWallet | null {
  if (!apiWallet?.userAccount?.accountId || !apiWallet?.financialAccount?.paymentMethod) {
    return null;
  }

  const mainId = apiWallet.userAccount.accountId;
  const paymentMethod = apiWallet.financialAccount.paymentMethod;
  const financialAccount = apiWallet.financialAccount;

  return {
    id: mainId,
    type: paymentMethod.platformId,
    accountName: apiWallet.accountName || 'Sin Nombre',
    currency: paymentMethod.currency || '',
    status: apiWallet.userAccount.status || false,
    details: [
      {
        detailId: paymentMethod.id,
        firstName: financialAccount.firstName,
        lastName: financialAccount.lastName,
        type: paymentMethod.method,
        virtualBankType: paymentMethod.type || null, // wise, paypal, payoneer, etc.
        // Bank fields
        bankName: paymentMethod.bankName,
        sendMethodKey: paymentMethod.sendMethodKey,
        sendMethodValue: paymentMethod.sendMethodValue,
        documentType: paymentMethod.documentType,
        documentValue: paymentMethod.documentValue,
        // Virtual bank fields
        emailAccount: paymentMethod.emailAccount,
        email: paymentMethod.emailAccount,
        // PIX fields
        pixValue: paymentMethod.pixValue,
        cpf: paymentMethod.cpf,
        // Crypto fields
        wallet: paymentMethod.wallet,
        network: paymentMethod.network,
        currency: paymentMethod.currency,
        userAccount: apiWallet.userAccount,
      },
    ],
  };
}
