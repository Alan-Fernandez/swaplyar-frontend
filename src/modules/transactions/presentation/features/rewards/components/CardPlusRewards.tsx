'use client';
import React from 'react';
import CardBlue from '@/src/modules/transactions/presentation/features/rewards/components/CardBlue';
import CardYellow from '@/src/modules/transactions/presentation/features/rewards/components/CardYellow';

interface CardProps {
  memberCode: string;
  showVerify: boolean;
  setShowVerify: React.Dispatch<React.SetStateAction<boolean>>;
  verifiedStatus: string;
  sessionCardBlueYellow: boolean;
}

export const CardPlusRewards: React.FC<CardProps> = ({
  verifiedStatus,
  sessionCardBlueYellow,
  memberCode,
  showVerify,
  setShowVerify,
}) => {
  return (
    <>
      {sessionCardBlueYellow == true ? (
        <CardBlue memberCode={memberCode} />
      ) : sessionCardBlueYellow == false ? (
        <CardYellow
          showVerify={showVerify}
          setShowVerify={setShowVerify}
          verifiedStatus={verifiedStatus}
          memberCode={memberCode}
        />
      ) : (
        <div>cargando</div>
      )}
    </>
  );
};
