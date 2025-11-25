
import React from 'react';
import { Currency } from '../../types';

interface PriceInputProps {
  label: string;
  amountName: string;
  amountValue: number;
  currencyName: string;
  currencyValue: Currency;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}

export const PriceInput: React.FC<PriceInputProps> = ({
  label,
  amountName,
  amountValue,
  currencyName,
  currencyValue,
  onChange,
}) => {
  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <div className="flex rounded-md shadow-sm">
        <div className="relative">
          <select
            name={currencyName}
            value={currencyValue}
            onChange={onChange}
            className="h-full rounded-l-md border border-r-0 border-gray-300 bg-gray-50 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            {Object.values(Currency).map((curr) => (
              <option key={curr} value={curr}>
                {curr}
              </option>
            ))}
          </select>
        </div>
        <input
          type="number"
          name={amountName}
          value={amountValue}
          onChange={onChange}
          placeholder="0.00"
          className="block w-full rounded-r-md border border-gray-300 px-3 py-2 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />
      </div>
    </div>
  );
};

export default PriceInput;
