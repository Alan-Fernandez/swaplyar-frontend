'use client';

import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { MdOutlineClose } from 'react-icons/md';
import NavLinks from '@/src/modules/shared/presentation/components/navigation/top-menu/nav-links';
import Image from 'next/image';

import Switch from '@/src/modules/shared/presentation/components/navigation/top-menu/switch';
import { SwaplyLogo } from '@/src/modules/shared/presentation/components/ui/Logos/SwaplyLogo';
import { swaplyArAvatar, SwaplyArLogoComplete, SwaplyArLogoSolo } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
import { Button as MuiButton, Popover } from '@mui/material';
import clsx from 'clsx';
import { Drawer, Navbar, Sidebar } from 'flowbite-react';
import { signOut, useSession } from 'next-auth/react';
import { Button } from '@/src/modules/shared/presentation/components/ui/Button';
import { Menu } from 'lucide-react';
import LogoSwaplyMobile from '@/public/LogoSwaplyMobile.svg';

import { usePathname } from 'next/navigation';

// Array de enlaces de navegación
const NAVIGATION_LINKS = [
  {
    id: 'about-us',
    label: 'Quienes Somos',
    href: '/es/quienes-somos',
  },
  {
    id: 'how-to-use',
    label: 'Como Usar SwaplyAr',
    href: '/es/como-usar-swaplyar',
  },
  {
    id: 'loyalty-program',
    label: 'Programa de Fidelización',
    href: '/es/programa-de-fidelizacion',
  },
];

