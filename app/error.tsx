'use client';

import React, { useEffect } from 'react';
import ErrorBoundary from '@/src/modules/shared/presentation/feedback/error/errorBoundary';
import Footer from '@/src/modules/shared/presentation/components/layouts/footer/Footer';
import { TopMenu } from '@/src/modules/shared/presentation/components/navigation/top-menu/TopMenu';

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error('Error capturado:', error);
  }, [error]);

  return (
    <>
      <TopMenu />
      <ErrorBoundary reset={reset} />;
      <Footer />
    </>
  );
}
