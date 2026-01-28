import { TransactionStatus, TransactionGroupState } from '../../domain/enums/transaction-status.enum';

export const mapStatusToGroup = (status: string): TransactionGroupState => {
  if (!status) return 'rechazada';
  
  const normalizedStatus = status.toLowerCase();

  // Grupos definidos usando el Enum para evitar errores de dedo
  const completedStatuses: string[] = [
    TransactionStatus.COMPLETED, 
    TransactionStatus.APPROVED
  ];
  
  const pendingStatuses: string[] = [
    TransactionStatus.PENDING,
    TransactionStatus.REVIEW_PAYMENT,
    TransactionStatus.MODIFIED,
    TransactionStatus.DISCREPANCY,
    TransactionStatus.REFUND_IN_TRANSIT,
    TransactionStatus.IN_TRANSIT
  ];

  if (completedStatuses.includes(normalizedStatus)) return 'completada';
  if (pendingStatuses.includes(normalizedStatus)) return 'pendiente';
  
  // Cualquier otro estado (rejected, cancelled, failed) cae aquí
  return 'rechazada';
};