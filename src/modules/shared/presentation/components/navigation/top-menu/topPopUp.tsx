'use client';
import { setBannerColor } from '@/src/modules/shared/presentation/utils/setBannerColor';
import { useState, useEffect } from 'react';
import { MdOutlineClose } from 'react-icons/md';
import { motion } from 'motion/react';
import { bannerService } from '@/src/modules/shared/presentation/utils/bannerService';

const DEFAULT_BANNER_TEXT = 'Estamos trabajando en las funciones de inicio de sesión y registro';

function TopPopUp() {
  const [isClosed, setIsClosed] = useState(false);
  const [bannerColor, setBannerColorState] = useState({ bg: '#97D700', text: '#011B5B' });
  const [bannerText, setBannerText] = useState(DEFAULT_BANNER_TEXT);

  const handleClose = () => {
    sessionStorage.setItem('closedBannerText', bannerText);
    setIsClosed(true);

    window.dispatchEvent(
      new CustomEvent('topPopupVisibilityChange', {
        detail: { isVisible: false },
      }),
    );
  };

  useEffect(() => {
    const fetchPublicBanner = async () => {
      const publicBanner = await bannerService.getPublicBanner();

      if (publicBanner && publicBanner.textsInfo.length > 0) {
        // Concatenate message
        const activeTexts = publicBanner.textsInfo
          .filter((info) => info.isActive && info.text)
          .map((info) => info.text);

        const finalMessage = activeTexts.length > 0 ? activeTexts.join(' - ') : DEFAULT_BANNER_TEXT;
        setBannerText(finalMessage);

        // Visibility logic
        const closedText = sessionStorage.getItem('closedBannerText');
        if (closedText === finalMessage) {
          setIsClosed(true);
        } else {
          setIsClosed(false);
          // Update visibility
          window.dispatchEvent(
            new CustomEvent('topPopupVisibilityChange', {
              detail: { isVisible: true },
            }),
          );
        }

        const colors: Record<string, { bg: string; text: string }> = {
          'row-1': { bg: '#97D700', text: '#011B5B' }, // Green
          'row-2': { bg: '#7800AD', text: '#EBE7E0' }, // Purple
        };

        if (publicBanner.color && colors[publicBanner.color]) {
          setBannerColorState(colors[publicBanner.color]);
        } else {
          setBannerColorState(setBannerColor());
        }
      } else {
        setBannerColorState(setBannerColor());
      }
    };

    fetchPublicBanner();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (isClosed) {
    return null;
  }

  return (
    <div
      className="relative w-full py-[3.5px] lg:py-[1.5px]"
      style={{
        backgroundColor: bannerColor.bg,
        color: bannerColor.text,
      }}
    >
      <div className="relative m-auto flex w-full max-w-[1204px] items-center justify-between px-4 md:px-8 lg:px-4">
        <div className="mask-gradient-popup w-full overflow-hidden xs:hidden md:text-sm lg:text-lg">
          <motion.p
            animate={{ x: ['100%', '-100%'] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            className="min-w-[370px] whitespace-nowrap text-center font-textFont text-xs font-semibold"
          >
            {bannerText}
          </motion.p>
        </div>
        <p className="hidden w-full text-center font-textFont text-xs font-semibold xs:block md:text-sm lg:text-[16px]">
          {bannerText}
        </p>
        <button
          className="ml-2 text-lg font-extrabold lg:text-2xl"
          style={{ color: bannerColor.text }}
          onClick={handleClose}
        >
          <MdOutlineClose />
        </button>
      </div>
    </div>
  );
}

export default TopPopUp;
