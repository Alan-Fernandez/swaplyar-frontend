'use client';

import TrashButton from '@/src/modules/shared/presentation/components/ui/TrashButton/TrashButton';
import LoadingGif from '@/src/modules/shared/presentation/feedback/LoadingGif/LoadingGif';
import { useState } from 'react';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { Pencil, Star } from 'lucide-react';

interface DetailItem {
  label: string;
  value: string;
  align?: 'left' | 'right' | 'center';
}

interface ReusableWalletCardProps {
  accountId: string;
  details: DetailItem[][];
  type: string;
  onDelete?: (accountId: string, typeAccount: string) => void;
  onEdit?: (accountId: string) => void;
  onToggleFavorite?: (walletId: string) => void;
  isFavorite?: (walletId: string) => boolean;
}

export default function ReusableWalletCard({
  details,
  onDelete,
  onEdit,
  accountId,
  type,
  onToggleFavorite,
  isFavorite,
}: ReusableWalletCardProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { isDark } = useDarkTheme();
  const isFav = isFavorite ? isFavorite(accountId) : false;

  return (
    <div className="group w-full cursor-default space-y-6 rounded-md py-3 transition-colors hover:bg-custom-whiteD-800 dark:hover:bg-custom-grayD-700/50">
      {details.map((group, index) => (
        <div key={index} className="grid grid-cols-[1fr_auto] items-center gap-2 sm:gap-6">
          <div
            className={`grid w-full grid-cols-1 ${
              group.length === 2
                ? 'sm:grid-cols-2'
                : group.length === 3
                  ? 'sm:grid-cols-3'
                  : group.length === 4
                    ? 'sm:grid-cols-4'
                    : ''
            } gap-y-3 sm:gap-x-4`}
          >
            {group.map((item, i) => {
              const isTitularField = item.label === 'Titular' || item.label === 'Red';
              return (
                <div key={i} className={`flex max-w-full gap-1 text-left`}>
                  {isTitularField && onToggleFavorite && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(accountId);
                      }}
                      className="flex-shrink-0 transition-transform hover:scale-110"
                      aria-label={isFav ? 'Quitar de favoritos' : 'Agregar a favoritos'}
                    >
                      <Star
                        className={`size-6 ${
                          isFav ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400 dark:text-gray-500'
                        }`}
                        strokeWidth={1.5}
                      />
                    </button>
                  )}
                  <div className="flex flex-col">
                    <p className="text-xs text-[#535862] dark:text-gray-300">{item.label}</p>
                    <div className="webkit-scrollbar scrollbar-thumb mt-1 max-w-full overflow-x-auto overflow-y-hidden pb-1 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-[#75bfff] dark:scrollbar-thumb-[#232e33]">
                      <div className="flex items-center gap-1.5">
                        <p className="whitespace-nowrap text-xs font-light italic text-gray-900 dark:text-[#EBE7E0]">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {onDelete && (
            <div className="flex h-full min-w-[60px] items-center justify-end gap-2 md-phone:opacity-0 md-phone:group-hover:opacity-100">
              {isLoading ? (
                <div className="flex h-[44px] w-[44px] items-center justify-center sm:h-[48px] sm:w-[48px]">
                  <LoadingGif color={isDark ? '#EBE7E0' : '#012ABE'} size="32px" />
                </div>
              ) : (
                <>
                  {onEdit && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onEdit(accountId);
                      }}
                      className="flex size-10 items-center justify-center rounded-full transition-colors hover:bg-blue-100 dark:hover:bg-blue-900/30"
                      aria-label="Editar cuenta"
                    >
                      <Pencil className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    </button>
                  )}
                  <TrashButton
                    onClick={async () => {
                      setIsLoading(true);
                      try {
                        await onDelete(accountId, type);
                      } finally {
                        setIsLoading(false);
                      }
                    }}
                  />
                </>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
