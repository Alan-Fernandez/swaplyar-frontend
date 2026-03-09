'use client';
import React from 'react';
import dynamic from 'next/dynamic';
const SwaplyPlusRewards = dynamic(
  () => import('@/src/modules/transactions/presentation/features/rewards/SwaplyPlusRewards'),
  {
    ssr: false,
  },
);

export interface PlusRewards {
  inscriptionDate: string;
  rewardsPerYear: number;
  rewardsPerMonth: number;
}
const CardPlus = () => {
  const RewardsData: PlusRewards = {
    inscriptionDate: '5 jun 2025',
    rewardsPerYear: 5,
    rewardsPerMonth: 3,
  };
  return (
    <>
      <SwaplyPlusRewards RewardsData={RewardsData} />
    </>
  );
};

export default CardPlus;
