import { Suspense } from 'react';
import { HistorialContent } from '@/src/modules/transactions/presentation/features/history/HistorialContent';

export default function HistorialTransacciones() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Cargando historial...</div>}>
      <HistorialContent />
    </Suspense>
  );
}
