import React from 'react';

const JsonLdWebSite = () => {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'SwaplyAr',
        url: 'https://swaplyar.com',
        potentialAction: {
            '@type': 'SearchAction',
            target: 'https://swaplyar.com/search?q={search_term_string}',
            'query-input': 'required name=search_term_string',
        },
    };

    const organizationJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'SwaplyAr',
        url: 'https://swaplyar.com',
        logo: 'https://res.cloudinary.com/dwrhturiy/image/upload/v1740148885/1_g79hkd.png',
        sameAs: [
            'https://twitter.com/Swaplyar',
            'https://www.facebook.com/Swaplyar',
            'https://www.instagram.com/swaplyar',
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
            />
        </>
    );
};

export default JsonLdWebSite;
