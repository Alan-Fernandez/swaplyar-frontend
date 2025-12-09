/**
 * Form Data Types
 * Tipos centralizados para formularios de la aplicación
 */

/**
 * AccountFormData - Datos del formulario de agregar/editar cuentas de pago
 * Combina campos del formulario antiguo y nuevos para Payment Accounts
 */
export interface AccountFormData {
  // Campos de identificación básicos
  nombre?: string;
  apellido?: string;
  firstName?: string;
  lastName?: string;

  // Campos de documento
  documentType?: string;
  dni?: string;
  documentValue?: string;
  cpf?: string;

  // Campos bancarios
  bankName?: string;
  accountNumber?: string;
  iban?: string;
  swift?: string;

  // Campos de billetera virtual
  emailAccount?: string;
  accountAlias?: string;

  // Campos de criptomoneda
  wallet?: string;
  walletAddress?: string;
  red?: string;
  network?: string;
  cryptoNetworkId?: string;
  tagOrMemo?: string;

  // Campos de PIX
  pix_key?: string;
  pix_value?: string;
  pixValue?: string;

  // Campos de moneda y configuración
  currency?: string;
  tipoCuenta?: string;
  pais?: string;

  // Campos específicos para Payment Accounts
  paymentProviderId: string;
  countryId?: string;
  accountType?: string;
  ownerType?: 'individual' | 'business';
  isActive?: boolean;

  // Campos adicionales
  details?: string | Array<{ 
    fieldKey: string; 
    fieldLabel?: string;
    fieldValue: string;
    isEncrypted?: boolean;
  }>;
  cvu?: string;
}
