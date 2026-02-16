'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { signOut } from 'next-auth/react';
import { accountDeletedImg } from '@/src/modules/shared/infrastructure/assets/imgDatabaseCloudinary';
import { Button } from '@/src/modules/shared/presentation/components/ui/Button';

const AccountClosedPage = () => {
    const [countdown, setCountdown] = useState(29);

    useEffect(() => {
        // 1. Limpiar sesión inmediatamente al llegar
        signOut({ redirect: false });

        // 2. Timer de auto-redirección
        const timer = setInterval(() => {
            setCountdown((prev: number) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    window.location.href = '/';
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div
            className="flex w-full flex-col items-center justify-center px-4 animate-fade-in"
            role="alert"
            aria-live="assertive"
        >

            <div className="flex w-full max-w-[1000px] flex-col items-center p-10 text-center">

                {/* Imagen Original Restaurada */}
                <div className="relative mb-6 w-full flex justify-center">
                    <Image
                        src={accountDeletedImg}
                        alt="Cuenta cerrada exitosamente"
                        width={350}
                        height={250}
                        priority
                        className="object-contain w-[280px] md:w-[350px] h-auto"
                    />
                </div>

                <h1 className="font-titleFont text-[32px] font-normal leading-tight text-atracita dark:text-white md:text-[38px]">
                    Tu cuenta ha sido cerrada
                </h1>

                <div className="mt-6 flex flex-col gap-4">
                    <p className="font-textFont text-lg font-light leading-relaxed text-atracita/80 dark:text-custom-whiteD/80">
                        Gracias por usar SwaplyAr. Esperamos volver a verte pronto. Si cambias de opinión, puedes volver a registrarte después de <span className="font-bold">90 días.</span>
                    </p>
                    <p className="font-textFont text-sm font-medium text-custom-grayD-800/60 dark:text-custom-whiteD/60">
                        Serás redirigido al inicio en {countdown} segundos...
                    </p>
                </div>

                <div className="mt-10 w-full flex justify-center">
                    <Link
                        href="/"
                        className="inline-flex h-[48px] w-full items-center justify-center rounded-full bg-[#012a8e] text-[18px] font-semibold text-[#fffffb] transition-all duration-200 hover:bg-[#012a8e] hover:outline hover:outline-1 hover:outline-offset-2 hover:outline-[#012a8e] disabled:bg-azul-m-100 disabled:text-[#fffffb] dark:bg-marfil dark:text-atracita dark:hover:bg-marfil dark:hover:text-atracita dark:hover:outline-marfil md:w-[400px]"
                        aria-label="Volver a la página principal de SwaplyAr"
                    >
                        Volver a la página principal
                    </Link>
                </div>

            </div>
        </div>
    );
};

export default AccountClosedPage;
