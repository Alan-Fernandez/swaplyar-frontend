import { Suspense } from 'react';
import { Metadata } from 'next';
import { HistorialContent } from '@/src/modules/transactions/presentation/features/history/HistorialContent';

export const metadata: Metadata = {
  title: 'Historial de Operaciones | SwaplyAr',
  description: 'Consulta el detalle de tus transacciones, ingresos y egresos en SwaplyAr.',
};

export default function HistorialTransacciones() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Cargando historial...</div>}>
      <HistorialContent />
    </Suspense>
  );
}
