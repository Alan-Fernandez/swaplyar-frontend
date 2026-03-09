import { ComponentType, ReactNode } from "react";

export interface EmptyStateProps {
  title: ReactNode;
  icon: {
    light: ComponentType;
    dark: ComponentType;
  };
  className?: string;
}

const EmptyStateContainer = ({ title, icon, className = "" }: EmptyStateProps) => {
  const LightIcon = icon.light;
  const DarkIcon = icon.dark;

  return (
    <div
      className={`liquid-glass p-4 text-atracita-800 dark:text-marfil-100 w-full rounded-2xl
      h-[331px] flex items-center justify-center shadow-infoCard ${className}`}
    >
      <div className="flex items-center gap-6">
        <i className="flex items-center justify-center w-[80px] h-[80px] rounded-full bg-black/5 dark:bg-white/5">

          {/* LIGHT */}
          <div className="dark:hidden">
            <LightIcon />
          </div>

          {/* DARK */}
          <div className="hidden dark:block">
            <DarkIcon />
          </div>

        </i>

        <p className="text-body-3 font-textFont text-start">
          {title}
        </p>
      </div>
    </div>
  );
}
export default EmptyStateContainer;