'use client';
import { setBannerColor } from '@/src/modules/shared/presentation/utils/setBannerColor';
import { useRef, useState, useEffect } from 'react';
import { MdOutlineClose } from 'react-icons/md';
import { motion } from 'motion/react';
import { bannerService } from '@/src/modules/shared/presentation/utils/bannerService';

const DEFAULT_BANNER_TEXT = 'Estamos trabajando en las funciones de inicio de sesión y registro';
const ANIMATION_SPEED = 50;

function TopPopUp() {
  const [isClosed, setIsClosed] = useState(false);
  const [bannerColor, setBannerColorState] = useState({ bg: '#97D700', text: '#011B5B' });
  const [bannerTexts, setBannerTexts] = useState<string[]>([DEFAULT_BANNER_TEXT]);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  const [forceMarquee, setForceMarquee] = useState(false);
  const [containerWidth, setContainerWidth] = useState(1204);
  const [textWidths, setTextWidths] = useState<number[]>([]);

  const containerRef = useRef<HTMLDivElement>(null);
  const rulerRef = useRef<HTMLSpanElement>(null);

  const handleClose = () => {
    const expiration = new Date().getTime() + 24 * 60 * 60 * 1000; // 24 hours
    const bannerData = {
      text: bannerTexts.join(' - '),
      expiry: expiration,
    };
    localStorage.setItem('closedPublicBanner', JSON.stringify(bannerData));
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
        const activeTexts = publicBanner.textsInfo
          .filter((info) => info.isActive && info.text)
          .map((info) => info.text as string);

        const textsToSet = activeTexts.length > 0 ? activeTexts : [DEFAULT_BANNER_TEXT];
        setBannerTexts(textsToSet);

        const combinedMessage = textsToSet.join(' - ');

        // 24 hours persistence logic
        const storedData = localStorage.getItem('closedPublicBanner');
        if (storedData) {
          const { text, expiry } = JSON.parse(storedData);
          const now = new Date().getTime();

          if (text === combinedMessage && now < expiry) {
            setIsClosed(true);
          } else {
            setIsClosed(false);
            window.dispatchEvent(
              new CustomEvent('topPopupVisibilityChange', {
                detail: { isVisible: true },
              }),
            );
          }
        } else {
          setIsClosed(false);
          window.dispatchEvent(
            new CustomEvent('topPopupVisibilityChange', {
              detail: { isVisible: true },
            }),
          );
        }

        const colors: Record<string, { bg: string; text: string }> = {
          'row-1': { bg: '#97D700', text: '#011B5B' },
          'row-2': { bg: '#7800AD', text: '#EBE7E0' },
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
  }, []);

  // Dynamic Measurement Logic with ResizeObserver
  useEffect(() => {
    if (!containerRef.current || !rulerRef.current) return;

    const observer = new ResizeObserver((entries) => {
      if (!entries[0]) return;
      const cWidth = entries[0].contentRect.width;
      setContainerWidth(cWidth);

      const widths = bannerTexts.map((text) => {
        if (rulerRef.current) {
          rulerRef.current.textContent = text;
          return rulerRef.current.offsetWidth;
        }
        return 0;
      });

      setTextWidths(widths);
      setForceMarquee(widths.some((w) => w > cWidth));
    });

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [bannerTexts]);

  useEffect(() => {
    if (forceMarquee || bannerTexts.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentTextIndex((prev) => (prev + 1) % bannerTexts.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [bannerTexts, forceMarquee]);

  const displayedText = bannerTexts[currentTextIndex] || DEFAULT_BANNER_TEXT;
  const currentTextWidth = textWidths[currentTextIndex] || 100;
  const marqueeDuration = (containerWidth + currentTextWidth) / ANIMATION_SPEED;

  if (isClosed) return null;

  return (
    <div
      className="relative w-full py-[3.5px] lg:py-[1.5px]"
      style={{ backgroundColor: bannerColor.bg, color: bannerColor.text }}
    >
      <span
        ref={rulerRef}
        className="invisible absolute whitespace-nowrap px-4 font-textFont text-xs font-semibold md:text-sm lg:text-lg"
      />
      <div
        ref={containerRef}
        className="relative m-auto flex w-full max-w-[1204px] items-center justify-between overflow-hidden px-4 md:px-8 lg:px-4"
      >
        <div className="relative flex h-[24px] w-full items-center justify-center">
          {forceMarquee ? (
            <motion.p
              key={currentTextIndex}
              initial={{ x: containerWidth }}
              animate={{ x: -currentTextWidth }}
              transition={{ duration: marqueeDuration, ease: 'linear' }}
              onAnimationComplete={() => setCurrentTextIndex((prev) => (prev + 1) % bannerTexts.length)}
              className="absolute left-0 whitespace-nowrap font-textFont text-xs font-semibold md:text-sm lg:text-lg"
            >
              {displayedText}
            </motion.p>
          ) : (
            <motion.p
              key={currentTextIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center font-textFont text-xs font-semibold md:text-sm lg:text-lg"
            >
              {displayedText}
            </motion.p>
          )}
        </div>
        <button
          className="relative z-20 ml-2 text-lg font-extrabold lg:text-2xl"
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
