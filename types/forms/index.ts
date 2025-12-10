/**
 * Form Data Types
 * Tipos centralizados para formularios de la aplicación
 */

/**
 * AccountFormData - Datos del formulario de agregar/editar cuentas de pago
 * Combina campos del formulario antiguo y nuevos para Payment Accounts
 */
export interface AccountFormData {
  // ===== CAMPOS LEGACY (NO USAR EN CÓDIGO NUEVO) =====
  /**
   * @deprecated Use `firstName` instead
   */
  nombre?: string;
  
  /**
   * @deprecated Use `lastName` instead
   */
  apellido?: string;
  
  /**
   * @deprecated Use `documentValue` instead
   */
  dni?: string;
  
  /**
   * @deprecated Use `documentValue` instead (for Brazilian documents)
   */
  cpf?: string;
  
  /**
   * @deprecated Use `network` or `cryptoNetworkId` instead
   */
  red?: string;
  
  /**
   * @deprecated Use `wallet` instead
   */
  walletAddress?: string;
  
  /**
   * @deprecated PIX not yet implemented - pending backend integration
   */
  pix_key?: string;
  
  /**
   * @deprecated PIX not yet implemented - pending backend integration
   */
  pix_value?: string;
  
  /**
   * @deprecated Use `pixValue` instead (consistent naming)
   */
  pixValue?: string;
  
  /**
   * @deprecated Use `accountType` instead
   */
  tipoCuenta?: string;
  
  /**
   * @deprecated Use `countryId` instead
   */
  pais?: string;
  
  /**
   * @deprecated Legacy field, no longer used
   */
  cvu?: string;
  
  /**
   * @deprecated Legacy field, use specific typed fields instead
   */
  details?: string | Array<{ 
    fieldKey: string; 
    fieldLabel?: string;
    fieldValue: string;
    isEncrypted?: boolean;
  }>;

  // ===== CAMPOS ACTUALES (Payment Accounts API) =====
  
  // Identificación personal
  firstName?: string;
  lastName?: string;

  // Documentación
  documentType?: string;
  documentValue?: string;

  // Bancarios
  bankName?: string;
  accountNumber?: string;
  iban?: string;
  swift?: string;

  // Billetera virtual
  emailAccount?: string;
  accountAlias?: string;

  // Criptomoneda
  wallet?: string;
  network?: string;
  cryptoNetworkId?: string; // UUID de la red crypto
  tagOrMemo?: string;

  // Configuración
  currency?: string;
  paymentProviderId: string; // UUID del proveedor de pago
  countryId?: string; // UUID del país
  accountType?: string;
  ownerType?: 'individual' | 'business';
  isActive?: boolean;
}
