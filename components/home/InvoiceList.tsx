import { Invoice } from '@/lib/types';
import React from 'react';
import InvoiceCard from './InvoiceCard';

interface InvoiceListProps {
  filteredInvoices: Invoice[];
}

const InvoiceList = ({ filteredInvoices }: InvoiceListProps) => {
  return (
    <section className='w-full'>
      {filteredInvoices.map((filteredInvoice, i) => (
        <InvoiceCard key={i} invoice={filteredInvoice} />
      ))}
    </section>
  );
};

export default InvoiceList;
