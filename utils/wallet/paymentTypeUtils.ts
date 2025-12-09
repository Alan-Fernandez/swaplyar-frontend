/**
 * Utilidad para obtener el tipo de cuenta en texto legible
 */

/**
 * Obtiene el nombre legible del tipo de cuenta basado en el método de pago
 * @param method - El método de pago (bank, pix, receiver-crypto, virtual-bank)
 * @param emailAccount - La cuenta de email (para virtual-bank se usa para detectar paypal/wise/payoneer)
 * @returns El nombre legible del tipo de cuenta
 */
export function getAccountTypeName(method: string, emailAccount?: string): string {
  const lowerMethod = method.toLowerCase();

  if (lowerMethod === 'bank') {
    return 'Cuenta Bancaria';
  }

  if (lowerMethod === 'pix') {
    return 'Cuenta Pix';
  }

  if (lowerMethod === 'receiver-crypto') {
    return 'Cuenta Cripto';
  }

  if (lowerMethod === 'virtual-bank') {
    if (emailAccount) {
      const email = emailAccount.toLowerCase();
      if (email.includes('paypal')) return 'Cuenta PayPal';
      if (email.includes('wise')) return 'Cuenta Wise';
      if (email.includes('payoneer')) return 'Cuenta Payoneer';
    }
    return 'Cuenta Banco Virtual';
  }

  return 'Tipo Desconocido';
}

/**
 * Obtiene el tipo normalizado basado en el método de pago y email
 * Útil para matchear con getWalletLogos()
 * @param method - El método de pago
 * @param emailAccount - La cuenta de email
 * @param currency - La moneda (para diferenciar wise_usd vs wise_eur, etc.)
 * @returns El tipo normalizado (ej: 'paypal', 'wise_usd', 'receiver_crypto')
 */
export function getNormalizedPaymentType(
  method: string,
  emailAccount?: string,
  currency?: string
): string {
  const lowerMethod = method.toLowerCase();

  if (lowerMethod === 'bank') return 'bank';
  if (lowerMethod === 'pix') return 'pix';
  if (lowerMethod === 'receiver-crypto') return 'receiver_crypto';

  if (lowerMethod === 'virtual-bank' && emailAccount) {
    const email = emailAccount.toLowerCase();

    if (email.includes('paypal')) return 'paypal';

    if (email.includes('wise')) {
      return currency?.toUpperCase() === 'EUR' ? 'wise_eur' : 'wise_usd';
    }

    if (email.includes('payoneer')) {
      return currency?.toUpperCase() === 'EUR' ? 'payoneer_eur' : 'payoneer_usd';
    }
  }

  return 'bank'; // default fallback
}
