'use client';

import { TransactionCard } from '@/src/modules/transactions/presentation/components/cards/TransactionCard';
import { Pagination } from '@/src/modules/shared/presentation/components/layouts/Pagination/pagination';
import { LoadingState } from '@/src/modules/transactions/presentation/features/history/loadingState';
import { ErrorState } from '@/src/modules/transactions/presentation/features/history/errorState';

import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import EmptyStateContainer from '@/src/modules/shared/presentation/components/layouts/EmptyStateContainer/EmptyStateContainer';
import worldDark from '@/public/icons/worldDark';
import worldLight from '@/public/icons/worldLight';
import { useTransactions } from '../../../application/hooks/useTransactions';

export function HistorialContent() {
  const searchParams = useSearchParams();
  const pageParam = searchParams.get('page');
  const pageFromURL = pageParam ? parseInt(pageParam, 10) : 1;
  const router = useRouter();

  const { transactions, loading, error, currentPage, totalPages, totalItems, setCurrentPage, refetch } =
    useTransactions(pageFromURL);

  useEffect(() => {
    const pageParam = searchParams.get('page');
    if (pageParam) {
      const page = parseInt(pageParam, 10);
      if (!isNaN(page) && page !== currentPage) {
        setCurrentPage(page);
      }
    }
  }, [searchParams, currentPage, setCurrentPage]);

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', page.toString());
    router.push(`?${params.toString()}`);
    setCurrentPage(page);
  };

  if (loading) {
    return (
      <div className="mx-auto mb-24 mt-10 w-full max-w-xl rounded-xl p-6 sm:my-6">
        <LoadingState />
      </div>
    );
  }

  if (error === 'No se encontraron transacciones para este usuario') {
    return (
      <div className="mx-auto mb-24 mt-10 w-full max-w-xl rounded-xl p-6 text-center sm:my-6">
        <h1 className="mb-4 mt-10 text-3xl font-bold">Historial de Transacciones</h1>
        <p className="mb-6 text-gray-600 dark:text-gray-300">
          Aún no realizaste ninguna transacción. Cuando lo hagas, aparecerán aquí.
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto mb-24 mt-10 w-full max-w-xl rounded-xl p-6 sm:my-6">
        <h1 className="mb-8 mt-1 text-center text-3xl font-bold">Historial de Transacciones</h1>
        <ErrorState message={error} onRetry={refetch} />
      </div>
    );
  }

  return (
    <div className="relative z-0 mx-auto mt-14 flex w-full max-w-[1000px] flex-col px-5 font-textFont">
      <h1 className="mb-10 font-titleFont text-[38px] font-semibold text-custom-grayD-900 dark:text-marfil">
        Tu Historial de Actividad
      </h1>

      {transactions.length === 0 ? (
        <EmptyStateContainer
          title="No registrás solicitudes por el momento."
          icon={{
            light: worldLight,
            dark: worldDark,
          }} />
      ) : (
        <>
          <div className="space-y-4" role="table" aria-label="Lista de transacciones">
            {transactions.map((transaction, index) => (
              <TransactionCard key={transaction.id} transaction={transaction} index={index} />
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            itemsCount={transactions.length}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
}
