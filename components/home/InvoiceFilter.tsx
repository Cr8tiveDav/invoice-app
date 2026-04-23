import React from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { ChevronDown } from 'lucide-react';
import { Checkbox } from '../ui/checkbox';

interface InvoiceFilterProps {
  activeFilters: string[];
  onFilterChange: (status: string) => void;
}

const InvoiceFilter = ({
  activeFilters,
  onFilterChange,
}: InvoiceFilterProps) => {
  return (
    <Popover>
      <PopoverTrigger className='flex items-center gap-3 font-bold'>
        <span>
          Filter <span className='hidden md:inline'>by status</span>
        </span>
        <ChevronDown className='text-primary' />
      </PopoverTrigger>
      <PopoverContent className='w-48 p-6 bg-white dark:bg-[#252945] shadow-lg shadow-popover-shadow'>
        {['draft', 'pending', 'paid'].map((status) => (
          <div key={status} className='flex items-center gap-3 mb-3 last:mb-0'>
            <Checkbox
              id={status}
              checked={activeFilters.includes(status)}
              onCheckedChange={() => onFilterChange(status)}
              className='hover:border-primary data-unchecked:bg-[#DFE3FA] data-unchecked:dark:bg-[#1E2139] rounded-xs'
            />
            <label htmlFor={status} className='capitalize font-bold'>
              {status}
            </label>
          </div>
        ))}
      </PopoverContent>
    </Popover>
  );
};

export default InvoiceFilter;
