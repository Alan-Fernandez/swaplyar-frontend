'use client';

type ButtonCustomProps = {
  title: string;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;

  verifiedStatus?: string; 
  setShowVerify?: (value: boolean) => void;
};

export const ButtonCustom: React.FC<ButtonCustomProps> = ({
  title,
  className = '',
  onClick,
  disabled = false,
  verifiedStatus,
  setShowVerify,
}) => {
  const isLegacyPending = verifiedStatus === 'PENDIENTE';
  const isDisabled = disabled || isLegacyPending;

  const handleClick = () => {
    if (isDisabled) return;
    if (onClick) {
      onClick();
    } else if (setShowVerify) {
      setShowVerify(true);
    }
  };

  return (
    <button
      type="button"
      disabled={isDisabled}
      onClick={handleClick}
      className={`
        flex items-center justify-center transition-all duration-200
        ${isDisabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}
        ${className} 
      `}
    >
      {title}
    </button>
  );
};