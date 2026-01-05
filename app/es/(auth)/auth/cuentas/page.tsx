'use client';

import { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/Dialog';
import AddAccountForm from '@/components/wallets/addAccountForm';
import { useDarkTheme } from '@/components/ui/theme-Provider/themeProvider';
import { signOut, useSession } from 'next-auth/react';
import Link from 'next/link';
import clsx from 'clsx';
import { normalizeType } from '@/components/admin/utils/normalizeType';
import ShortButton from '@/components/ui/NewButtons/ShortButton';
import WalletGroupCard from '@/components/wallets/WalletGroupCard';
import useWalletStore from '@/store/useWalletStore';
import { MappedWallet } from '@/types/wallets';
import { Plus } from 'lucide-react';
import { Pagination } from '@/components/ui/Pagination/pagination';

export default function VirtualWallets() {
  const { data: session } = useSession();
  const { isDark } = useDarkTheme();
  const [walletType, setWalletType] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [editingWallet, setEditingWallet] = useState<MappedWallet | null>(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const hasInitialized = useRef(false);

  // Usar el store en lugar de estado local
  const { wallets, isLoading, error, fetchAndSetWallets, createWallet, removeWallet, setError, currentPage, setCurrentPage, perPage, loadFavoritesFromStorage, toggleFavorite, isFavorite } = useWalletStore();

  // Cargar favoritos desde localStorage al montar (solo una vez)
  useEffect(() => {
    loadFavoritesFromStorage();
  }, []);

  // Fetch initial wallets (solo una vez al montar o cambiar sesión)
  useEffect(() => {
    const token = session?.accessToken;
    
    if ((session as any)?.error === 'RefreshAccessTokenError') {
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
  }, [session?.accessToken]);

  const handleAccountAdded = async (formData: any) => {
    const token = session?.accessToken;
    if (!token) {
      setError('No estás autenticado. Por favor, inicia sesión de nuevo.');
      return;
    }

    try {
      await createWallet(formData, walletType, token);
      setOpen(false);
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
    const wallet = wallets.find(w => w.id === accountId);
    if (wallet) {
      setEditingWallet(wallet);
      setEditModalOpen(true);
    }
  };

  return (
    <section className="mx-auto mb-24 mt-20 w-full max-w-[1000px] px-4 md-phone:px-8 lg-tablet::px-0">
      <div className="mb-8 flex flex-col gap-4">
        <div className="mb-4">
          <h1 className="text-start text-4xl font-semibold text-gray-800 dark:text-darkText">
            Cuentas de Billeteras Virtuales
          </h1>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <div className="flex w-full justify-end px-2 sm:justify-end sm:px-0">
            <DialogTrigger asChild>
              <>
                <ShortButton
                  text="Añadir Cuenta"
                  onButtonClick={() => setOpen(true)}
                  fondoOscuro={true}
                  className='hidden md-phone:block'
                />
                <button
                  onClick={() => setOpen(true)}
                  className="md-phone:hidden flex items-center justify-center rounded-full bg-custom-blue dark:bg-custom-whiteD-500 p-3 text-white shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  <Plus className='text-custom-whiteD-500 dark:text-black size-4' />
                </button>
              </>
            </DialogTrigger>
          </div>
          <DialogContent
            className={clsx(
              'bg-[#4B4B4B] mx-auto flex w-full max-w-md flex-col rounded-2xl p-6 top-[55%]',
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
      <div className="space-y-6 justify-items-center">
        {error && (
          <div className="py-10 text-center text-red-500">{error}</div>
        )}
        {wallets.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-4 rounded-3xl border bg-[#FFFFFB] p-8 text-center shadow-lg dark:border-gray-700 dark:bg-[#4B4B4B]">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-darkText">Aún no tienes billeteras</h2>
            <p className="max-w-md text-sm text-gray-600 dark:text-custom-grayD-100">
              Agrega una cuenta para recibir o enviar fondos y gestionarlas desde aquí.
            </p>
            <>
              <ShortButton
                text="Añadir Cuenta"
                onButtonClick={() => setOpen(true)}
                fondoOscuro={true}
                className='hidden md:block'
              />
              <button
                onClick={() => setOpen(true)}
                className="md:hidden flex items-center justify-center rounded-full bg-custom-blue p-3 text-white shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                <Plus className='text-custom-whiteD-500 size-4' />
              </button>
            </>
            <p className="mt-2 text-xs text-gray-600 dark:text-custom-grayD-100">
              ¿Necesitas ayuda?{' '}
              <Link href="/es/centro-de-ayuda" className="font-medium text-[#012A8E] underline dark:text-[#EBE7E0]">
                Ver guía para agregar una cuenta
              </Link>
            </p>
          </div>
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
              <div className="w-full mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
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
            'bg-[#4B4B4B] mx-auto flex w-full max-w-md flex-col rounded-2xl p-6 top-[55%]',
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
