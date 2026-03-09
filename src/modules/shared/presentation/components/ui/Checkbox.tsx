'use client';

import * as React from 'react';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { cn } from '@/src/modules/shared/infrastructure/utils/utils';

interface CheckboxProps
    extends React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root> {
    error?: boolean;
}

const CheckIcon = () => (
    <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none"
    >
        <path
            d="M11.6667 3.5L5.25 9.91667L2.33333 7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

const Checkbox = React.forwardRef<
    React.ElementRef<typeof CheckboxPrimitive.Root>,
    CheckboxProps
>(({ className, error, disabled, ...props }, ref) => (
    <CheckboxPrimitive.Root
        ref={ref}
        disabled={disabled}
        className={cn(
            // Base: 20×20, rounded-[10px], transition
            'peer inline-flex size-5 shrink-0 items-center justify-center rounded-[10px] border transition-all duration-200 cursor-pointer',
            'focus-visible:outline-none',

            // ── LIGHT MODE ──

            // Unchecked Default (Figma: bg #FDFDFD, border #D5D7DA)
            'bg-marfil-25 border-[#D5D7DA]',

            // Unchecked Hover (Figma: bg #E3E9F5, border #012A8D)
            'hover:bg-azul-m-50 hover:border-azul-m-500',

            // Unchecked Focus (Figma: bg #FDFDFD, border #C8D4EB, ring #EBEEFF)
            'focus-visible:border-azul-m-100 focus-visible:shadow-[0px_0px_0px_4px_#EBEEFF]',

            // Checked Default (Figma: bg #012A8D, border #012A8D, white ✓)
            'data-[state=checked]:bg-azul-m-500 data-[state=checked]:border-azul-m-500 data-[state=checked]:text-white',

            // Checked Hover (same as checked default)
            'data-[state=checked]:hover:bg-azul-m-500 data-[state=checked]:hover:border-azul-m-500',

            // Checked Focus (Figma: ring on top of checked)
            'data-[state=checked]:focus-visible:shadow-[0px_0px_0px_4px_#EBEEFF]',

            // Disabled Unchecked (Figma: bg #F5F5F5, border #E9EAEB)
            'disabled:cursor-not-allowed disabled:bg-[#F5F5F5] disabled:border-[#E9EAEB] disabled:hover:bg-[#F5F5F5] disabled:hover:border-[#E9EAEB]',

            // Disabled Checked (Figma: bg #E9EAEB, border #E9EAEB)
            'disabled:data-[state=checked]:bg-[#E9EAEB] disabled:data-[state=checked]:border-[#E9EAEB] disabled:data-[state=checked]:text-white',

            // Error states
            error && 'border-red-500 hover:border-red-500 focus-visible:border-red-500 focus-visible:shadow-[0px_0px_0px_4px_#FEE4E2]',
            error && 'data-[state=checked]:bg-red-500 data-[state=checked]:border-red-500',

            // ── DARK MODE ──
            'dark:bg-atracita-600 dark:border-atracita-300',
            'dark:hover:bg-atracita-500 dark:hover:border-marfil',
            'dark:focus-visible:border-marfil-300 dark:focus-visible:shadow-[0px_0px_0px_4px_rgba(235,231,224,0.15)]',
            'dark:data-[state=checked]:bg-marfil dark:data-[state=checked]:border-marfil dark:data-[state=checked]:text-atracita',
            'dark:data-[state=checked]:hover:bg-marfil-400 dark:data-[state=checked]:hover:border-marfil-400',
            'dark:disabled:bg-atracita-700 dark:disabled:border-atracita-400',
            'dark:disabled:data-[state=checked]:bg-atracita-400 dark:disabled:data-[state=checked]:border-atracita-400 dark:disabled:data-[state=checked]:text-atracita-200',

            className,
        )}
        {...props}
    >
        <CheckboxPrimitive.Indicator className="flex items-center justify-center">
            <CheckIcon />
        </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
));

Checkbox.displayName = 'Checkbox';

export { Checkbox };
