import { Metadata } from 'next';
import { ProfileLayoutClient } from './layout-client';

export const metadata: Metadata = {
    title: 'Mi Perfil | SwaplyAr',
    robots: {
        index: false,
        follow: false,
    },
};

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
    return <ProfileLayoutClient>{children}</ProfileLayoutClient>;
}
