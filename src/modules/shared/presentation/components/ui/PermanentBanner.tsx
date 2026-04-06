'use client';

import React, { useEffect, useState } from 'react';
import { bannerService, BannerResponse } from '@/src/modules/shared/presentation/utils/bannerService';

const AlertIcon = ({ colorIcon }: { colorIcon: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="57" height="50" viewBox="0 0 57 50" fill="none">
    <path
      d="M28.12 17.2569V27.2569M28.12 37.2569H28.145M23.845 4.40686L2.67005 39.7569C2.23347 40.5129 2.00246 41.3701 2.00002 42.2432C1.99758 43.1162 2.22377 43.9747 2.65611 44.7332C3.08845 45.4917 3.71186 46.1237 4.46432 46.5665C5.21677 47.0092 6.07205 47.2473 6.94505 47.2569H49.295C50.168 47.2473 51.0233 47.0092 51.7758 46.5665C52.5282 46.1237 53.1516 45.4917 53.584 44.7332C54.0163 43.9747 54.2425 43.1162 54.2401 42.2432C54.2376 41.3701 54.0066 40.5129 53.57 39.7569L32.395 4.40686C31.9494 3.67213 31.3219 3.06466 30.573 2.64307C29.8242 2.22148 28.9794 2 28.12 2C27.2607 2 26.4159 2.22148 25.6671 2.64307C24.9182 3.06466 24.2907 3.67213 23.845 4.40686Z"
      stroke={colorIcon}
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

interface BannerStyle {
  textColor: string;
  bgColor: string;
  circles?: {
    bg: string;
    c1: string;
    c2: string;
    c3: string;
  };
}

const PermanentBanner = () => {
  const [activeBanners, setActiveBanners] = useState<BannerResponse[]>([]);

  useEffect(() => {
    const fetchBanners = async () => {
      const banners = await bannerService.getActiveBanners();
      // Active Banners
      const filtered = banners.filter((b) => (b.type === 'permanent' || b.type === 'alert') && b.isActive);
      setActiveBanners(filtered);
    };
    fetchBanners();
  }, []);

  const getStyleForBanner = (banner: BannerResponse): BannerStyle => {
    const color = banner.color;

    if (banner.type === 'alert') {
      if (color === 'row-2' || color === 'yellow' || color === 'yellowAlert') {
        return {
          textColor: '#DC6803',
          bgColor: '#FFD056',
          circles: { bg: '#FFD056', c1: '#FFE28A', c2: '#FFF9E6', c3: '#FFF9E6' },
        };
      }
      // Default Alert
      return {
        textColor: '#012A8D',
        bgColor: '#A0B5DA',
        circles: { bg: '#A0B5DA', c1: '#C8D4EB', c2: '#F1F4FA', c3: '#F1F4FA' },
      };
    } else {
      // Permanent Banner
      if (color === 'row-2' || color === 'red' || color === 'redPermanent') {
        return {
          textColor: '#B42318',
          bgColor: 'transparent',
        };
      }
      // Default Permanent
      return {
        textColor: '#535862',
        bgColor: 'transparent',
      };
    }
  };

  if (activeBanners.length === 0) return null;

  const isMultiple = activeBanners.length > 1;

  return (
    <div className="mb-6 flex w-full max-w-7xl items-center gap-4">
      {activeBanners.map((banner) => {
        const style = getStyleForBanner(banner);
        const text = banner.textsInfo
          ?.filter((info) => info.isActive && info.text)
          .map((info) => info.text)
          .join(' - ');

        if (!text) return null;

        return (
          <div
            key={banner.bannerId}
            className={`relative flex min-h-[110px] items-center overflow-hidden rounded-2xl border-[3px] p-4 transition-opacity duration-200 ${
              isMultiple ? 'flex-1' : 'w-full'
            }`}
            style={{
              borderColor: style.textColor,
              backgroundColor: style.circles ? style.circles.bg : style.bgColor,
              color: style.textColor,
            }}
          >
            {/* Circles */}
            {style.circles && (
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div
                  className="absolute rounded-full"
                  style={{
                    width: '900px',
                    height: '900px',
                    left: '-455px',
                    top: '-388px',
                    backgroundColor: style.circles.c1,
                  }}
                />
                <div
                  className="absolute rounded-full"
                  style={{
                    width: '600px',
                    height: '600px',
                    left: '-305px',
                    top: '-238px',
                    backgroundColor: style.circles.c2,
                  }}
                />
                <div
                  className="absolute rounded-full"
                  style={{
                    width: '300px',
                    height: '300px',
                    left: '-150px',
                    top: '-88px',
                    backgroundColor: style.circles.c3,
                  }}
                />
              </div>
            )}

            {/* Content */}
            <div className="relative z-10 flex w-full items-center gap-5">
              <div className="flex h-[45px] w-[52px] items-center">
                <AlertIcon colorIcon={style.textColor} />
              </div>
              <h1 className="font-textFont text-[16px] font-semibold leading-5 tracking-[0]">{text}</h1>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default PermanentBanner;
