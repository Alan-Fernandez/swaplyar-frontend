import React from 'react';
import { footerLinks } from '../layouts/footer/footerLinks';

const DOMAIN = 'https://www.swaplyar.com';

export const JsonLdNavigation = () => {
    const headerLinks = [
        { name: 'Quienes Somos', href: '/es/quienes-somos' },
        { name: 'Como Usar SwaplyAr', href: '/es/como-usar-swaplyar' },
        { name: 'Programa de Fidelización', href: '/es/programa-de-fidelizacion' },
    ];

    const structuredData = {
        '@context': 'https://schema.org',
        '@graph': [
            // Header Navigation
            {
                '@type': 'SiteNavigationElement',
                '@id': `${DOMAIN}/#header-navigation`,
                "name": "Header Navigation",
                "url": `${DOMAIN}/`,
                "hasPart": headerLinks.map(link => ({
                    "@type": "WebPage",
                    "name": link.name,
                    "url": `${DOMAIN}${link.href}`
                }))
            },
            // Footer: Registro
            {
                '@type': 'SiteNavigationElement',
                '@id': `${DOMAIN}/#footer-registro`,
                "name": "Regístrate y Disfruta de Beneficios",
                "url": `${DOMAIN}/`,
                "hasPart": footerLinks.registro.map(link => ({
                    "@type": "WebPage",
                    "name": link.label,
                    "url": `${DOMAIN}${link.href}`
                }))
            },
            // Footer: Normativa
            {
                '@type': 'SiteNavigationElement',
                '@id': `${DOMAIN}/#footer-normativa`,
                "name": "Normativa",
                "url": `${DOMAIN}/`,
                "hasPart": footerLinks.normativa.map(link => ({
                    "@type": "WebPage",
                    "name": link.label,
                    "url": `${DOMAIN}${link.href}`
                }))
            },
            // Footer: Atención
            {
                '@type': 'SiteNavigationElement',
                '@id': `${DOMAIN}/#footer-atencion`,
                "name": "Atención al Cliente",
                "url": `${DOMAIN}/`,
                "hasPart": footerLinks.atencion.map(link => ({
                    "@type": "WebPage",
                    "name": link.label,
                    "url": `${DOMAIN}${link.href}`
                }))
            }
        ]
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
    );
};
