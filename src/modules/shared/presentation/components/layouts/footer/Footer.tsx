// /components/footer/Footer.tsx
'use client';

import { usePathname } from 'next/navigation';
import FooterBlog from './FooterBlog/FooterBlog';
import FooterPrincipal from './FooterPrincipal/FooterPrincipal';

export default function Footer() {
  const pathname = usePathname();
  const isAdminPage = pathname?.includes('/admin');

  return (
    <footer
      className={`rs-wrapper-v4 bg mx-auto mt-[60px] w-full px-4 pb-8 md:px-8 navbar-desktop:mt-[120px] navbar-desktop:max-h-64 navbar-desktop:max-w-screen-desktop navbar-desktop:px-2 navbar-desktop:py-4 ${isAdminPage && 'hidden'}`}
    >
      {pathname.includes('blog') ? <FooterBlog /> : <FooterPrincipal />}
    </footer>
  );
}
