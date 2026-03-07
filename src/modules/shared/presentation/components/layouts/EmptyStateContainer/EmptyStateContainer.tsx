import { ComponentType } from 'react';

export interface EmptyStateProps {
  title: string;
  icon: {
    light: ComponentType;
    dark: ComponentType;
  };
  className?: string;
}

const EmptyStateContainer = ({ title, icon, className = '' }: EmptyStateProps) => {
  const LightIcon = icon.light;
  const DarkIcon = icon.dark;

  return (
    <div
      className={`flex h-[331px] w-full items-center justify-center bg-custom-whiteD-500 p-4 text-gray-600 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] dark:bg-custom-grayD-800 dark:text-white ${className}`}
    >
      <div className="flex items-center gap-[4px]">
        <i className="flex h-[80px] w-[80px] items-center justify-center rounded-full bg-gray-200 dark:bg-[#3a3a3a]">
          {/* LIGHT */}
          <div className="dark:hidden">
            <LightIcon />
          </div>

          {/* DARK */}
          <div className="hidden dark:block">
            <DarkIcon />
          </div>
        </i>

        <p className="font-inter text-start text-[14px] leading-[16px]">{title}</p>
      </div>
    </div>
  );
};
export default EmptyStateContainer;
