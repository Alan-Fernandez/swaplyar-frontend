import useStore from '@/src/modules/auth/application/store/authViewStore';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface FooterLinkProps {
  href: string;
  label: string;
  view?: 'login' | 'register';
}

export function FooterLink({ href, label, view }: FooterLinkProps) {
  const { setView } = useStore();
  const pathname = usePathname();

  const isActive = pathname === href;

  return (
    <Link href={href} {...(view ? { onClick: () => setView(view) } : {})}>
      <div className="align-center flex justify-center">
        <p
          className={`font-secondary text-[16px] transition-all duration-300 ease-in-out ${isActive
              ? 'border-b-[1px] border-azul-m-500 [text-shadow:0_0_0.9px_currentcolor] text-azul-m-500 dark:border-azul-m-200 dark:text-azul-m-200'
              : 'font-light text-azul-m-500 hover:[text-shadow:0_0_0.9px_currentcolor] dark:text-azul-m-200'
            }`}
        >
          {label}
        </p>
      </div>
    </Link>
  );
}
