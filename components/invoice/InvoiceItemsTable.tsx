import { InvoiceItem } from '@/lib/types';
import React from 'react';

const InvoiceItemsTable = ({
  items,
  totalDue,
}: {
  items: InvoiceItem[];
  totalDue: number;
}) => {
  return (
    <div className='w-full rounded-[8px] overflow-hidden mt-10 md:mt-12'>
      {/* Items List Container */}
      <div className='p-6 md:p-8 md:pt-8 md:pb-10 bg-[#F9FAFE] dark:bg-[#252945]'>
        {/* Desktop Header */}
        <div className='hidden md:grid grid-cols-[4fr_1fr_2fr_2fr] text-primary-foreground text-heading-s font-medium tracking-[-0.25px] mb-8'>
          <div className='text-left'>Item Name</div>
          <div className='text-center'>QTY.</div>
          <div className='text-right'>Price</div>
          <div className='text-right'>Total</div>
        </div>

        {/* Items List */}
        <div className='flex flex-col gap-6 md:gap-8'>
          {items.map((item, index) => (
            <div
              key={index}
              className='flex items-center justify-between md:grid md:grid-cols-[4fr_1fr_2fr_2fr] md:items-center'
            >
              {/* Mobile Left / Desktop Column 1 */}
              <div className='flex flex-col gap-2 md:block'>
                <div className='text-heading-s font-bold tracking-[-0.25px]'>
                  {item.name}
                </div>
                {/* Mobile Qty & Price */}
                <div className='text-primary-foreground md:hidden font-bold tracking-[-0.25px]'>
                  {item.quantity} x £ {item.price.toFixed(2)}
                </div>
              </div>

              {/* Desktop Only: QTY */}
              <div className='hidden md:block text-primary-foreground font-bold tracking-[-0.25px] text-center'>
                {item.quantity}
              </div>

              {/* Desktop Only: Price */}
              <div className='hidden md:block text-primary-foreground font-bold tracking-[-0.25px] text-right'>
                £ {item.price.toFixed(2)}
              </div>

              {/* Desktop Column 4 / Mobile Right */}
              <div className='font-bold tracking-[-0.25px] text-right'>
                £ {item.total.toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Container */}
      <div className='bg-[#373B53] dark:bg-[#0C0E16] px-6 md:px-8 py-6 flex items-center justify-between'>
        {/* Mobile Label */}
        <span className='text-white font-medium tracking-[-0.25px] md:hidden'>
          Grand Total
        </span>
        {/* Desktop Label */}
        <span className='hidden md:inline text-white font-medium tracking-[-0.25px]'>
          Amount Due
        </span>

        {/* Total Amount */}
        <span className='text-white text-heading-m font-bold tracking-[-0.5px]'>
          £ {totalDue.toFixed(2)}
        </span>
      </div>
    </div>
  );
};

export default InvoiceItemsTable;
