'use client';

import { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogTrigger } from '@/ui/Dialog';
import AddAccountForm from '@/components/wallets/addAccountForm';
import { useDarkTheme } from '@/context/theme-Provider/themeProvider';
import { signOut, useSession } from 'next-auth/react';
import Link from 'next/link';
import clsx from 'clsx';
import { normalizeType } from '@/lib/admin/normalizeType';
import ShortButton from '@/ui/NewButtons/ShortButton';
import WalletGroupCard from '@/components/wallets/WalletGroupCard';
import useWalletStore from '@/context/store/useWalletStore';
import { MappedWallet } from '@/data/types/wallets';
import { Plus } from 'lucide-react';
import { Pagination } from '@/ui/Pagination/pagination';

export default function VirtualWallets() {
  const { data: session } = useSession();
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
    const wallet = wallets.find((w) => w.id === accountId);
    if (wallet) {
      setEditingWallet(wallet);
      setEditModalOpen(true);
    }
  };

  return (
    <section className="mx-auto mb-24 mt-14 w-full max-w-[1000px] px-4 lg:max-w-[1200px] lg:px-[100px]">
      <div className="mb-8 flex flex-col gap-4">
        <div className=" mx-auto  w-full rounded-xl  ">
          <h1 className="text-start  text-[40px] font-semibold font-titleFont">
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
                  className="hidden md-phone:block"
                />
                <button
                  onClick={() => setOpen(true)}
                  className="flex items-center justify-center rounded-full bg-custom-blue p-3 text-white shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:bg-custom-whiteD-500 md-phone:hidden"
                >
                  <Plus className="size-4 text-custom-whiteD-500 dark:text-black" />
                </button>
              </>
            </DialogTrigger>
          </div>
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
              <div
      className="rounded-2xl bg-custom-whiteD-500 p-4 text-center text-gray-600 dark:bg-custom-grayD-800 dark:text-white w-full
      h-[331px] justify-center flex items-center shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]">
      <div className="w-[366px] h-[80px] justify-center flex items-center gap-[4px]">
        <i className="justify-center flex items-center rounded-full bg-gray-200 dark:bg-[#3a3a3a] w-[80px] h-[80px]">
          
          {/*SVG LIGHT */}
          <div className="dark:hidden">
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
              <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="40" cy="40" r="40" fill="#F5F5F5"/>
              <path d="M51.5 9L52.7154 12.2846L56 13.5L52.7154 14.7154L51.5 18L50.2846 14.7154L47 13.5L50.2846 12.2846L51.5 9Z" fill="#E0E0E0"/>
              <path d="M59 16L59.8103 18.1897L62 19L59.8103 19.8103L59 22L58.1897 19.8103L56 19L58.1897 18.1897L59 16Z" fill="#E0E0E0"/>
              <path d="M23 27.8611C23 26.5719 23.5122 25.3354 24.4238 24.4238C25.3354 23.5122 26.5719 23 27.8611 23H54.6672C55.0561 23 55.2486 23 55.4061 23.0544C55.5437 23.1029 55.6687 23.1818 55.7717 23.2851C55.8747 23.3884 55.9531 23.5136 56.0011 23.6514C56.0556 23.8069 56.0556 24.0014 56.0556 24.3903C56.0556 26.7158 56.0556 27.8806 55.7289 28.8158C55.4392 29.6427 54.967 30.3938 54.3473 31.0132C53.7275 31.6326 52.9762 32.1044 52.1492 32.3936C51.2139 32.7222 50.0472 32.7222 47.7217 32.7222H46.3333M23 27.8611C23 29.1504 23.5122 30.3868 24.4238 31.2984C25.3354 32.2101 26.5719 32.7222 27.8611 32.7222H54.1111C55.9447 32.7222 56.8606 32.7222 57.4303 33.2919C58 33.8617 58 34.7775 58 36.6111V40.5M23 27.8611V48.2778C23 51.945 23 53.7767 24.1394 54.9161C25.2789 56.0556 27.1106 56.0556 30.7778 56.0556H54.1111C55.9447 56.0556 56.8606 56.0556 57.4303 55.4858C58 54.9161 58 54.0003 58 52.1667V48.2778M58 40.5H50.2222C48.3886 40.5 47.4728 40.5 46.9031 41.0697C46.3333 41.6394 46.3333 42.5553 46.3333 44.3889C46.3333 46.2225 46.3333 47.1383 46.9031 47.7081C47.4728 48.2778 48.3886 48.2778 50.2222 48.2778H58M58 40.5V48.2778" stroke="url(#paint0_linear_20785_17851)" stroke-width="2"/>
              <defs>
              <linearGradient id="paint0_linear_20785_17851" x1="40.5" y1="23" x2="40.5" y2="56.0556" gradientUnits="userSpaceOnUse">
              <stop stop-color="#CECECE"/>
              <stop offset="1" stop-color="#707070"/>
              </linearGradient>
              </defs>
              </svg>
            </svg>
          </div>

          {/*  SVG DARK */}
          <div className="hidden dark:block">
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
              <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="40" cy="40" r="40" fill="#646464"/>
                <path d="M51.5 9L52.7154 12.2846L56 13.5L52.7154 14.7154L51.5 18L50.2846 14.7154L47 13.5L50.2846 12.2846L51.5 9Z" fill="#323232"/>
                <path d="M59 16L59.8103 18.1897L62 19L59.8103 19.8103L59 22L58.1897 19.8103L56 19L58.1897 18.1897L59 16Z" fill="#323232"/>
                <path d="M23 28.3611C23 27.0719 23.5122 25.8354 24.4238 24.9238C25.3354 24.0122 26.5719 23.5 27.8611 23.5H54.6672C55.0561 23.5 55.2486 23.5 55.4061 23.5544C55.5437 23.6029 55.6687 23.6818 55.7717 23.7851C55.8747 23.8884 55.9531 24.0136 56.0011 24.1514C56.0556 24.3069 56.0556 24.5014 56.0556 24.8903C56.0556 27.2158 56.0556 28.3806 55.7289 29.3158C55.4392 30.1427 54.967 30.8938 54.3473 31.5132C53.7275 32.1326 52.9762 32.6044 52.1492 32.8936C51.2139 33.2222 50.0472 33.2222 47.7217 33.2222H46.3333M23 28.3611C23 29.6504 23.5122 30.8868 24.4238 31.7984C25.3354 32.7101 26.5719 33.2222 27.8611 33.2222H54.1111C55.9447 33.2222 56.8606 33.2222 57.4303 33.7919C58 34.3617 58 35.2775 58 37.1111V41M23 28.3611V48.7778C23 52.445 23 54.2767 24.1394 55.4161C25.2789 56.5556 27.1106 56.5556 30.7778 56.5556H54.1111C55.9447 56.5556 56.8606 56.5556 57.4303 55.9858C58 55.4161 58 54.5003 58 52.6667V48.7778M58 41H50.2222C48.3886 41 47.4728 41 46.9031 41.5697C46.3333 42.1394 46.3333 43.0553 46.3333 44.8889C46.3333 46.7225 46.3333 47.6383 46.9031 48.2081C47.4728 48.7778 48.3886 48.7778 50.2222 48.7778H58M58 41V48.7778" stroke="url(#paint0_linear_20788_17863)" stroke-width="2"/>
                <defs>
                <linearGradient id="paint0_linear_20788_17863" x1="40.5" y1="23.5" x2="40.5" y2="56.5556" gradientUnits="userSpaceOnUse">
                <stop stop-color="#CECECE"/>
                <stop offset="1" stop-color="#6A6A6A"/>
                </linearGradient>
                </defs>
                </svg>
            </svg>
          </div>

        </i>
          {/*TEXT */}
        <p className="text-custom-grayD-500 text-[14px] font-inter leading-[16px] flex text-start">
          Todavía no agregaste ninguna billetera virtual.
        </p>
      </div>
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
