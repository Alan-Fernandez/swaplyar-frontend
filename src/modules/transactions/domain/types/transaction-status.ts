import { mapStatusToGroup } from '@/src/modules/transactions/infrastructure/mappers/transaction-status.mapper';
import { TransactionGroupState } from '@/src/modules/transactions/domain/enums/transaction-status.enum';

export type EstadoGrupo = TransactionGroupState;
export const mapEstadoToGrupo = mapStatusToGroup;
