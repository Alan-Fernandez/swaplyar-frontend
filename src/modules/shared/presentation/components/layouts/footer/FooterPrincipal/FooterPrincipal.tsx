import React from 'react';
import { Section } from '../SectionFooter/SectionFooter';
import { footerLinks } from '../footerLinks';
import { AccordionSection } from '../AccordionSectionFooter/AccordionSectionFooter';
import Link from 'next/link';
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { SwaplyIsotype } from '@/src/modules/shared/presentation/components/ui/Logos/SwaplyIsotype';

const FooterPrincipal = () => {
  return (
    <footer className="relative pb-4">
      <div className="one-info-footer hidden w-full grid-cols-1 gap-4 navbar-desktop:grid navbar-desktop:grid-cols-3 navbar-desktop:gap-0">
        <nav aria-label="Regístrate y Disfruta de Beneficios">
          <Section title="Regístrate y Disfruta de Beneficios" links={footerLinks.registro} align="start" />
        </nav>
        <nav aria-label="Normativa">
          <Section title="Normativa" links={footerLinks.normativa} align="center" />
        </nav>
        <nav aria-label="Atención al Cliente">
          <Section title="Atención al Cliente" links={footerLinks.atencion} align="end" />
        </nav>
      </div>

      <div className="flex flex-col gap-4 navbar-desktop:hidden">
        <nav aria-label="Regístrate y Disfruta de Beneficios (Móvil)">
          <AccordionSection title="Regístrate y Disfruta de Beneficios" links={footerLinks.registro} />
        </nav>
        <nav aria-label="Normativa (Móvil)">
          <AccordionSection title="Normativa" links={footerLinks.normativa} />
        </nav>
        <nav aria-label="Atención al Cliente (Móvil)">
          <AccordionSection title="Atención al Cliente" links={footerLinks.atencion} />
        </nav>
      </div>

      <div className="mt-8 flex flex-col items-center justify-center gap-2 navbar-desktop:flex-row navbar-desktop:justify-between">
        <section className="hidden items-center justify-center gap-5 navbar-desktop:flex">
          {footerLinks.social.map(({ href, icon, label }) => (
            <Link
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={`SwaplyAr en ${label}`}
              className="transition-opacity duration-200 hover:opacity-75"
            >
              <FontAwesomeIcon icon={icon} className="text-2xl text-azul-m-500 dark:text-marfil-50" />
            </Link>
          ))}
        </section>
        <section className="mb-1 flex w-full flex-grow justify-center sm:mb-0 sm:w-1/3 sm:justify-center navbar-desktop:mb-4 navbar-desktop:hidden">
          <Link href="/" aria-label="Ir al inicio de SwaplyAr" title="Ir al inicio de SwaplyAr">
            <SwaplyIsotype className="h-[50px] w-[50px] text-azul-m-500 dark:text-marfil-50 navbar-desktop:h-auto navbar-desktop:w-auto" />
          </Link>
        </section>
        <section className="flex items-center justify-center gap-5 navbar-desktop:hidden">
          {footerLinks.social.map(({ href, icon, label }) => (
            <Link
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={`SwaplyAr en ${label}`}
              className="transition-opacity duration-200 hover:opacity-75"
            >
              <FontAwesomeIcon
                icon={icon}
                className="text-[20px] text-azul-m-500 dark:text-marfil-50 navbar-desktop:text-[28px]"
              />
            </Link>
          ))}
        </section>
        <section className="flex items-end justify-center sm:w-1/2 navbar-desktop:w-1/3 navbar-desktop:justify-end">
          <p className="text-center font-secondary text-xs font-light text-azul-m-500 dark:text-azul-m-200">
            Todos los derechos reservados © SWAPLYAR | Group OA
          </p>
        </section>
      </div>
    </footer>
  );
};

export default FooterPrincipal;
