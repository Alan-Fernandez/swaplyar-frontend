import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Mis Beneficios Plus | SwaplyAr',
    description: 'Gestiona tus puntos y niveles en SwaplyAr Plus Rewards. Consulta tu historial de recompensas y beneficios exclusivos.',
    robots: {
        index: false,
        follow: false,
        nocache: true,
    },
};

export default function PlusRewardsLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
