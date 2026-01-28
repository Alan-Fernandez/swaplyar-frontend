import React from 'react';
import Slider from '@mui/material/Slider';
import { star, yellowStar } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
import Image from 'next/image';

function AmountTransactions({ amountTotal, totalTransactions }: { amountTotal: number; totalTransactions: number }) {
  const arrayStars = [star, star, star, star, star];
  const yellowStarsCount = Math.min(totalTransactions, 5);

  // Asegurarnos que amountTotal es un número válido
  const safeAmountTotal = Number.isFinite(amountTotal) ? Math.min(amountTotal, 500) : 0;

  return (
    <div className="h-[113px] w-full max-w-[326px]">
      <div className="flex w-full justify-center gap-4">
        {arrayStars.map((star, index) => (
          <Image
            key={index}
            src={index < yellowStarsCount ? yellowStar : star}
            alt="Star"
            width={25}
            height={25}
            className="mini-phone:h-8 mini-phone:w-8 xs-mini-phone:h-[50px] xs-mini-phone:w-[50px]"
          />
        ))}
      </div>
      <div className="flex h-[59px] items-end">
        <Slider
          value={safeAmountTotal}
          max={500}
          aria-label="Transaction amount slider"
          valueLabelDisplay="on"
          slotProps={{
            valueLabel: {
              style: {
                backgroundColor: '#C2D4FF',
                color: '#012A8E',
              },
            },
          }}
          sx={{
            '& .MuiSlider-rail': {
              backgroundColor: '#C2D4FF',
            },
            '& .MuiSlider-track': {
              backgroundColor: '#012A8E',
            },
            '& .MuiSlider-thumb': {
              backgroundColor: '#012A8E',
              '&:hover, &.Mui-focusVisible': {
                boxShadow: 'none',
              },
            },
            '& .MuiSlider-valueLabel': {
              // Selector adicional para asegurar el estilo
              backgroundColor: '#C2D4FF',
              color: '#012A8E',
              fontSize: '12px',
              fontWeight: 'bold',
            },
            pointerEvents: 'none',
          }}
        />
      </div>
    </div>
  );
}

export default AmountTransactions;
