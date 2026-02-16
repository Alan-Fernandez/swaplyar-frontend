'use client';

import { cn } from '@/src/modules/shared/infrastructure/utils/utils';

interface ToggleProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
    disabled?: boolean;
    size?: 'sm' | 'md' | 'lg';
    label?: string;
    labelPosition?: 'left' | 'right';
    className?: string;
    id?: string;
}

/**
 * Toggle Switch — Kigen Design System
 *
 * Implements all 8 Figma states:
 * ┌─────────────┬───────────┬──────────┬───────────┬───────────┐
 * │             │ Default   │ Hover    │ Focus     │ Disabled  │
 * ├─────────────┼───────────┼──────────┼───────────┼───────────┤
 * │ OFF (false) │ gray-100  │ gray-200 │ ring      │ gray-100  │
 * │ ON  (true)  │ azul-m    │ azul-m   │ ring      │ gray-100  │
 * └─────────────┴───────────┴──────────┴───────────┴───────────┘
 */
const Toggle: React.FC<ToggleProps> = ({
    checked,
    onChange,
    disabled = false,
    size = 'md',
    label,
    labelPosition = 'right',
    className,
    id,
}) => {
    const sizeConfig = {
        sm: { track: 'h-[20px] w-[36px]', knob: 'size-[16px]', translate: 'translate-x-[16px]', padding: 'p-[2px]' },
        md: { track: 'h-[24px] w-[44px]', knob: 'size-[20px]', translate: 'translate-x-[20px]', padding: 'p-[2px]' },
        lg: { track: 'h-[28px] w-[52px]', knob: 'size-[24px]', translate: 'translate-x-[24px]', padding: 'p-[2px]' },
    };

    const { track, knob, translate, padding } = sizeConfig[size];

    const handleToggle = () => {
        if (!disabled) {
            onChange(!checked);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            handleToggle();
        }
    };

    return (
        <div
            className={cn('inline-flex items-center gap-3', className)}
        >
            {label && labelPosition === 'left' && (
                <label
                    htmlFor={id}
                    className={cn(
                        'font-textFont text-sm select-none',
                        disabled ? 'text-atracita-300 dark:text-atracita-600' : 'text-atracita-700 dark:text-marfil-200 cursor-pointer'
                    )}
                >
                    {label}
                </label>
            )}

            <button
                id={id}
                type="button"
                role="switch"
                aria-checked={checked}
                aria-label={label}
                disabled={disabled}
                onClick={handleToggle}
                onKeyDown={handleKeyDown}
                className={cn(
                    // Base track
                    'relative inline-flex items-center rounded-full transition-colors duration-200 ease-in-out',
                    padding,
                    track,

                    // Focus ring (Figma: 4px spread #F4EBFF → azul-m-100/50)
                    'focus:outline-none focus-visible:ring-4 focus-visible:ring-azul-m-100/50',

                    // Track color states
                    checked
                        ? disabled
                            ? 'bg-marfil-300 dark:bg-atracita-700'                       // ON + Disabled
                            : 'bg-azul-m-500 hover:bg-azul-m-600 dark:bg-azul-m-400 dark:hover:bg-azul-m-300'  // ON + Default/Hover
                        : disabled
                            ? 'bg-marfil-200 dark:bg-atracita-800'                       // OFF + Disabled
                            : 'bg-marfil-300 hover:bg-marfil-400 dark:bg-atracita-700 dark:hover:bg-atracita-600', // OFF + Default/Hover

                    // Cursor
                    disabled ? 'cursor-not-allowed' : 'cursor-pointer',
                )}
            >
                {/* Knob */}
                <span
                    className={cn(
                        'inline-block rounded-full bg-white transition-transform duration-200 ease-in-out',
                        knob,

                        // Shadow (Figma: Shadow/sm)
                        'shadow-[0_1px_2px_rgba(10,13,18,0.06),0_1px_3px_rgba(10,13,18,0.10)]',

                        // Slide position
                        checked ? translate : 'translate-x-0',

                        // Disabled knob opacity
                        disabled && 'opacity-60',
                    )}
                />
            </button>

            {label && labelPosition === 'right' && (
                <label
                    htmlFor={id}
                    className={cn(
                        'font-textFont text-sm select-none',
                        disabled ? 'text-atracita-300 dark:text-atracita-600' : 'text-atracita-700 dark:text-marfil-200 cursor-pointer'
                    )}
                >
                    {label}
                </label>
            )}
        </div>
    );
};

export default Toggle;
