import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Formulario de Solicitud | SwaplyAr',
    description: 'Completa los pasos necesarios para realizar tu solicitud de cambio de divisas de manera segura y eficiente en SwaplyAr.',
    robots: {
        index: false,
        follow: false,
        nocache: true,
    },
};

export default function RequestFormLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
