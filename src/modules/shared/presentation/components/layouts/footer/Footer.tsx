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
      className={`relative mt-[60px] w-full pb-8 navbar-desktop:mt-[120px] navbar-desktop:py-4 ${isAdminPage && 'hidden'}`}
    >
      <div className="mx-auto w-full max-w-[1204px] px-4 md:px-8 navbar-desktop:px-2">
        {pathname.includes('blog') ? <FooterBlog /> : <FooterPrincipal />}
      </div>
    </footer>
  );
}
