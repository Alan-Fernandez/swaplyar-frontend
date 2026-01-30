const labelClass = 'text-sm md:text-base text-custom-grayD-800 dark:text-white';
const valueClass = 'text-right text-sm md:text-base text-custom-grayD-800 dark:text-white';

const LabelValueRow = ({
  label,
  value,
  valueClassName = valueClass,
}: {
  label: string;
  value?: string;
  valueClassName?: string;
}) => (
  <>
    <div className={labelClass}>{label}</div>
    <div className={`${valueClassName}`}>
      <div className="inline-block max-w-full overflow-x-auto whitespace-nowrap lg:overflow-y-hidden">
        {value ?? 'No disponible'}
      </div>
    </div>
  </>
);

export default LabelValueRow;
