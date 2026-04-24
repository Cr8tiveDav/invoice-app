'use client';

import React, { useState } from 'react';
import InvoiceAction from './InvoiceAction';
import Container from '../global/Container';
import EmptyInvoice from './EmptyInvoice';
import { useInvoices } from '@/app/providers/InvoiceProvider';
import InvoiceList from './InvoiceList';

const InvoiceDashboard = () => {
  const { invoices } = useInvoices();
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const handleFilterChange = (status: string) => {
    setActiveFilters((prev) =>
      prev.includes(status)
        ? prev.filter((s) => s !== status)
        : [...prev, status]
    );
  };

  const filteredInvoices = invoices.filter(
    (invoice) =>
      activeFilters.length === 0 || activeFilters.includes(invoice.status)
  );

  return (
    <Container className='w-[90%] lg:w-182.5 min-h-screen p-0 flex flex-col justify-center'>
      <InvoiceAction
        activeFilters={activeFilters}
        filteredInvoices={filteredInvoices}
        onFilterChange={handleFilterChange}
      />

      <section className='flex-1 flex justify-center'>
        {filteredInvoices.length > 0 ? (
          <InvoiceList filteredInvoices={filteredInvoices} />
        ) : (
          <EmptyInvoice />
        )}
      </section>
    </Container>
  );
};

export default InvoiceDashboard;