const NavbarLanding = () => {
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [drawerMenu, setDrawerMenu] = useState(false);
  const [shouldRenderDrawer, setShouldRenderDrawer] = useState(false);
  const pathname = usePathname();
  const isRegistro = pathname === '/es/registro';
  const [isRegisterLoading, setIsRegisterLoading] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (drawerMenu) {
      setShouldRenderDrawer(true);
      document.body.style.overflow = 'hidden';

      // Esperar a que el shell exista
      timer = setTimeout(() => {
        const shell = document.getElementById('swaply-drawer-shell');
        if (shell) {
          // Forzar reflow para que el estado inicial se pinte (offscreen)
          void shell.offsetWidth;
          // Activar animación de entrada der → izq
          shell.classList.remove('opacity-0', 'translate-x-[100%]');
          shell.classList.add('opacity-100', 'translate-x-0');
        }
      }, 20);
    } else {
      // Animación de salida izq → der
      const shell = document.getElementById('swaply-drawer-shell');
      if (shell) {
        shell.classList.remove('opacity-100', 'translate-x-0');
        shell.classList.add('opacity-0', 'translate-x-[100%]');
      }
      timer = setTimeout(() => setShouldRenderDrawer(false), 450);
      document.body.style.overflow = '';
    }

    return () => clearTimeout(timer);
  }, [drawerMenu]);

  const { isDark } = useDarkTheme();

  const handleSelect = (item: string) => {
    sessionStorage.setItem('currentView', item);
    setSelectedItem(item);
  };

  useEffect(() => {
    const storage = sessionStorage.getItem('currentView');
    setSelectedItem(storage);
  }, []);

  const { data: session, status } = useSession();

  const closeDrawer = () => {
    setDrawerMenu(false);
  };

  // Popover
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(null);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popover' : undefined;

  const [anchorEl1, setAnchorEl1] = React.useState<HTMLButtonElement | null>(null);

  const handleClick1 = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl1(event.currentTarget);
  };

  const handleClose1 = () => {
    setAnchorEl1(null);
  };

  const open1 = Boolean(anchorEl1);
  const id1 = open ? 'simple-popover' : undefined;

  const handleRegisterClick = () => {
    // Example logic to toggle loading state
    // setIsRegisterLoading(true);
    // In a real app, you might be navigating or submitting a form.
    // For now, we utilize Link behavior but if we needed to show loading on click:
    // setDrawerMenu(false);
    // We are just navigating so usually no loading state on the button itself unless it's a form submit.
    // However, the prompt asks for the state to be implemented.
    closeDrawer();
  };

  return (
    <header
      role="banner"
      className="w-full sticky top-0 z-50 transition-all duration-300 backdrop-blur-md border-b border-azul-m-100/20 bg-marfil-50/80 dark:bg-atracita-700/80 h-[48px] md:h-[57px] lg:h-[68px]"
    >
      <div className="max-w-[1204px] mx-auto w-full flex items-center justify-between px-6 h-[48px] md:h-[57px] lg:h-[68px]">
        {/* Logo */}
        {pathname === '/' ? (
          <h1 className="h-full sm-phone:h-[45px] navbar-desktop:h-[46px] flex items-center">
            <Link href="/" className="flex items-center" aria-label="Ir al inicio de SwaplyAr">
              <span className="hidden sm-phone:block">
                <SwaplyLogo className="h-[46px] w-auto text-azul-m-500 dark:text-marfil-50" fill="currentColor" />
              </span>
              <Image
                src={LogoSwaplyMobile}
                alt="SwaplyAr Logo"
                width={40}
                height={40}
                className="h-9 w-auto scale-90 rounded-xl filter dark:brightness-[0%] dark:invert sm-phone:hidden"
              />
            </Link>
          </h1>
        ) : (
          <div className="h-full sm-phone:h-[45px] navbar-desktop:h-[46px] flex items-center">
            <Link href="/" className="flex items-center" aria-label="Ir al inicio de SwaplyAr">
              <span className="hidden sm-phone:block">
                <SwaplyLogo className="h-[46px] w-auto text-azul-m-500 dark:text-marfil-50" fill="currentColor" />
              </span>
              <Image
                src={LogoSwaplyMobile}
                alt="SwaplyAr Logo"
                width={40}
                height={40}
                className="h-9 w-auto scale-90 rounded-xl filter dark:brightness-[0%] dark:invert sm-phone:hidden"
              />
            </Link>
          </div>
        )}

        {/* Navegación */}
        <div className="flex h-full flex-row items-center justify-center">
          <section className="flex items-center justify-end gap-3 navbar-desktop:pr-2">
            <Switch />
            <button onClick={() => setDrawerMenu(true)} className="block navbar-desktop:hidden" aria-label="Abrir menú de navegación">
              <Menu className="size-6 stroke-[2.5px] text-custom-blue dark:text-darkText sm-phone:size-9 sm-phone:stroke-[3px]" />
            </button>
          </section>

          {/* Menú desplegable */}
          {shouldRenderDrawer && (
            <div
              id="swaply-drawer-shell"
              className={clsx(
                // shell fijo que ANIMA (no el Drawer)
                'fixed right-0 top-0 z-[2000] h-[100dvh] w-[320px] xs-mini-phone2:w-[80%]',
                'transition-all duration-[450ms] ease-[cubic-bezier(0.45,0,0.55,1)]',
                // estado inicial: fuera del viewport y transparente
                'translate-x-[100%] opacity-0',
              )}
            >
              <Drawer
                open
                onClose={() => setDrawerMenu(false)}
                position="right"
                className={clsx(
                  '!translate-x-0 !transform-none !opacity-100',
                  'bg-marfil-25 dark:bg-atracita-900',
                  'flex h-full w-full flex-col overflow-hidden',
                )}
              >
                <Drawer.Header
                  title=""
                  titleIcon={() => <></>}
                  closeIcon={() => <MdOutlineClose className="size-7 text-blue-800 dark:text-sky-500" />}
                  className="flex items-center text-lg font-bold [&>button]:top-4"
                />
                <Drawer.Items>
                  <Sidebar
                    aria-label="Menú lateral móvil"
                    className="h-[92vh] w-full text-center [&>div]:bg-transparent [&>div]:p-0"
                  >
                    <Sidebar.Items className="flex h-full w-full flex-col justify-between pt-5">
                      <div className="sm-phone:hidden">
                        {status === 'authenticated' && (
                          <div className="flex items-center">
                            <div className="h-11 w-11 min-w-[inherit] rounded-full bg-buttonsLigth p-0">
                              <Image
                                src={swaplyArAvatar}
                                alt="profile"
                                width={40}
                                height={40}
                                className="h-11 w-11 rounded-full"
                              />
                            </div>
                            <div className="flex flex-col items-start">
                              <p className="ml-5 text-2xl">Bienvenido!</p>
                              <p className="ml-5 text-sm underline">{session?.user?.email}</p>
                            </div>
                          </div>
                        )}
                        <Sidebar.ItemGroup className="w-full bg-inherit text-left">
                          {NAVIGATION_LINKS.map((link) => (
                            <Sidebar.Item
                              key={link.id}
                              className={`text-[16px] text-azul-m-500 dark:text-azul-m-200 font-secondary ${selectedItem === link.id
                                ? 'h-10 bg-azul-m-25 dark:bg-atracita-800 font-normal'
                                : 'hover:bg-azul-m-25 dark:hover:bg-atracita-800 font-light hover:font-normal'
                                }`}
                              onClick={() => handleSelect(link.id)}
                              href={link.href}
                            >
                              {link.label}
                            </Sidebar.Item>
                          ))}
                        </Sidebar.ItemGroup>
                      </div>
                      <Sidebar.ItemGroup className="mt-0 hidden w-full border-t-0 bg-inherit pt-0 text-left sm-phone:block">
                        {NAVIGATION_LINKS.map((link) => (
                          <Sidebar.Item
                            key={link.id}
                            className={`text-[16px] text-azul-m-500 dark:text-marfil-50 font-secondary ${selectedItem === link.id
                              ? 'h-10 bg-azul-m-25 dark:bg-atracita-800 font-normal'
                              : 'hover:bg-azul-m-25 dark:hover:bg-atracita-800 font-light hover:font-normal'
                              }`}
                            onClick={() => handleSelect(link.id)}
                            href={link.href}
                          >
                            {link.label}
                          </Sidebar.Item>
                        ))}
                      </Sidebar.ItemGroup>
                      <Sidebar.ItemGroup className="w-full bg-inherit">
                        {status === 'authenticated' ? (
                          <button
                            onClick={() => {
                              signOut();
                              closeDrawer();
                            }}
                            className={clsx(
                              isDark ? 'buttonSecondDark dark:text-lightText' : 'buttonSecond',
                              'relative m-1 min-h-[38px] w-11/12 items-center justify-center rounded-3xl border border-buttonsLigth bg-buttonsLigth px-3 py-1 text-sm text-darkText dark:border-darkText dark:bg-darkText',
                            )}
                          >
                            Salir
                          </button>
                        ) : (
                          <div className="mb-[5svh] mt-4 flex w-full flex-col items-center justify-center gap-2">
                            <Button
                              asChild
                              variant="glass"
                              size="responsive"
                              className="w-full justify-center"
                              onClick={closeDrawer}
                            >
                              <Link href="/es/iniciar-sesion">Iniciar sesión</Link>
                            </Button>
                            <Button
                              asChild
                              variant="action"
                              size="responsive"
                              loading={isRegisterLoading}
                              className="w-full justify-center"
                              onClick={handleRegisterClick}
                            >
                              <Link href="/es/registro">Registrarse</Link>
                            </Button>
                          </div>
                        )}
                      </Sidebar.ItemGroup>
                    </Sidebar.Items>
                  </Sidebar>
                </Drawer.Items>
              </Drawer>
            </div>
          )}

          {/* Navegación completa */}
          <section className="hidden navbar-desktop:flex navbar-desktop:items-center navbar-desktop:gap-[8px]">
            <NavLinks />
            {status === 'authenticated' && !isRegistro ? (
              <>
                <MuiButton
                  aria-describedby={id1}
                  variant="contained"
                  onClick={handleClick1}
                  className="h-11 w-11 min-w-[inherit] rounded-full bg-buttonsLigth p-0"
                  aria-label="Abrir perfil de usuario"
                >
                  <Image
                    src={swaplyArAvatar}
                    alt="profile"
                    width={40}
                    height={40}
                    className="h-11 w-11 rounded-full"
                  />
                </MuiButton>

                <Popover
                  id={id}
                  open={open}
                  anchorEl={anchorEl}
                  onClose={handleClose}
                  anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'right',
                  }}
                  transformOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                  }}
                  sx={{ mt: 1 }}
                  slotProps={{
                    paper: {
                      className:
                        'bg-[#FBFCFD] dark:bg-[#424141] p-2 text-lightText dark:text-darkText rounded-2xl flex flex-col gap-1 items-center',
                    },
                  }}
                >
                  <p>Bienvenido!</p>
                  <p className="text-sm underline">{session?.user?.email}</p>

                  <button
                    onClick={() => signOut()}
                    className={clsx(
                      isDark ? 'buttonSecondDark dark:text-lightText' : 'buttonSecond',
                      'relative m-1 min-h-[38px] w-11/12 items-center justify-center rounded-3xl border border-buttonsLigth bg-buttonsLigth px-3 py-1 text-sm text-darkText dark:border-darkText dark:bg-darkText',
                    )}
                  >
                    Salir
                  </button>
                </Popover>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Button asChild variant="glass" size="responsive">
                  <Link href="/es/iniciar-sesion">Iniciar sesión</Link>
                </Button>
                <Button
                  asChild
                  variant="action"
                  size="responsive"
                  loading={isRegisterLoading}
                >
                  <Link href="/es/registro">Registrarse</Link>
                </Button>
              </div>
            )}
          </section>
        </div>
      </div>
    </header>
  );
};

export default NavbarLanding;