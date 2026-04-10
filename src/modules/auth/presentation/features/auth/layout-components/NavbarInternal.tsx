'use client';
import {
  SwaplyArLogoComplete,
  SwaplyArLogoSolo,
  SwaplyArlogoWhite,
  SwaplyArlogoMobileWhite,
} from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import Switch from '@/src/modules/shared/presentation/components/navigation/top-menu/switch';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { bannerService } from '@/src/modules/shared/presentation/utils/bannerService';
import CerrarSesion from '@/src/modules/shared/presentation/components/icons/icons-internal/CerrarSesion/CerrarSesion';
import { MdOutlineClose } from 'react-icons/md';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { NavIcons } from './NavIcons';
import NavMenuDesplegableTablet from './NavMenuDesplegableTablet';
import NavFotoDePerfil from './NavFotoDePerfil';

const ANIMATION_SPEED = 40;

const NavbarInternal = () => {
  const { isDark, mounted } = useDarkTheme();
  const pathname = usePathname();
  const isActive = pathname.split('/')[3];

  const [bannerTexts, setBannerTexts] = useState<string[]>([]);
  const [isClosed, setIsClosed] = useState(false);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [forceMarquee, setForceMarquee] = useState(false);
  const [containerWidth, setContainerWidth] = useState(0);
  const [textWidths, setTextWidths] = useState<number[]>([]);

  const containerRef = useRef<HTMLDivElement>(null);
  const rulerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fetchUserBanner = async () => {
      const userBanner = await bannerService.getUserBanner();
      if (userBanner && userBanner.isActive && userBanner.textsInfo.length > 0) {
        const activeTexts = userBanner.textsInfo
          .filter((info) => info.isActive && info.text)
          .map((info) => info.text as string);
        setBannerTexts(activeTexts);

        const combinedMessage = activeTexts.join(' - ');
        const storedData = localStorage.getItem('closedUserBanner');
        if (storedData) {
          const { text, expiry } = JSON.parse(storedData);
          const now = new Date().getTime();
          if (text === combinedMessage && now < expiry) {
            setIsClosed(true);
          }
        }
      }
    };
    fetchUserBanner();
  }, []);

  const handleClose = () => {
    const expiration = new Date().getTime() + 24 * 60 * 60 * 1000;
    const bannerData = {
      text: bannerTexts.join(' - '),
      expiry: expiration,
    };
    localStorage.setItem('closedUserBanner', JSON.stringify(bannerData));
    setIsClosed(true);
  };

  useEffect(() => {
    if (!containerRef.current || !rulerRef.current || bannerTexts.length === 0) return;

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
  if (!mounted) {
    return (
      <div
        className="sticky top-0 z-[1000] w-full"
        style={{
          backgroundColor: 'inherit',
          visibility: 'hidden',
          height: '128px',
        }}
      />
    );
  }

  const displayedText = bannerTexts[currentTextIndex] || '';
  const currentTextWidth = textWidths[currentTextIndex] || 0;
  const marqueeDuration = (containerWidth + currentTextWidth) / ANIMATION_SPEED;

  return (
    <header className="sticky top-0 z-[1000] w-full">
      <div className="bg-white dark:bg-lightText">
        <div className="flex h-16 items-center justify-between mini-phone:mx-8 xs:mx-10 md:mx-20 xl:mx-auto xl:max-w-screen-desktop">
          <Link href="/es/auth/solicitud" className="flex-shrink-0">
            <Image
              src={isDark ? SwaplyArlogoMobileWhite : SwaplyArLogoComplete}
              className="hidden max-h-14 w-full max-w-[200px] mini-phone:block"
              alt="Cambiar saldo online"
              width={200}
              height={80}
            />
            <Image
              src={isDark ? SwaplyArlogoWhite : SwaplyArLogoSolo}
              className="max-h-14 w-full max-w-[56px] mini-phone:hidden"
              alt="Cambiar saldo online"
              width={200}
              height={80}
            />
          </Link>

          {/* User Banner */}
          <div
            ref={containerRef}
            className="relative mx-4 flex h-full flex-1 items-center justify-center overflow-hidden"
          >
            <span
              ref={rulerRef}
              className="invisible absolute whitespace-nowrap px-4 font-textFont text-xs font-semibold"
            />
            {bannerTexts.length > 0 && !isClosed && (
              <div className="relative flex h-[24px] w-full items-center justify-center">
                <div className="relative flex-1 overflow-hidden">
                  {forceMarquee ? (
                    <motion.p
                      key={currentTextIndex}
                      initial={{ x: containerWidth }}
                      animate={{ x: -currentTextWidth }}
                      transition={{ duration: marqueeDuration, ease: 'linear' }}
                      onAnimationComplete={() => {
                        setCurrentTextIndex((prev) => (prev + 1) % bannerTexts.length);
                      }}
                      className="absolute left-0 whitespace-nowrap font-textFont text-xs font-semibold text-lightText dark:text-darkText md:text-sm"
                    >
                      {displayedText}
                    </motion.p>
                  ) : (
                    <motion.p
                      key={currentTextIndex}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center font-textFont text-xs font-semibold text-lightText dark:text-darkText md:text-sm"
                    >
                      {displayedText}
                    </motion.p>
                  )}
                </div>
                <button
                  onClick={handleClose}
                  className="relative z-20 ml-2 text-lg font-bold text-lightText opacity-70 transition-opacity hover:opacity-100 dark:text-darkText lg:text-xl"
                >
                  <MdOutlineClose />
                </button>
              </div>
            )}
          </div>

          <div className="flex-shrink-0">
            <Switch />
          </div>
        </div>
      </div>

      <div className="flex h-16 w-full">
        <div
          className={`min-w-4 sm:min-w-6 md:min-w-10 lg:min-w-14 xl:min-w-16 xl:flex-1 xl:flex-grow ${isDark ? 'bg-custom-whiteD' : 'bg-nav-blue'}`}
        />
        <div className="flex max-w-screen-desktop flex-grow xs:px-0 xl:w-[1204px]">
          <div className="flex h-full w-full items-center">
            <NavFotoDePerfil isDark={isDark} isActive={isActive} />

            <span className={`h-full flex-1 grow ${isDark ? 'bg-custom-whiteD' : 'bg-nav-blue'}`}></span>

            <div className={`-ml-[1px] hidden h-full lg:flex lg:max-w-[460px]`}>
              <NavIcons />
            </div>

            <div className={`h-full max-w-10 flex-1 grow ${isDark ? 'bg-custom-whiteD' : 'bg-nav-blue'}`} />

            <button onClick={() => signOut()} className="block md-phone:hidden lg:block">
              <CerrarSesion />
            </button>
            <NavMenuDesplegableTablet isDark={isDark} isActive={isActive} />
          </div>
        </div>
        <div
          className={`min-w-4 sm:min-w-6 md:min-w-10 lg:min-w-14 xl:min-w-16 xl:flex-1 xl:flex-grow ${isDark ? 'bg-custom-whiteD' : 'bg-nav-blue'}`}
        />
      </div>
    </header>
  );
};

export default NavbarInternal;
