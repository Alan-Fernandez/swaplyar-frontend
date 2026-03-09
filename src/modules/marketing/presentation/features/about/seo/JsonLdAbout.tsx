const JsonLdAbout = () => {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        mainEntity: {
            '@type': 'Organization',
            name: 'SwaplyAr',
            url: 'https://swaplyar.com',
            logo: 'https://res.cloudinary.com/dwrhturiy/image/upload/v1740148898/3_mdvm8d.png',
            sameAs: [
                'https://www.facebook.com/swaplyar',
                'https://www.instagram.com/swaplyar',
                'https://twitter.com/swaplyar',
                'https://www.linkedin.com/company/swaplyar',
            ],
            description:
                'En SwaplyAr facilitamos el intercambio de divisas y criptomonedas con seguridad, rapidez y transparencia. Conectamos billeteras virtuales y cuentas bancarias a nivel global.',
            founder: {
                '@type': 'Person',
                name: 'Oa Johan Javier Suarez Merchan',
                jobTitle: 'Founder & CEO',
                image: 'https://res.cloudinary.com/dwrhturiy/image/upload/v1709224483/swaplyar-ceo_v1.jpg',
            },
        },
        name: 'Quiénes Somos | SwaplyAr',
        description:
            'Conoce al equipo detrás de SwaplyAr. Nuestra misión es facilitar el intercambio de divisas y cripto en Latinoamérica con seguridad, rapidez y las mejores tasas.',
        url: 'https://swaplyar.com/es/quienes-somos',
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
};

export default JsonLdAbout;
