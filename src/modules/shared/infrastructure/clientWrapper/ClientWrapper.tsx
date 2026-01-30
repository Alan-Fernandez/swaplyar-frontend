// components/clientWrapper/ClientWrapper.tsx
'use client';

import { useHydrateStore } from '@/src/modules/shared/application/hooks/useHydrateStore';
import { useState, useEffect } from 'react';
import useStore from '@/src/modules/auth/application/store/authViewStore';
import SkeletonManager from '@/src/modules/shared/presentation/components/layouts/skeleton/SkeletonManager';

interface ClientWrapperProps {
  children: React.ReactNode;
  loadingDelay?: number;
}

const ClientWrapper: React.FC<ClientWrapperProps> = ({ children, loadingDelay = 300 }) => {
  const [isLoading, setIsLoading] = useState(true);

  useHydrateStore();

  const { view } = useStore();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), loadingDelay);
    return () => clearTimeout(timer);
  }, [view, loadingDelay]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <SkeletonManager view={view} />
      </div>
    );
  }

  return <>{children}</>;
};

export default ClientWrapper;
