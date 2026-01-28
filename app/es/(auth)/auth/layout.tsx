import { FooterInternal } from '@/components/auth/layout-components/FooterInternal';
import NavbarInternal from '@/components/auth/layout-components/NavbarInternal';
import AnimatedBlurredCircles from '@/src/modules/shared/presentation/components/ui/animations/AnimatedBlurredCircles';

export default function layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-inherit">
      <NavbarInternal />
      <div className="relative z-0">
        <AnimatedBlurredCircles tope="top-[124px] z-10 "></AnimatedBlurredCircles>
      </div>
      <main className="relative min-h-screen bg-none">{children}</main>
      <FooterInternal />
    </div>
  );
}
