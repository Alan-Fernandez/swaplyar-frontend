import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/src/modules/shared/infrastructure/utils/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground shadow hover:bg-primary/90',
        destructive: 'bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90',
        outline: 'border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground',
        secondary: 'bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        link: 'text-primary underline-offset-4 hover:underline',
        glass: 'bg-transparent border border-[#012a8d] text-[#012a8d] font-[family-name:var(--font-open-sans)] font-semibold text-[18px] rounded-full hover:bg-transparent hover:text-[#012a8d] hover:outline hover:outline-1 hover:outline-[#012a8d] hover:outline-offset-2 transition-all duration-200 dark:text-[#EBE7E0] dark:border-[#EBE7E0] dark:hover:bg-transparent dark:hover:text-[#EBE7E0] dark:hover:outline-[#EBE7E0]',
        action: 'bg-[#012a8e] text-[#fffffb] font-[family-name:var(--font-open-sans)] font-semibold text-[18px] rounded-full border border-transparent hover:bg-[#012a8e] hover:border-[#012a8e] hover:outline hover:outline-1 hover:outline-[#012a8e] hover:outline-offset-2 disabled:bg-azul-m-100 disabled:text-[#fffffb] disabled:opacity-100 transition-all duration-200 shadow-none dark:bg-marfil dark:text-atracita dark:hover:bg-marfil dark:hover:text-atracita dark:hover:border-marfil dark:hover:outline-marfil dark:disabled:bg-marfil-800',
      },
      size: {
        default: 'h-9 px-4 py-2',
        sm: 'h-8 rounded-md px-3 text-xs',
        lg: 'h-10 rounded-md px-8',
        icon: 'h-9 w-9',
        responsive: 'h-[38px] md:h-[45px] lg:h-[48px] px-4 md:px-6 lg:px-8 text-sm md:text-base lg:text-lg',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
  VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

export const LoaderSvg = ({ className }: { className?: string }) => (
  <svg
    version="1.1"
    id="cog9_1_"
    xmlns="http://www.w3.org/2000/svg"
    x="0px"
    y="0px"
    viewBox="-13 -9 45 45"
    xmlSpace="preserve"
    className={cn('aspect-square shrink-0 scale-[3.5]', className)}
  >
    <style>
      {`
        .box5631 {
            transform-origin: 50% 50%;
            fill: currentColor;
        }
        @keyframes moveBox5631-1 {
            9.09% { transform: translate(-12px, 0); }
            18.18% { transform: translate(0px, 0); }
            27.27% { transform: translate(0px, 0); }
            36.36% { transform: translate(12px, 0); }
            45.45% { transform: translate(12px, 12px); }
            54.54% { transform: translate(12px, 12px); }
            63.63% { transform: translate(12px, 12px); }
            72.72% { transform: translate(12px, 0px); }
            81.81% { transform: translate(0px, 0px); }
            90.90% { transform: translate(-12px, 0px); }
            100% { transform: translate(0px, 0px); }
        }
        .box5631:nth-child(1) { animation: moveBox5631-1 4s infinite; }

        @keyframes moveBox5631-2 {
            9.09% { transform: translate(0, 0); }
            18.18% { transform: translate(12px, 0); }
            27.27% { transform: translate(0px, 0); }
            36.36% { transform: translate(12px, 0); }
            45.45% { transform: translate(12px, 12px); }
            54.54% { transform: translate(12px, 12px); }
            63.63% { transform: translate(12px, 12px); }
            72.72% { transform: translate(12px, 12px); }
            81.81% { transform: translate(0px, 12px); }
            90.90% { transform: translate(0px, 12px); }
            100% { transform: translate(0px, 0px); }
        }
        .box5631:nth-child(2) { animation: moveBox5631-2 4s infinite; }

        @keyframes moveBox5631-3 {
            9.09% { transform: translate(-12px, 0); }
            18.18% { transform: translate(-12px, 0); }
            27.27% { transform: translate(0px, 0); }
            36.36% { transform: translate(-12px, 0); }
            45.45% { transform: translate(-12px, 0); }
            54.54% { transform: translate(-12px, 0); }
            63.63% { transform: translate(-12px, 0); }
            72.72% { transform: translate(-12px, 0); }
            81.81% { transform: translate(-12px, -12px); }
            90.90% { transform: translate(0px, -12px); }
            100% { transform: translate(0px, 0px); }
        }
        .box5631:nth-child(3) { animation: moveBox5631-3 4s infinite; }

        @keyframes moveBox5631-4 {
            9.09% { transform: translate(-12px, 0); }
            18.18% { transform: translate(-12px, 0); }
            27.27% { transform: translate(-12px, -12px); }
            36.36% { transform: translate(0px, -12px); }
            45.45% { transform: translate(0px, 0px); }
            54.54% { transform: translate(0px, -12px); }
            63.63% { transform: translate(0px, -12px); }
            72.72% { transform: translate(0px, -12px); }
            81.81% { transform: translate(-12px, -12px); }
            90.90% { transform: translate(-12px, 0px); }
            100% { transform: translate(0px, 0px); }
        }
        .box5631:nth-child(4) { animation: moveBox5631-4 4s infinite; }

        @keyframes moveBox5631-5 {
            9.09% { transform: translate(0, 0); }
            18.18% { transform: translate(0, 0); }
            27.27% { transform: translate(0, 0); }
            36.36% { transform: translate(12px, 0); }
            45.45% { transform: translate(12px, 0); }
            54.54% { transform: translate(12px, 0); }
            63.63% { transform: translate(12px, 0); }
            72.72% { transform: translate(12px, 0); }
            81.81% { transform: translate(12px, -12px); }
            90.90% { transform: translate(0px, -12px); }
            100% { transform: translate(0px, 0px); }
        }
        .box5631:nth-child(5) { animation: moveBox5631-5 4s infinite; }

        @keyframes moveBox5631-6 {
            9.09% { transform: translate(0, 0); }
            18.18% { transform: translate(-12px, 0); }
            27.27% { transform: translate(-12px, 0); }
            36.36% { transform: translate(0px, 0); }
            45.45% { transform: translate(0px, 0); }
            54.54% { transform: translate(0px, 0); }
            63.63% { transform: translate(0px, 0); }
            72.72% { transform: translate(0px, 12px); }
            81.81% { transform: translate(-12px, 12px); }
            90.90% { transform: translate(-12px, 0px); }
            100% { transform: translate(0px, 0px); }
        }
        .box5631:nth-child(6) { animation: moveBox5631-6 4s infinite; }

        @keyframes moveBox5631-7 {
            9.09% { transform: translate(12px, 0); }
            18.18% { transform: translate(12px, 0); }
            27.27% { transform: translate(12px, 0); }
            36.36% { transform: translate(0px, 0); }
            45.45% { transform: translate(0px, -12px); }
            54.54% { transform: translate(12px, -12px); }
            63.63% { transform: translate(0px, -12px); }
            72.72% { transform: translate(0px, -12px); }
            81.81% { transform: translate(0px, 0px); }
            90.90% { transform: translate(12px, 0px); }
            100% { transform: translate(0px, 0px); }
        }
        .box5631:nth-child(7) { animation: moveBox5631-7 4s infinite; }

        @keyframes moveBox5631-8 {
            9.09% { transform: translate(0, 0); }
            18.18% { transform: translate(-12px, 0); }
            27.27% { transform: translate(-12px, -12px); }
            36.36% { transform: translate(0px, -12px); }
            45.45% { transform: translate(0px, -12px); }
            54.54% { transform: translate(0px, -12px); }
            63.63% { transform: translate(0px, -12px); }
            72.72% { transform: translate(0px, -12px); }
            81.81% { transform: translate(12px, -12px); }
            90.90% { transform: translate(12px, 0px); }
            100% { transform: translate(0px, 0px); }
        }
        .box5631:nth-child(8) { animation: moveBox5631-8 4s infinite; }

        @keyframes moveBox5631-9 {
            9.09% { transform: translate(-12px, 0); }
            18.18% { transform: translate(-12px, 0); }
            27.27% { transform: translate(0px, 0); }
            36.36% { transform: translate(-12px, 0); }
            45.45% { transform: translate(0px, 0); }
            54.54% { transform: translate(0px, 0); }
            63.63% { transform: translate(-12px, 0); }
            72.72% { transform: translate(-12px, 0); }
            81.81% { transform: translate(-24px, 0); }
            90.90% { transform: translate(-12px, 0); }
            100% { transform: translate(0px, 0); }
        }
        .box5631:nth-child(9) { animation: moveBox5631-9 4s infinite; }
      `}
    </style>
    <g>
      <circle className="box5631" cx="13" cy="1" r="5" />
      <circle className="box5631" cx="13" cy="1" r="5" />
      <circle className="box5631" cx="25" cy="25" r="5" />
      <circle className="box5631" cx="13" cy="13" r="5" />
      <circle className="box5631" cx="13" cy="13" r="5" />
      <circle className="box5631" cx="25" cy="13" r="5" />
      <circle className="box5631" cx="1" cy="25" r="5" />
      <circle className="box5631" cx="13" cy="25" r="5" />
      <circle className="box5631" cx="25" cy="25" r="5" />
    </g>
  </svg>
);

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, loading, children, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(
          buttonVariants({ variant, size, className }),
          loading &&
          variant === 'action' &&
          '!bg-transparent !border-none !shadow-none !text-azul-m-500 hover:!bg-transparent h-full dark:!bg-transparent dark:!text-azul-m-200 dark:hover:!bg-transparent disabled:!bg-transparent disabled:!opacity-100 !px-0',
        )}
        ref={ref}
        disabled={props.disabled || loading}
        {...props}
      >
        {loading ? (
          <div className="flex h-full w-full items-center justify-center overflow-hidden">
            <LoaderSvg className="h-[38px] w-[38px] md:h-[45px] md:w-[45px] lg:h-[48px] lg:w-[48px]" />
          </div>
        ) : (
          children
        )}
      </Comp>
    );
  },
);
Button.displayName = 'Button';

export { Button, buttonVariants };
