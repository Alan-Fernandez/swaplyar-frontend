'use client';

import React, { FC, useState, useCallback } from 'react';

interface CopyButtonProps {
    textToCopy: string;
    className?: string;
    size?: 'sm' | 'md' | 'lg';
    onCopy?: () => void;
}

const sizeMap = {
    sm: 'w-5 h-5',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
};

const iconSizeMap = {
    sm: 16,
    md: 20,
    lg: 24,
};

const CopyButton: FC<CopyButtonProps> = ({
    textToCopy,
    className = '',
    size = 'md',
    onCopy,
}) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = useCallback(async () => {
        try {
            await navigator.clipboard.writeText(textToCopy);
            setCopied(true);
            onCopy?.();
            setTimeout(() => setCopied(false), 2000);
        } catch {
            console.error('Failed to copy text');
        }
    }, [textToCopy, onCopy]);

    const iconSize = iconSizeMap[size];

    return (
        <button
            type="button"
            onClick={handleCopy}
            className={`
        group/copy
        inline-flex items-center justify-center
        rounded-3xl border-none
        transition-all duration-200 ease-in-out
        cursor-pointer
        ${sizeMap[size]}
        ${copied
                    ? 'bg-[rgba(151,215,0,0.1)]'
                    : 'bg-transparent hover:bg-transparent active:bg-[rgba(151,215,0,0.1)]'
                }
        ${className}
      `}
            aria-label={copied ? 'Copiado' : 'Copiar'}
        >
            {copied ? (
                /* CHECK icon — press/success state (green) */
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={iconSize}
                    height={iconSize}
                    viewBox="0 0 16 16"
                    fill="none"
                    className="transition-colors duration-200"
                >
                    <path
                        d="m2.75 8.75 3.5 3.5 7-7.5"
                        stroke="#12C971"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            ) : (
                /* COPY icon
                   Default: light → atracita (#252526), dark → marfil (#EBE7E0)
                   Hover:   light → azul-m-500, dark → azul-m-200
                   Active:  #97D700 (lima) */
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={iconSize}
                    height={iconSize}
                    viewBox="0 0 14 17"
                    fill="none"
                    className="transition-colors duration-200"
                >
                    <path
                        d="M10.9874 3.01647C10.9874 2.34906 10.7222 1.70899 10.2502 1.23706C9.7782 0.765128 9.13799 0.5 8.47045 0.5H3.01698C2.34944 0.5 1.70923 0.765128 1.23721 1.23706C0.765181 1.70899 0.5 2.34906 0.5 3.01647V10.9853C0.5 11.6527 0.765181 12.2928 1.23721 12.7647C1.70923 13.2366 2.34944 13.5018 3.01698 13.5018H8.47045C9.13799 13.5018 9.7782 13.2366 10.2502 12.7647C10.7222 12.2928 10.9874 11.6527 10.9874 10.9853V3.01647Z"
                        className="stroke-atracita dark:stroke-marfil group-hover/copy:stroke-azul-m-500 dark:group-hover/copy:stroke-azul-m-200 group-active/copy:stroke-[#97D700]"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M13.5 3.85352V10.9835C13.5 12.3183 12.9696 13.5985 12.0256 14.5424C11.0815 15.4862 9.80112 16.0165 8.46603 16.0165H3.85156"
                        className="stroke-atracita dark:stroke-marfil group-hover/copy:stroke-azul-m-500 dark:group-hover/copy:stroke-azul-m-200 group-active/copy:stroke-[#97D700]"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            )}
        </button>
    );
};

export default CopyButton;
