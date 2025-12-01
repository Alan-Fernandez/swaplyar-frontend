import clsx from 'clsx';

interface InputTransactionCalculatorProps {
  id: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
}

export const InputTransactionCalculator: React.FC<InputTransactionCalculatorProps> = ({
  id,
  value,
  onChange,
  placeholder,
}) => {
  return (
    <div
      className={clsx(
        'relative flex min-h-[70px] w-full items-center dark:border-custom-whiteD sm:min-h-[80px] md:min-h-[100px] lg:h-full',
      )}
    >
      <input
        type="text"
        className="inputChangeAutofill h-full w-full border-0 bg-transparent py-1 text-end text-[28px] text-custom-grayD focus:border-inherit focus:placeholder-transparent focus:shadow-none focus:outline-none focus:ring-0 dark:text-custom-whiteD dark:placeholder-custom-whiteD sm:text-end sm:text-[2.8rem] md:py-2"
        id={id}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />

      <fieldset aria-hidden="true" className="pointer-events-none absolute inset-0"></fieldset>
    </div>
  );
};
