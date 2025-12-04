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
  document_value?: string;
  cpf?: string;

  // Campos bancarios
  nombreBanco?: string;
  bankName?: string;
  numeroCuenta?: string;
  accountNumber?: string;
  accountName?: string;
  iban?: string;
  swift?: string;

  // Campos de billetera virtual
  correo?: string;
  email?: string;
  emailAccount?: string;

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
  paymentProviderId?: string;
  countryCode?: string;

  // Campos adicionales
  details?: string | { fieldKey: string; fieldValue: string }[];
  cvu?: string;
}
