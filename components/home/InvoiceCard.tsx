import { Invoice } from '@/lib/types';
import { ChevronRight } from 'lucide-react';
import StatusBadge from './StatusBadge';
import Link from 'next/link';
// import { formatDueDate } from '@/lib/utils';

const InvoiceCard = ({ invoice }: { invoice: Invoice }) => {
  return (
    <Link href={`/invoices/${invoice.id}`}>
      <div className='group bg-card rounded-lg shadow-[#48549F1A] border border-transparent hover:border-primary transition-all cursor-pointer mb-4 p-6 md:p-8 grid grid-cols-2 md:grid-cols-5 items-center'>
        {/*  ID */}
        <span className='font-bold text-heading-s md:order-1'>
          <span className='text-[#7E88C3]'>#</span>
          {invoice.id}
        </span>

        {/* Client Name */}
        <span className='text-[#858BB2] dark:text-white text-body-s justify-self-end md:justify-self-center md:order-3'>
          {invoice.clientName}
        </span>

        {/* Date */}
        <span className='text-[#7E88C3] text-body-s mt-6 md:mt-0 md:order-2'>
          {invoice.paymentDue}
        </span>

        {/* Total */}
        <span className='text-[18px] font-bold mt-2 md:mt-0 order-4'>
          £{' '}
          {invoice.total.toLocaleString(undefined, {
            minimumFractionDigits: 2,
          })}
        </span>

        {/* Status & Arrow */}
        <div className='row-span-2 flex items-center gap-4 align-center justify-self-end self-center md:row-span-1 md:mt-0 md:order-5'>
          <StatusBadge status={invoice.status} />
          <ChevronRight
            strokeWidth={4}
            className='text-primary h-4 w-4 hidden md:block'
          />
        </div>
      </div>
    </Link>
  );
};

export default InvoiceCard;
