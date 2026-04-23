import React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';

interface PaymentTermsProps {
  value: string;
  onChange: (value: string) => void;
}

const PaymentTerms = ({ value, onChange }: PaymentTermsProps) => {
  return (
    <div className='w-full flex flex-col gap-3'>
      <label className='text-[#7E88C3] text-body-s'>Payment Terms</label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className='w-full h-12! px-5 font-bold border-[#DFE3FA] dark:border-[#252945] focus:ring-0 focus:border-primary rounded-[4px]'>
          <SelectValue placeholder='Net 30 Days' />
        </SelectTrigger>
        <SelectContent
          position='popper'
          className='bg-white dark:bg-[#252945] w-(--radix-select-trigger-width)! p-0 border-none shadow-card'
        >
          <SelectItem
            value='1'
            className='font-bold px-6 py-4 rounded-none border-b border-[#DFE3FA] last:border-0 cursor-pointer'
          >
            Net 1 Day
          </SelectItem>
          <SelectItem
            value='7'
            className='font-bold px-6 py-4 rounded-none border-b border-[#DFE3FA] last:border-0 cursor-pointer'
          >
            Net 7 Days
          </SelectItem>
          <SelectItem
            value='14'
            className='font-bold px-6 py-4 rounded-none border-b border-[#DFE3FA] last:border-0 cursor-pointer text-primary'
          >
            Net 14 Days
          </SelectItem>
          <SelectItem
            value='30'
            className='font-bold px-6 py-4 rounded-none last:border-0 cursor-pointer'
          >
            Net 30 Days
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};

export default PaymentTerms;
