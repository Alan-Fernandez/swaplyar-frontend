type InfoRowProps = {
  label: string;
  value?: string | null;
  editable?: boolean;
  onEdit?: () => void;
  className?: string;
  classNameValue?: string;
};

export const InfoRow = ({ label, value = '-', editable, onEdit, className = '', classNameValue }: InfoRowProps) => (
  <div
    className={`flex flex-row items-start justify-between text-custom-grayD-800 dark:text-custom-whiteD sm:items-center ${className}`}
  >
    <p className={`text-[16px] font-normal ${classNameValue}`}>{label}</p>
    <div className="flex items-center justify-end text-right">
      <span className={`${value == '-' ? 'font-semibold' : 'font-normal'} `}>{value}</span>
      {editable && (
        <button
          className="ml-6 h-6 w-10 text-[16px] font-light transition-all hover:font-semibold hover:text-[#2A68FE] hover:underline dark:text-[#C8C8C8] dark:hover:text-[#E1E1E1]"
          onClick={onEdit}
        >
          Editar
        </button>
      )}
    </div>
  </div>
);
