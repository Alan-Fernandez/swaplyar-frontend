'use client';
// lo que hace este componente es proteger la ruta /request para que solo se pueda acceder a ella si se ha navegado desde la página /home
//si accesoPermitido no está en sessionStorage, redirige a /home
//si se navega hacia atrás, elimina accesoPermitido de sessionStorage y redirige a /home

import { useRouter } from 'next/navigation';
import { useEffect, useState, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

const RequestAccessGuard = ({ children }: Props) => {
  const [validAccess, setValidAccess] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const accesoPermitido = sessionStorage.getItem('accesoPermitido');

    if (!accesoPermitido) {
      router.replace('/es/inicio');
    } else {
      setValidAccess(true);
    }

    const handleBeforeUnload = () => {
      sessionStorage.removeItem('accesoPermitido');
    };

    const handlePopState = () => {
      sessionStorage.removeItem('accesoPermitido');
      router.replace('/es/inicio');
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [router]);

  if (!validAccess) return null;

  return <>{children}</>;
};

export default RequestAccessGuard;
