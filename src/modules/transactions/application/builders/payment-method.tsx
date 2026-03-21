export function buildPaymentMethod(selectedSystem: string, details: Record<string, string>) {
  // 1. Limpiamos el ID (ej: "paypal_brl" -> "paypal")
  const baseSystem = selectedSystem.split('_')[0].toLowerCase();

  const bankFamily = ['bank', 'uala', 'lemon', 'mercado', 'transfer-pesos-argentinos', 'brubank', 'naranja'];
  const cryptoFamily = ['tether', 'binance', 'crypto', 'bitcoin', 'ethereum'];
  const emailFamily = ['paypal', 'pay', 'skrill', 'payoneer', 'wise'];

  if (emailFamily.some((id) => baseSystem.includes(id))) {
    return {
      platformId: 'virtual_bank',
      method: 'virtual-bank',
      type: details.type || '',
      virtualBank: {
        currency: details.currency || 'USD',
        emailAccount: details.email_account || '',
        transferCode: details.transfer_code || '',
      },
    };
  }

  if (bankFamily.some((id) => baseSystem.includes(id))) {
    return {
      platformId: 'bank',
      method: 'bank',
      bank: {
        currency: details.currency || 'ARS',
        bankName: details.bank_name || '',
        sendMethodKey: details.send_method_key || '',
        sendMethodValue: details.send_method_value || '',
        documentType: details.document_type || '',
        documentValue: details.document_value || '',
      },
    };
  }

  if (cryptoFamily.some((id) => baseSystem.includes(id))) {
    return {
      platformId: 'receiver_crypto',
      method: 'receiver-crypto',
      receiverCrypto: {
        currency: details.currency || 'USDT',
        network: details.network || '',
        wallet: details.wallet || '',
      },
    };
  }

  if (baseSystem.includes('pix')) {
    return {
      platformId: 'pix',
      method: 'pix',
      pix: {
        pixId: details.pixId || '123',
        pixKey: details.pixKey || '',
        pixValue: details.pixValue || '',
        cpf: details.cpf || '',
      },
    };
  }

  // Fallback seguro en lugar de crashear la app
  console.warn(`⚠️ Método de cobro no mapeado: ${selectedSystem}. Usando fallback bancario.`);
  return {
    platformId: 'bank',
    method: 'bank',
    bank: {
      currency: details.currency || 'ARS',
      bankName: details.bank_name || '',
      sendMethodKey: details.send_method_key || '',
      sendMethodValue: details.send_method_value || '',
      documentType: details.document_type || '',
      documentValue: details.document_value || '',
    },
  };
}

export function BuildSenderMethod(selectedSystem: string) {
  const baseSystem = selectedSystem.split('_')[0].toLowerCase();

  const bankFamily = ['bank', 'uala', 'lemon', 'mercado', 'transfer-pesos-argentinos', 'brubank', 'naranja'];
  const cryptoFamily = ['tether', 'binance', 'crypto', 'bitcoin', 'ethereum'];

  if (baseSystem.includes('paypal') || baseSystem === 'pay') {
    return { platformId: 'virtual_bank', method: 'virtual-bank', type: 'paypal' };
  }
  if (baseSystem.includes('payoneer')) {
    return { platformId: 'virtual_bank', method: 'virtual-bank', type: 'payoneer' };
  }
  if (baseSystem.includes('wise')) {
    return { platformId: 'virtual_bank', method: 'virtual-bank', type: 'wise' };
  }

  if (bankFamily.some((id) => baseSystem.includes(id))) {
    return { platformId: 'bank', method: 'bank' };
  }

  if (cryptoFamily.some((id) => baseSystem.includes(id))) {
    return { platformId: 'receiver_crypto', method: 'receiver-crypto' };
  }

  if (baseSystem.includes('pix')) {
    return { platformId: 'pix', method: 'pix' };
  }

  // Fallback seguro en lugar de crashear
  console.warn(`⚠️ Método de envío no mapeado: ${selectedSystem}. Usando fallback bancario.`);
  return { platformId: 'bank', method: 'bank' };
}
