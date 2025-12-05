'use client';

import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { useDarkTheme } from '../../ui/theme-Provider/themeProvider';
import { MdOutlineClose } from 'react-icons/md';
import NavLinks from '@/components/ui/top-menu/nav-links';
import Image from 'next/image';

import Switch from '@/components/ui/top-menu/switch';
import { swaplyArAvatar, SwaplyArLogoComplete, SwaplyArLogoSolo } from '@/utils/assets/imgDatabaseCloudinary';
import { Button, Popover } from '@mui/material';
import clsx from 'clsx';
import { Drawer, Navbar, Sidebar } from 'flowbite-react';
import { signOut, useSession } from 'next-auth/react';
import ShortButton from '@/components/ui/NewButtons/ShortButton';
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

  return (
    <div className="mx-auto h-[48.5px] w-full px-4 py-1 sm-phone:h-[57px] sm-phone:px-[14px] md:px-8 navbar-desktop:h-[68px] navbar-desktop:max-w-screen-desktop navbar-desktop:px-0 navbar-desktop:py-[10px]">
      <Navbar
        fluid
        rounded
        className="navbar-landing sticky mx-auto h-full w-full bg-custom-whiteD-500 !p-0 dark:bg-lightText"
      >
        <div className="flex h-full w-full flex-row items-center justify-between p-0">
          {/* Botón para iniciar sesión o cerrar sesión */}
          <span className="hidden sm-phone:flex sm-phone:h-[41px] sm-phone:max-w-[156px] navbar-desktop:hidden">
            {status === 'authenticated' && !isRegistro ? (
              <>
                <Button
                  aria-describedby={id1}
                  variant="contained"
                  onClick={handleClick1}
                  className="h-11 w-11 min-w-[inherit] rounded-full bg-buttonsLigth p-0"
                >
                  <Image src={swaplyArAvatar} alt="profile" width={40} height={40} className="h-11 w-11 rounded-full" />
                </Button>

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

                  {session?.user?.role === 'admin' && (
                    <Link href={'/admin/transactions'}>
                      <p className="text-blue-600 underline transition-all duration-150 hover:text-blue-800 active:text-blue-900">
                        Administración
                      </p>
                    </Link>
                  )}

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
              <ShortButton
                href="/es/iniciar-sesion"
                text="Iniciar sesión"
                onButtonClick={closeDrawer}
                fondoOscuro={false}
                className="!h-full"
              />
            )}
          </span>

          {/* Logo */}
          <Navbar.Brand href="/" className="h-full sm-phone:h-[45px] navbar-desktop:h-[46px]">
            <Image
              alt="SwaplyAr Logo"
              src={SwaplyArLogoComplete}
              width={300}
              height={200}
              className="hidden h-[46px] w-auto rounded-xl filter dark:brightness-[0%] dark:invert sm-phone:block"
            />
            <Image
              src={LogoSwaplyMobile}
              alt="SwaplyAr Logo"
              width={40}
              height={40}
              className="h-9 w-auto scale-90 rounded-xl filter dark:brightness-[0%] dark:invert sm-phone:hidden"
            />
          </Navbar.Brand>

          {/* Navegación */}
          <nav className="flex h-full flex-row items-center justify-center">
            <section className="flex items-center justify-end gap-3 navbar-desktop:pr-2">
              <Switch />
              <button onClick={() => setDrawerMenu(true)} className="block navbar-desktop:hidden">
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
                    // el Drawer NO anima su transform; ocupa todo el shell
                    '!translate-x-0 !transform-none !opacity-100',
                    'bg-custom-whiteD-500 dark:bg-gray-800',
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
                      aria-label="Sidebar with content separator example"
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
                                {session?.user?.role === 'admin' ? (
                                  <Link href={'/admin/transactions'}>
                                    <p className="text-blue-600 underline decoration-white transition-all duration-150 hover:text-blue-800 hover:decoration-blue-800 active:text-blue-900">
                                      Administración
                                    </p>
                                  </Link>
                                ) : null}
                              </div>
                            </div>
                          )}
                          <Sidebar.ItemGroup className="w-full bg-inherit text-left">
                            {NAVIGATION_LINKS.map((link) => (
                              <Sidebar.Item
                                key={link.id}
                                className={`text-buttonsLigth ${
                                  selectedItem === link.id
                                    ? 'h-10 bg-gray-100 dark:bg-gray-700'
                                    : 'hover:bg-gray-100 dark:hover:bg-gray-700'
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
                              className={`text-buttonsLigth ${
                                selectedItem === link.id
                                  ? 'h-10 bg-gray-100 dark:bg-gray-700'
                                  : 'hover:bg-gray-100 dark:hover:bg-gray-700'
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
                              {/* <ShortButton
                                href="/es/iniciar-sesion"
                                text="Iniciar sesión"
                                onButtonClick={closeDrawer}
                                fondoOscuro={false}
                                className="!w-[90%]"
                              />
                              <ShortButton
                                href="/es/registro"
                                text="Registrarse"
                                onButtonClick={closeDrawer}
                                fondoOscuro={true}
                                className="!w-[90%] "
                              /> */}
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
            <section className="hidden navbar-desktop:flex navbar-desktop:items-center navbar-desktop:gap-2">
              <NavLinks />
              {status === 'authenticated' && !isRegistro ? (
                <>
                  <Button
                    aria-describedby={id1}
                    variant="contained"
                    onClick={handleClick1}
                    className="h-11 w-11 min-w-[inherit] rounded-full bg-buttonsLigth p-0"
                  >
                    <Image
                      src={swaplyArAvatar}
                      alt="profile"
                      width={40}
                      height={40}
                      className="h-11 w-11 rounded-full"
                    />
                  </Button>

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

                    {session?.user?.role === 'admin' && (
                      <Link href={'/admin/transactions'}>
                        <p className="text-blue-600 underline transition-all duration-150 hover:text-blue-800 active:text-blue-900">
                          Administración
                        </p>
                      </Link>
                    )}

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
                <div className="flex max-w-[294px] gap-2">
                  {/* <ShortButton
                    href="/es/iniciar-sesion"
                    text="Iniciar sesión"
                    onButtonClick={closeDrawer}
                    fondoOscuro={false}
                  />
                  <ShortButton
                    href="/es/registro"
                    text="Registrarse"
                    onButtonClick={closeDrawer}
                    fondoOscuro={true}
                  /> */}
                </div>
              )}
            </section>
          </nav>
        </div>
      </Navbar>
    </div>
  );
};

export default NavbarLanding;
