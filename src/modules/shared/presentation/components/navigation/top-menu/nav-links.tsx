'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

import Link from 'next/link';
import useStore from '@/src/modules/auth/application/store/authViewStore';

export const Links = [
  { name: 'Quienes Somos', href: '/es/quienes-somos' },
  { name: 'Como Usar SwaplyAr', href: '/es/como-usar-swaplyar' },
  { name: 'Programa de Fidelización', href: '/es/programa-de-fidelizacion' },
];

export default function NavLinks() {
  const { setView } = useStore();
  const [currentView, setCurrentView] = useState<string | null>(null);

  const pathname = usePathname();

  const handleLogView = (view: string) => {
    if (view === 'Iniciar sesión' || view === 'Registrarse') {
      view === 'Iniciar sesión' ? setView('login') : setView('register');
    }
    setCurrentView(view);
    sessionStorage.setItem('currentView', view);
  };

  useEffect(() => {
    const storage = sessionStorage.getItem('currentView');
    setCurrentView(storage);
  }, []);

  return (
    <>
      {Links.map((link) => (
        <Link
          key={link.name}
          href={link.href}
          onClick={() => handleLogView(link.name)}
          className={`relative flex h-[48px] items-center gap-2 font-secondary text-[16px] text-azul-m-500 transition-all duration-300 ease-in-out hover:[text-shadow:0_0_0.9px_currentcolor] dark:text-azul-m-200 ${pathname === link.href && pathname !== '/es/iniciar-sesion' && pathname !== '/es/registro'
            ? '[text-shadow:0_0_0.9px_currentcolor] after:absolute after:bottom-3 after:left-0 after:h-[1px] after:w-full after:bg-azul-m-500 after:content-[""] dark:after:bg-azul-m-200'
            : 'font-light'
            } `}
        >
          <p className={`hidden md:block ${link.name === 'Login' || link.name === 'Register' ? 'font-bold' : ''}`}>
            {link.name}
          </p>
        </Link>
      ))}
    </>
  );
}
