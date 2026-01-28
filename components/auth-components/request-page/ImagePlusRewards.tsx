'use client';

import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import Image from 'next/image';
import { plusRewardsDark, plusRewardsLight } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';

export const ImagePlusRewards = () => {
  const { isDark } = useDarkTheme();
  return (
    <>
      {isDark ? (
        <Image
          src={plusRewardsDark}
          alt="Plus Rewards"
          width={187.5}
          height={96}
          className="object-cover xs-mini-phone:w-[220px] md-phone:w-[260px]"
        />
      ) : (
        <Image
          src={plusRewardsLight}
          alt="Plus Rewards"
          width={187.5}
          height={96}
          className="object-cover xs-mini-phone:w-[220px] md-phone:w-[260px]"
        />
      )}
    </>
  );
};
