import Footer from '@/src/modules/shared/presentation/components/layouts/footer/Footer';
import { TopMenu } from '@/src/modules/shared/presentation/components/navigation/top-menu/TopMenu';

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <TopMenu />
      {children}
      <Footer />
    </>
  );
}
