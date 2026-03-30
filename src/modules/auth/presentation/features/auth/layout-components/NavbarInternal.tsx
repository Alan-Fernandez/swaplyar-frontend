'use client';
import {
  SwaplyArLogoComplete,
  SwaplyArLogoSolo,
  SwaplyArlogoWhite,
  SwaplyArlogoMobileWhite,
} from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import Switch from '@/src/modules/shared/presentation/components/navigation/top-menu/switch';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { bannerService } from '@/src/modules/shared/presentation/utils/bannerService';
import CerrarSesion from '@/src/modules/shared/presentation/components/icons/icons-internal/CerrarSesion/CerrarSesion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { NavIcons } from './NavIcons';
import NavMenuDesplegableTablet from './NavMenuDesplegableTablet';
import NavFotoDePerfil from './NavFotoDePerfil';

const NavbarInternal = () => {
  const { isDark, mounted } = useDarkTheme();
  const pathname = usePathname();
  const isActive = pathname.split('/')[3];

  const [bannerUserText, setBannerUserText] = useState<string | null>(null);

  useEffect(() => {
    const fetchUserBanner = async () => {
      const userBanner = await bannerService.getUserBanner();
      if (userBanner && userBanner.isActive && userBanner.textsInfo.length > 0) {
        const activeTexts = userBanner.textsInfo
          .filter((info: any) => info.isActive && info.text)
          .map((info: any) => info.text);
        setBannerUserText(activeTexts.length > 0 ? activeTexts.join(' - ') : null);
      }
    };
    fetchUserBanner();
  }, []);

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

  return (
    <header className="sticky top-0 z-[1000] w-full">
      <div className="bg-white dark:bg-lightText">
        <div className="flex h-16 items-center justify-around mini-phone:mx-8 mini-phone:justify-between xs:mx-10 md:mx-20 xl:mx-auto xl:max-w-screen-desktop">
          <Link href="/es/auth/solicitud">
            <Image
              src={isDark ? SwaplyArlogoMobileWhite : SwaplyArLogoComplete}
              className="hidden max-h-14 w-full max-w-14 mini-phone:block mini-phone:max-w-[200px]"
              alt="Cambiar saldo online"
              width={200}
              height={80}
            />
            <Image
              src={isDark ? SwaplyArlogoWhite : SwaplyArLogoSolo}
              className="max-h-14 w-full max-w-14 mini-phone:hidden"
              alt="Cambiar saldo online"
              width={200}
              height={80}
            />
          </Link>

          {/* User Banner */}
          {bannerUserText && (
            <div className="hidden flex-1 items-center justify-center px-4 md:flex">
              <p className="text-center font-textFont text-xs font-semibold text-lightText dark:text-darkText md:text-sm">
                {bannerUserText}
              </p>
            </div>
          )}

          <div>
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
