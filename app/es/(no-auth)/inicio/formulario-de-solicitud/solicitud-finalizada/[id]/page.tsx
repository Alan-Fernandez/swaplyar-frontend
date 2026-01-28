import React, { Suspense } from 'react';
import SolicitudFinalizada from '@/src/modules/transactions/presentation/features/request-finalized/request-finalized';

const page = () => {
  return (
    <main className="relative overflow-hidden">
      <Suspense fallback={<div>Cargando...</div>}>
        <SolicitudFinalizada />
      </Suspense>
    </main>
  );
};

export default page;
