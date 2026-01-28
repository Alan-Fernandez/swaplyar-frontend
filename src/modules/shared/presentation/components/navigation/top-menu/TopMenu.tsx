'use client';

import { usePathname } from 'next/navigation';
import TopPopUp from './topPopUp';
import NavbarLanding from '@/src/modules/shared/presentation/components/layouts/Header/Navbar/NavbarLanding';

export function TopMenu() {
  const pathname = usePathname();
  const isAdminPage = pathname?.includes('/admin');

  return (
    <header
      className={`sticky top-0 z-[1000] flex flex-col bg-custom-whiteD-500 shadow-md dark:bg-lightText dark:drop-shadow-darkmode ${isAdminPage && 'hidden'}`}
    >
      <TopPopUp />
      <NavbarLanding />
    </header>
  );
}
