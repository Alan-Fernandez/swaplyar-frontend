import { useDarkTheme } from '@/src/modules/shared/infrastructure/providers/theme-Provider/themeProvider';
import React, { useEffect, useState } from 'react';
import clsx from 'clsx';
import Select from 'react-select';
import {
  CountryOption,
  FieldError,
  SelectCodeCountryProps,
} from '@/src/modules/transactions/domain/types/request/request';
import {
  defaultCountryOptions,
  defaultCountryValues,
} from '@/src/modules/shared/infrastructure/constants/defaultCountryOptions';

const NEXT_PUBLIC_REST_COUNTRIES_API_URL = process.env.NEXT_PUBLIC_REST_COUNTRIES_API_URL;

const ARGENTINA_DEFAULT_OPTION: CountryOption = {
  value: 'AR',
  label: '+54 (AR)',
  callingCode: '+54',
  country: 'Argentina',
};

const SelectCodeCountry: React.FC<SelectCodeCountryProps> = ({
  selectedCodeCountry,
  setSelectedCodeCountry,
  errors,
  blockAll,
}) => {
  const fieldName = 'calling_code';
  const errorMessage = (errors as { [key: string]: FieldError })[fieldName]?.message;
  const { isDark } = useDarkTheme();
  const [countryOptions, setCountryOptions] = useState<CountryOption[]>([]);
  const [countryValues, setCountryValues] = useState<CountryOption[]>([]);

  useEffect(() => {
    if (!selectedCodeCountry) {
      setSelectedCodeCountry(ARGENTINA_DEFAULT_OPTION);
    }
  }, [selectedCodeCountry, setSelectedCodeCountry]);

  useEffect(() => {
    console.log('NEXT_PUBLIC_REST_COUNTRIES_API_URL:  ', NEXT_PUBLIC_REST_COUNTRIES_API_URL);
    const fetchCountries = async () => {
      if (!NEXT_PUBLIC_REST_COUNTRIES_API_URL) {
        console.error('Missing REST Countries API URL. Using default options.');
        setCountryOptions(defaultCountryOptions);
        setCountryValues(defaultCountryValues);
        return;
      }
      try {
        const response = await fetch(NEXT_PUBLIC_REST_COUNTRIES_API_URL);
        const countries = await response.json();
        const options: CountryOption[] = countries.map((country: any) => {
          const callingCode = country.idd?.root ? `${country.idd.root}${country.idd.suffixes?.[0] || ''}` : '';
          return {
            value: country.cca2,
            label: `${callingCode ? callingCode : 'Sin código'} (${country.cca2})`,
            callingCode: callingCode,
            country: country.name.common,
          };
        });
        setCountryOptions(options);
        setCountryValues(options);
      } catch (error) {
        console.error('Error fetching countries:', error, 'Using default options.');
        setCountryOptions(defaultCountryOptions);
        setCountryValues(defaultCountryValues);
      }
    };

    fetchCountries();
  }, []);

  return (
    <>
      <label
        htmlFor={fieldName}
        className={clsx(errorMessage ? 'text-red-500' : 'text-gray-900 dark:text-gray-300', 'hidden')}
      >
        Selecciona un código de país
      </label>
      <Select
        id={fieldName}
        options={countryOptions}
        value={countryValues.find((option) => option.value === selectedCodeCountry?.value) || ARGENTINA_DEFAULT_OPTION}
        onChange={(option) => setSelectedCodeCountry(option as CountryOption)}
        isSearchable
        isDisabled={blockAll}
        classNamePrefix="custom-select"
        className={clsx('w-[150px] rounded font-textFont text-buttonsLigth dark:text-darkText')}
        placeholder="AR"
        theme={(theme) => ({
          ...theme,
          borderRadius: 0,
          colors: {
            ...theme.colors,
            primary25: 'rgba(59, 130, 246, 0.1)',
            primary: 'rgb(59, 130, 246)',
            neutral0: 'rgb(255, 255, 255)',
            neutral20: 'rgb(209, 213, 219)',
            neutral30: 'rgba(209, 213, 219, 0.5)',
            neutral50: 'rgba(255, 255, 255, 0.5)',
          },
        })}
        styles={{
          control: (provided) => ({
            ...provided,
            border: 'none',
            boxShadow: 'none',
            backgroundColor: 'transparent',
          }),
          menu: (provided) => ({
            ...provided,
            backgroundColor: 'rgb(209, 213, 219)',
          }),
          option: (provided, state) => ({
            ...provided,
            backgroundColor: state.isSelected
              ? 'rgb(59, 130, 246)'
              : state.isFocused
                ? 'rgba(59, 130, 246, 0.1)'
                : 'rgb(209, 213, 219)',
            color: state.isSelected ? 'white' : 'rgb(59, 130, 246)',
            padding: '5px 10px',
            cursor: 'pointer',
            userSelect: 'text',
            '&:hover': {
              backgroundColor: 'rgba(59, 130, 246, 0.1)',
            },
          }),
          singleValue: (provided) => ({
            ...provided,
            color: 'text-gray-900 dark:text-white',
            userSelect: 'text',
          }),
          input: (provided) => ({
            ...provided,
            color: 'inherit',
            background: 'none',
            boxShadow: 'none',
            '& input': {
              font: 'inherit',
              color: 'inherit',
              userSelect: 'text',
              border: 'none',
              boxShadow: 'none',
            },
          }),
          clearIndicator: () => ({
            display: 'none', // Ocultar la X
          }),
          dropdownIndicator: (provided) => ({
            ...provided,
            padding: '0 8px', // Asegura espacio para la flecha desplegable
            color: isDark ? '#ebe7e0' : '#012A8E',
            cursor: 'pointer',
          }),
          indicatorSeparator: () => ({
            display: 'none', // Elimina el separador vertical "|"
          }),
          placeholder: (provided) => ({
            ...provided,
            color: 'gray',
            opacity: 0.7,
          }),
        }}
      />
      {errorMessage && <p className="mt-1 text-sm text-red-500">{errorMessage}</p>}
    </>
  );
};

export default SelectCodeCountry;
