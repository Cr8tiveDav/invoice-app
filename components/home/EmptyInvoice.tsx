'use client';

import Image from 'next/image';
import React from 'react';

const EmptyInvoice = () => {
  return (
    <article className='w-[241.34px] flex flex-col justify-center gap-10'>
      <Image
        src='/empty-invoice.png'
        alt='Empty invoice image'
        width={241.34}
        height={200}
        priority
      />
      <div className='text-center'>
        <h3 className='font-spartan text-heading-m tracking-heading-l font-bold'>
          There is nothing here
        </h3>
        <p className='text-heading-s'>
          Create an invoice by clicking the{' '}
          <b className='text-primary-foreground'>New Invoice</b> button and get
          started
        </p>
      </div>
    </article>
  );
};

export default EmptyInvoice;
