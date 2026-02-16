export default function JsonLdRegister() {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Crea tu Cuenta | SwaplyAr',
        description: 'Regístrate en SwaplyAr y comienza a gestionar tus divisas y cripto.',
        potentialAction: {
            '@type': 'RegisterAction',
            target: {
                '@type': 'EntryPoint',
                urlTemplate: 'https://swaplyar.com/es/registro',
            },
            name: 'Registrarse en SwaplyAr',
        },
        publisher: {
            '@type': 'Organization',
            name: 'SwaplyAr',
            url: 'https://swaplyar.com',
            logo: {
                '@type': 'ImageObject',
                url: 'https://swaplyar.com/logo.png', // Fallback or use actual logo URL if known
            },
        },
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}
