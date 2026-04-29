'use client';

import { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogTrigger } from '@/src/modules/shared/presentation/components/ui/Dialog';
import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import { signOut, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import clsx from 'clsx';
import { normalizeType } from '@/src/modules/user/application/utils/normalizeType';
import ShortButton from '@/src/modules/shared/presentation/components/ui/NewButtons/ShortButton';
import WalletGroupCard from '@/src/modules/wallet/presentation/components/WalletGroupCard';
import useWalletStore from '@/src/modules/wallet/application/stores/useWalletStore';
import { MappedWallet } from '@/src/modules/wallet/domain/types/wallets';
import { Plus } from 'lucide-react';
import { Pagination } from '@/src/modules/shared/presentation/components/layouts/Pagination/pagination';
import EmptyStateContainer from '@/src/modules/shared/presentation/components/layouts/EmptyStateContainer/EmptyStateContainer';
import walletLight from '@/public/icons/walletLight';
import walletDark from '@/public/icons/walletDark';
import AddAccountForm from '../forms/addAccountForm';

export default function WalletPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const { isDark } = useDarkTheme();
  const [walletType, setWalletType] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [editingWallet, setEditingWallet] = useState<MappedWallet | null>(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const hasInitialized = useRef(false);

  // Usar el store en lugar de estado local
  const {
    wallets,
    isLoading,
    error,
    fetchAndSetWallets,
    createWallet,
    removeWallet,
    setError,
    currentPage,
    setCurrentPage,
    perPage,
    loadFavoritesFromStorage,
    toggleFavorite,
    isFavorite,
  } = useWalletStore();

  // Cargar favoritos desde localStorage al montar (solo una vez)
  useEffect(() => {
    loadFavoritesFromStorage();
  }, [loadFavoritesFromStorage]);

  // Fetch initial wallets (solo una vez al montar o cambiar sesión)
  const token = session?.accessToken;
  const sessionError = (session as any)?.error;

  useEffect(() => {
    if (sessionError === 'RefreshAccessTokenError') {
      signOut({ callbackUrl: '/es/iniciar-sesion' });
      return;
    }

    if (!token) {
      return;
    }

    // Solo hacer fetch UNA SOLA VEZ al inicio
    if (!hasInitialized.current) {
      hasInitialized.current = true;

      fetchAndSetWallets(token).catch((err) => {
        if (err?.message === 'Unauthorized') {
          setError('Tu sesión expiró. Por favor, inicia sesión nuevamente.');
          signOut({ callbackUrl: '/es/iniciar-sesion' });
        }
      });
    }
  }, [token, sessionError, fetchAndSetWallets, setError]);

  const handleAccountAdded = async (formData: any) => {
    const token = session?.accessToken;
    if (!token) {
      setError('No estás autenticado. Por favor, inicia sesión de nuevo.');
      return;
    }

    try {
      await createWallet(formData, walletType, token);
      setOpen(false);
      router.push('/es/auth/solicitud');
    } catch (error) {
      console.error('Error al agregar la cuenta:', error);
      setError('No se pudo agregar la cuenta. Inténtalo de nuevo.');
    }
  };

  // Primero ordenar TODAS las wallets
  const orderedWallets = [...wallets].sort((a, b) => {
    const typeA = a?.type ?? '';
    const typeB = b?.type ?? '';
    if (typeA !== typeB) return typeA.localeCompare(typeB);

    const idA = a?.id ?? '';
    const idB = b?.id ?? '';
    return idA.localeCompare(idB);
  });

  // Luego agrupar TODAS las wallets
  const allGroupedWallets = orderedWallets.reduce(
    (acc, wallet) => {
      const detail = wallet.details?.[0] || {};
      // Usar virtualBankType si está disponible (wise, paypal, payoneer), sino usar type
      const provider = detail.virtualBankType || detail.type;

      const normalized = normalizeType(wallet.type, provider, wallet.currency);

      if (!acc[normalized]) acc[normalized] = [];
      acc[normalized].push(wallet);
      return acc;
    },
    {} as { [key: string]: MappedWallet[] },
  );

  // Finalmente paginar los GRUPOS (no las wallets individuales)
  const groupEntries = Object.entries(allGroupedWallets);
  const start = (currentPage - 1) * perPage;
  const end = start + perPage;
  const paginatedGroupEntries = groupEntries.slice(start, end);
  const groupedWallets = Object.fromEntries(paginatedGroupEntries);

  const handleDelete = async (accountId: string) => {
    console.log('FRONTEND: Enviando ID para eliminar:', accountId);
    const token = session?.accessToken;
    if (!token) {
      setError('No estás autenticado. Por favor, inicia sesión de nuevo.');
      return;
    }

    try {
      await removeWallet(accountId, token);
    } catch (error) {
      console.error('Error eliminando cuenta:', error);
      setError('No se pudo eliminar la cuenta. Inténtalo de nuevo.');
    }
  };

  const handleEdit = (accountId: string) => {
    console.log('FRONTEND: Editando cuenta:', accountId);
    const wallet = wallets.find((w) => w.id === accountId);
    if (wallet) {
      setEditingWallet(wallet);
      setEditModalOpen(true);
    }
  };

  return (
    <section className="mx-auto mb-24 mt-14 w-full max-w-[1000px] px-4 lg:max-w-[1200px] lg:px-[100px]">
      <div className="mb-8 flex flex-col gap-4">
        <div className="mx-auto w-full rounded-xl">
          <h1 className="text-start font-titleFont text-[40px] font-semibold">Cuentas de Billeteras Virtuales</h1>
        </div>
        {/* Botones de acción fuera del Dialog para control manual */}
        <div className="flex w-full justify-end px-2 sm:justify-end sm:px-0">
          <ShortButton
            text="Añadir Cuenta"
            onButtonClick={() => setOpen(true)}
            fondoOscuro={true}
            className="hidden md-phone:block"
          />
          <button
            onClick={() => setOpen(true)}
            className="flex items-center justify-center rounded-full bg-custom-blue p-3 text-white shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:bg-custom-whiteD-500 md-phone:hidden"
          >
            <Plus className="size-4 text-custom-whiteD-500 dark:text-black" />
          </button>
        </div>

        {/* Dialog controlado únicamente por el estado 'open' */}
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent
            className={clsx(
              'top-[55%] mx-auto flex w-full max-w-md flex-col rounded-2xl bg-[#4B4B4B] p-6',
              isDark ? 'dark:!border-[#373737] dark:!bg-[#4B4B4B]' : '!bg-custom-whiteD-500',
            )}
          >
            <AddAccountForm
              onSubmitData={handleAccountAdded}
              walletType={walletType}
              setWalletType={setWalletType}
              isOpen={open}
              setOpen={setOpen}
            />
          </DialogContent>
        </Dialog>
      </div>
      <div className="justify-items-center space-y-6">
        {error && <div className="py-10 text-center text-red-500">{error}</div>}
        {wallets.length === 0 ? (
          <EmptyStateContainer
            title="Todavía no agregaste ninguna billetera virtual."
            icon={{
              light: walletLight,
              dark: walletDark,
            }}
          />
        ) : (
          <>
            {Object.entries(groupedWallets).map(([type, group]) => (
              <WalletGroupCard
                key={type}
                type={type}
                wallets={group}
                onDelete={handleDelete}
                onEdit={handleEdit}
                onToggleFavorite={toggleFavorite}
                isFavorite={isFavorite}
              />
            ))}

            {/* Componente de Paginación */}
            {groupEntries.length > perPage && (
              <div className="mt-8 w-full border-t border-gray-200 pt-6 dark:border-gray-700">
                <Pagination
                  currentPage={currentPage}
                  totalPages={Math.ceil(groupEntries.length / perPage)}
                  totalItems={groupEntries.length}
                  itemsCount={paginatedGroupEntries.length}
                  onPageChange={setCurrentPage}
                  type="billeteras"
                  showMessage={false}
                />
              </div>
            )}
          </>
        )}
      </div>

      {/* Modal de Edición */}
      <Dialog open={editModalOpen} onOpenChange={setEditModalOpen}>
        <DialogContent
          className={clsx(
            'top-[55%] mx-auto flex w-full max-w-md flex-col rounded-2xl bg-[#4B4B4B] p-6',
            isDark ? 'dark:!border-[#373737] dark:!bg-[#4B4B4B]' : '!bg-custom-whiteD-500',
          )}
        >
          {editingWallet && (
            <AddAccountForm
              onSubmitData={async (formData) => {
                // TODO: Implementar lógica de actualización
                console.log('Actualizar wallet:', editingWallet.id, formData);
                setEditModalOpen(false);
                setEditingWallet(null);
              }}
              walletType={walletType}
              setWalletType={setWalletType}
              isOpen={editModalOpen}
              setOpen={setEditModalOpen}
              editMode={true}
              initialData={editingWallet}
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
