'use client';

import { ArrowLeft, ArrowRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsCount: number;
  onPageChange: (page: number) => void;
  type?: 'transacciones' | 'billeteras'; // agregar aca para cambiar el mensaje debajo de la paginación, por defecto "transactions"
  showMessage?: boolean; // para mostrar o no el mensaje descriptivo de la paginacion, por defecto si
}

export function Pagination({
  currentPage,
  totalPages,
  totalItems,
  itemsCount,
  onPageChange,
  type = 'transacciones',
  showMessage = true,
}: PaginationProps) {
  const goToPage = (page: number) => {
    console.log('page', page);
    if (page < 1 || page > totalPages) return;
    onPageChange(page);
  };

  const getVisiblePages = () => {
    const pages: number[] = [];

    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else if (currentPage <= 3) {
      pages.push(1, 2, 3, 4, 5);
    } else if (currentPage >= totalPages - 2) {
      for (let i = totalPages - 4; i <= totalPages; i++) pages.push(i);
    } else {
      for (let i = currentPage - 2; i <= currentPage + 2; i++) pages.push(i);
    }

    return pages.filter((p) => p >= 1 && p <= totalPages);
  };

  return (
    <>
      <div className="mt-6 flex items-center justify-evenly gap-2">
        <button
          type="button"
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1 || totalPages === 0}
          className="size-8 cursor-pointer justify-items-center rounded-full border border-gray-300 bg-custom-whiteD-500 transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-custom-whiteD-500 dark:bg-custom-grayD-300 dark:text-black dark:hover:bg-gray-600 dark:disabled:hover:bg-custom-grayD-300 md:size-10"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>

        <div className="flex gap-2">
          {getVisiblePages().map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => goToPage(page)}
              className={`size-8 cursor-pointer justify-items-center rounded-full bg-custom-whiteD-500 transition-colors hover:bg-gray-100 dark:bg-custom-grayD-300 dark:hover:bg-gray-600 md:size-10 ${currentPage === page ? 'bg-blue-light-50 text-blue-light-700 dark:text-black' : ''}`}
            >
              {page}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages || totalPages === 0}
          className="size-8 cursor-pointer justify-items-center rounded-full border border-gray-300 bg-custom-whiteD-500 transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-custom-whiteD-500 dark:bg-custom-grayD-300 dark:text-black dark:hover:bg-gray-600 dark:disabled:hover:bg-custom-grayD-300 md:size-10"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {showMessage &&
        (type ? (
          <p className="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">
            Mostrando {itemsCount} de {totalItems} {type} | Página {currentPage} de {Math.max(1, totalPages)}
          </p>
        ) : null)}
    </>
  );
}
