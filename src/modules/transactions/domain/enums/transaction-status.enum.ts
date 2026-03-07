export enum TransactionStatus {
  COMPLETED = 'completed',
  APPROVED = 'approved',
  PENDING = 'pending',
  REVIEW_PAYMENT = 'review_payment',
  MODIFIED = 'modified',
  DISCREPANCY = 'discrepancy',
  REFUND_IN_TRANSIT = 'refund_in_transit',
  IN_TRANSIT = 'in_transit',
  REJECTED = 'rejected',
  CANCELLED = 'cancelled',
  FAILED = 'failed',
}

export type TransactionGroupState = 'completada' | 'pendiente' | 'rechazada';
