'use client';

import { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/Dialog';
import { useDarkTheme } from '@/components/ui/theme-Provider/themeProvider';
import { signOut, useSession } from 'next-auth/react';
import Link from 'next/link';
import clsx from 'clsx';
import ShortButton from '@/components/ui/NewButtons/ShortButton';
import WalletGroupCard from '@/components/wallets/WalletGroupCard';
import { usePaymentAccountsStore } from '@/store/usePaymentAccountsStore';
import {
  convertFormDataToBankRequest,
  convertFormDataToVirtualBankRequest,
  convertFormDataToCryptoRequest,
} from '@/utils/accountFormAdapter';
import type { PaymentAccount } from '@/types/paymentAccounts';
import type { AccountFormData } from '@/types/forms';
import { Plus } from 'lucide-react';
import { Pagination } from '@/components/ui/Pagination/pagination';
import AddAccountForm from '@/components/wallets/AddAccountForm';

export default function VirtualWallets() {
  const { data: session } = useSession();
  const { isDark } = useDarkTheme();
  const [accountType, setAccountType] = useState<'bank' | 'virtual_bank' | 'crypto' | 'pix' | null>(null);
  const [open, setOpen] = useState(false);
  const [editingAccount, setEditingAccount] = useState<PaymentAccount | null>(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const hasInitialized = useRef(false);

  // Usar el nuevo store de Payment Accounts
  const {
    bankAccounts,
    virtualBankAccounts,
    cryptoAccounts,
    isLoading,
    error,
    fetchAllUserAccounts,
    setError,
    clearError,
    currentPage,
    setCurrentPage,
    perPage,
    loadFavoritesFromStorage,
    toggleFavorite,
    isFavorite,
    getAllAccounts,
    createBank,
    createVirtualBank,
    createCrypto,
    updateBank,
    updateVirtualBank,
    updateCrypto,
    deleteBank,
    deleteVirtualBank,
    deleteCrypto,
  } = usePaymentAccountsStore();

  // Cargar favoritos desde localStorage al montar (solo una vez)
  useEffect(() => {
    loadFavoritesFromStorage();
  }, [loadFavoritesFromStorage]);

  // Fetch initial accounts (solo una vez al montar o cambiar sesión)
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

      fetchAllUserAccounts(token).catch((err) => {
        if (err?.message === 'Unauthorized') {
          setError('Tu sesión expiró. Por favor, inicia sesión nuevamente.');
          signOut({ callbackUrl: '/es/iniciar-sesion' });
        }
      });
    }
  }, [session, fetchAllUserAccounts, setError]);

  const handleAccountAdded = async (formData: AccountFormData) => {
    const token = session?.accessToken;
    
    if (!token) {
      setError('No estás autenticado. Por favor, inicia sesión de nuevo.');
      return;
    }

    if (!accountType) {
      setError('Por favor, selecciona un tipo de cuenta.');
      return;
    }

    try {  
      // Convertir datos del formulario según el tipo de cuenta
      switch (accountType) {
        case 'bank': {
          const bankData = convertFormDataToBankRequest(formData);
          console.log("BankData", bankData);
          const response = await createBank(bankData, token);
          console.log("Bank account created:", response);
          break;
        }

        case 'virtual_bank': {
          const virtualData = convertFormDataToVirtualBankRequest(formData);
          await createVirtualBank(virtualData, token);
          break;
        }

        case 'crypto': {
          const cryptoData = convertFormDataToCryptoRequest(formData);
          await createCrypto(cryptoData, token);
          break;
        }

        case 'pix': {
          // TODO: Implement PIX backend integration when available
          console.log('PIX account creation pending backend integration:', formData);
          setError('PIX aún no está disponible. Próximamente.');
          return;
        }

        default:
          throw new Error(`Tipo de cuenta no soportado: ${accountType}`);
      }

      setOpen(false);
      clearError();
    } catch (error) {
      console.error('Error al agregar la cuenta:', error);
      setError('No se pudo agregar la cuenta. Inténtalo de nuevo.');
    }
  };

  // Obtener todas las cuentas unificadas
  const allAccounts = getAllAccounts();

  // Agrupar cuentas por proveedor (paymentProvider.code) en lugar de accountType
  const groupedAccountsByProvider = allAccounts.reduce(
    (acc, account) => {
      const providerCode = account.details?.paymentProvider?.code || 'unknown';
      if (!acc[providerCode]) acc[providerCode] = [];
      acc[providerCode].push(account);
      return acc;
    },
    {} as { [key: string]: PaymentAccount[] }
  );

  // Ordenar cuentas dentro de cada grupo
  Object.keys(groupedAccountsByProvider).forEach((providerCode) => {
    groupedAccountsByProvider[providerCode].sort((a, b) => {
      return (a.accountName || '').localeCompare(b.accountName || '');
    });
  });

  // Convertir a array de entries y paginar
  const groupEntries = Object.entries(groupedAccountsByProvider);
  const start = (currentPage - 1) * perPage;
  const end = start + perPage;
  const paginatedGroupEntries = groupEntries.slice(start, end);
  const paginatedGroupedAccounts = Object.fromEntries(paginatedGroupEntries);
  console.log("paginatedGroupedAccounts (grouped by provider)", paginatedGroupedAccounts);

  const handleDelete = async (accountId: string) => {
    const token = session?.accessToken;
    if (!token) {
      setError('No estás autenticado. Por favor, inicia sesión de nuevo.');
      return;
    }

    try {
      // Determinar qué tipo de cuenta es y usar el método correcto
      const account = allAccounts.find((acc) => acc.id === accountId);
      if (!account) {
        setError('Cuenta no encontrada.');
        return;
      }

      switch (account.accountType) {
        case 'bank':
          await deleteBank(accountId, token);
          break;
        case 'virtual_bank':
          await deleteVirtualBank(accountId, token);
          break;
        case 'crypto':
          await deleteCrypto(accountId, token);
          break;
      }
      clearError();
    } catch (error) {
      console.error('Error eliminando cuenta:', error);
      setError('No se pudo eliminar la cuenta. Inténtalo de nuevo.');
    }
  };

  const handleEdit = (accountId: string) => {
    const account = allAccounts.find((acc) => acc.id === accountId);
    if (account) {
      setEditingAccount(account);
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
              accountType={accountType}
              setAccountType={setAccountType}
              setOpen={setOpen}
            />
          </DialogContent>
        </Dialog>
      </div>
      <div className="space-y-6 justify-items-center">
        {error && (
          <div className="py-10 text-center text-red-500">{error}</div>
        )}
        {allAccounts.length === 0 ? (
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
            {Object.entries(paginatedGroupedAccounts).map(([providerCode, wallets]) => (
              <WalletGroupCard
                key={providerCode}
                type={providerCode}
                wallets={wallets}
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
          {editingAccount && (() => {
            // Construir defaultValues según el tipo de cuenta
            const getDefaultValues = (): Partial<AccountFormData> => {
              const base = {
                paymentProviderId: editingAccount.details.paymentProvider?.paymentProviderId || '',
                accountName: editingAccount.accountName || '',
              };

              switch (editingAccount.accountType) {
                case 'bank': {
                  const details = editingAccount.details as any;
                  return {
                    ...base,
                    countryId: details.countryId,
                    firstName: details.holderName?.split(' ')[0] || '',
                    lastName: details.holderName?.split(' ').slice(1).join(' ') || '',
                    documentValue: details.documentValue,
                    documentType: details.documentType,
                    bankName: details.bankName,
                    accountNumber: details.accountNumber,
                    currency: details.currency || editingAccount.currency,
                    iban: details.iban,
                    swift: details.swift,
                  };
                }
                case 'virtual_bank': {
                  const details = editingAccount.details as any;
                  return {
                    ...base,
                    emailAccount: details.emailAccount,
                    accountAlias: details.accountAlias,
                    currency: details.currency || editingAccount.currency,
                  };
                }
                case 'crypto': {
                  const details = editingAccount.details as any;
                  return {
                    ...base,
                    cryptoNetworkId: details.cryptoNetwork?.cryptoNetworkId || '',
                    wallet: details.walletAddress,
                    tagOrMemo: details.tagOrMemo,
                  };
                }
                default:
                  return base;
              }
            };

            return (
              <AddAccountForm
                onSubmitData={async (formData: AccountFormData) => {
                  const token = session?.accessToken;
                  const userId = session?.user?.id;
                  
                  if (!token || !userId) {
                    setError('No estás autenticado. Por favor, inicia sesión de nuevo.');
                    return;
                  }

                  try {
                    const formDataWithUserId = { ...formData, userId };
                    
                    switch (editingAccount.accountType) {
                      case 'bank': {
                        const bankData = convertFormDataToBankRequest(formDataWithUserId);
                        await updateBank(editingAccount.id, bankData, token);
                        break;
                      }
                      case 'virtual_bank': {
                        const virtualData = convertFormDataToVirtualBankRequest(formDataWithUserId);
                        await updateVirtualBank(editingAccount.id, virtualData, token);
                        break;
                      }
                      case 'crypto': {
                        const cryptoData = convertFormDataToCryptoRequest(formDataWithUserId);
                        await updateCrypto(editingAccount.id, cryptoData, token);
                        break;
                      }
                    }
                    
                    setEditModalOpen(false);
                    setEditingAccount(null);
                    clearError();
                  } catch (error) {
                    console.error('Error actualizando cuenta:', error);
                    setError('No se pudo actualizar la cuenta. Inténtalo de nuevo.');
                  }
                }}
                accountType={editingAccount.accountType as 'bank' | 'virtual_bank' | 'crypto' | 'pix'}
                setAccountType={setAccountType}
                setOpen={setEditModalOpen}
                defaultValues={getDefaultValues()}
                isEditing={true}
              />
            );
          })()}
        </DialogContent>
      </Dialog>
    </section>
  );
}
