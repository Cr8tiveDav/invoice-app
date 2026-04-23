import { Invoice } from '@/lib/types';
import React from 'react';
import InvoiceCard from './InvoiceCard';

interface InvoiceListProps {
  filteredInvoices: Invoice[];
}

const InvoiceList = ({ filteredInvoices }: InvoiceListProps) => {
  return (
    <section className='w-full mt-16'>
      {filteredInvoices.map((filteredInvoice, i) => (
        <InvoiceCard key={i} invoice={filteredInvoice} />
      ))}
    </section>
  );
};

export default InvoiceList;
