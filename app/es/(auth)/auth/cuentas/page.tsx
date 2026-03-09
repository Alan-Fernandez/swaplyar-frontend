import WalletPage from '@/src/modules/wallet/presentation/pages/WalletPage';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Seleccionar Cuenta | SwaplyAr',
  description:
    'Gestiona tus cuentas y billeteras virtuales en SwaplyAr. Añade, edita o elimina tus métodos de pago y cobro de forma segura.',
};

export default function Page() {
  return <WalletPage />;
}
