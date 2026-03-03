export interface RequestAccountDeletionDto {
  reason: string;
  comments?: string;
}

export interface AccountDeletionConfirmPayload {
  code: string; 
}

export interface UserSummaryDto {
  totalCompletedTransactions: number;
  activeTransactionsCount: number;
  totalRewardsQuantity: number;
  canDeleteAccount: boolean;
  deletionBlockReason?: string | null;
}

export interface UserSummaryResponse {
  data: UserSummaryDto;
}