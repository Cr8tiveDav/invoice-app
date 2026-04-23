import { CalendarIcon } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Calendar } from '../ui/calendar';
import { Button } from '../ui/button';
import { formatDate } from '@/lib/utils';

interface InvoiceDateProps {
  value: Date;
  onChange: (date: Date) => void;
}

const InvoiceDate = ({ value, onChange }: InvoiceDateProps) => {
  const formattedDate = formatDate(value);
  return (
    <div className='w-full flex flex-col gap-3'>
      <label className='text-[#7E88C3] text-body-s'>Invoice Date</label>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant={'outline'}
            className='h-12 px-5 justify-between text-left font-bold border-[#DFE3FA] dark:border-[#252945] rounded-[4px]'
          >
            {value ? (
              formattedDate
            ) : (
              <span className='text-primary-foreground'>21 Aug 2021</span>
            )}
            <CalendarIcon className='h-4 w-4 text-primary' />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className='w-(--radix-popover-trigger-width)! p-0 shadow-card'
          align='start'
        >
          <Calendar
            mode='single'
            selected={value}
            onSelect={(date) => {
              if (date) onChange(date);
            }}
            autoFocus
            className='w-full bg-white'
            // classNames={{
            //   caption_label: 'text-[15px] font-bold',
            //   day: 'h-10 w-10 p-0 font-bold aria-selected:opacity-100',
            //   head_cell: 'text-[#7E88C3] w-10 font-medium text-[12px]',
            // }}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default InvoiceDate;
