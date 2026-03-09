import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Eliminar Cuenta - Motivo | SwaplyAr',
    robots: {
        index: false,
        follow: false,
    },
};

export default function MotivoLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
