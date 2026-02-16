import Link from 'next/link';
import { FooterLink } from '../FooterLink/FooterLink';
import { SwaplyIsotype } from '@/src/modules/shared/presentation/components/ui/Logos/SwaplyIsotype';

interface FooterLinkProps {
  href: string;
  label: string;
  view?: 'login' | 'register';
}

export function Section({
  title,
  links,
  align,
  blog,
}: {
  title: string;
  links: FooterLinkProps[];
  align?: 'start' | 'center' | 'end';
  blog?: boolean;
}) {
  return (
    <>
      {blog ? (
        <section className="flex flex-col items-center sm:mb-4 sm:flex-row">
          {links.map(({ href, label, view }, index) => (
            <div key={href} className="flex items-center">
              <FooterLink href={href} label={label} view={view} />
              {index < links.length - 1 && <span className="mx-2 hidden sm:block">|</span>}
            </div>
          ))}
        </section>
      ) : (
        <section
          className={`flex flex-col items-center pb-12 text-left sm:mb-0 ${align === 'start' ? 'sm:items-start' : align === 'end' ? 'sm:items-end' : 'sm:items-center'
            }`}
        >
          <span className="mb-2 font-primary font-semibold text-[18px] text-atracita dark:text-marfil-50">{title}</span>

          {links.map(({ href, label, view }) => (
            <div key={href} className="mb-3">
              <FooterLink href={href} label={label} view={view} />
            </div>
          ))}
          {/* Conditional Rendering for the view image */}
          {title == 'Normativa' && (
            <section className="absolute bottom-5 flex flex-grow justify-center sm:mb-0 sm:w-1/3 sm:justify-center">
              <Link href="/">
                <SwaplyIsotype className="h-[60px] w-[60px] text-azul-m-500 dark:text-marfil-50" />
              </Link>
            </section>
          )}
        </section>
      )}
    </>
  );
}
