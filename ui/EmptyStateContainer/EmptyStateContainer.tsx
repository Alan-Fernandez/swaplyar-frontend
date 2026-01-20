import { ComponentType } from "react";

export interface EmptyStateProps {
  title: string;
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
      className={`bg-custom-whiteD-500 p-4 text-gray-600 dark:bg-custom-grayD-800 dark:text-white w-full
      h-[331px] flex items-center justify-center shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] ${className}`}
    >
      <div className="flex items-center gap-[4px]">
        <i className="flex items-center justify-center w-[80px] h-[80px] rounded-full bg-gray-200 dark:bg-[#3a3a3a]">

          {/* LIGHT */}
          <div className="dark:hidden">
            <LightIcon />
          </div>

          {/* DARK */}
          <div className="hidden dark:block">
            <DarkIcon />
          </div>

        </i>

        <p className="text-[14px] font-inter leading-[16px] text-start">
          {title}
        </p>
      </div>
    </div>
  );
}
export default EmptyStateContainer;