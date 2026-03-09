import { Metadata } from 'next';
import AnimatedBlurredCircles from '@/src/modules/shared/presentation/components/ui/animations/AnimatedBlurredCircles';

export const metadata: Metadata = {
    title: 'Cuenta Cerrada - Hasta Pronto | SwaplyAr',
    robots: {
        index: false,
        follow: false,
        nocache: true,
        googleBot: {
            index: false,
            follow: false,
            noimageindex: true,
        },
    },
    alternates: {
        canonical: null,
    },
};

export default function CleanLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-marfil dark:bg-atracita">
            <div className="relative z-0">
                <AnimatedBlurredCircles tope="top-[10vh] z-0" />
            </div>
            <main className="relative z-20 flex min-h-screen items-center justify-center">
                {children}
            </main>
        </div>
    );
}
