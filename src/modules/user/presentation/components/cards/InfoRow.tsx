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
    <dt className={`text-[16px] font-normal ${classNameValue}`}>{label}</dt>
    <dd className="flex items-center justify-end text-right">
      <span className={`${value == '-' ? 'font-semibold' : 'font-normal'} `}>{value}</span>
      {editable && (
        <button
          className="ml-6 h-6 text-[16px] font-regular text-azul-m-500 transition-all hover:text-azul-m-600 hover:underline dark:text-azul-m-500 dark:hover:text-azul-m-400"
          onClick={onEdit}
        >
          Editar
        </button>
      )}
    </dd>
  </div>
);
