import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';

type IconsTabletProps = {
  children: React.ReactNode;
  text: string;
  classname?: string;
};

const IconsTablet: React.FC<IconsTabletProps> = ({ children, text, classname }) => {
  const isDark = useDarkTheme();

  return (
    <div
      className={`${classname} h-[50px] items-center rounded-full bg-nav-blue bg-clip-padding dark:bg-[#EBE7E0] xs:flex xs:border-6 lg:w-[192px] lg:border-transparent`}
    >
      {children}
      <p className="text-l hidden text-nowrap font-semibold leading-5 text-white dark:text-black xs:block lg:-ml-1">
        {text}
      </p>
    </div>
  );
};

export default IconsTablet;
