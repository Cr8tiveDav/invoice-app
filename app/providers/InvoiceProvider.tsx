'use client';

import { defaultInvoices } from '@/lib/data';
import { Invoice } from '@/lib/types';
import { createContext, useContext, useEffect, useState } from 'react';

interface InvoiceType {
  invoices: Invoice[];
  addInvoice: (invoice: Invoice) => void;
  updateStatus: (id: string, status: 'paid') => void;
  updateInvoice: (id: string, newInvoice: Invoice) => void;
  getInvoice: (id: string) => Invoice | undefined;
  deleteInvoice: (id: string) => void;
}

const invoiceContext = createContext<InvoiceType>({} as any);

export const InvoiceProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  // Load from localStorage and store in a state variable
  const [invoices, setInvoices] = useState<Invoice[]>(() => {
    if (typeof window !== 'undefined') {
      const savedInvoices = localStorage.getItem('invoices');
      return savedInvoices ? JSON.parse(savedInvoices) : defaultInvoices;
    }
    return defaultInvoices;
  });

  // Save new invoice to localStorage
  useEffect(() => {
    localStorage.setItem('invoices', JSON.stringify(invoices));
  }, [invoices]);

  // Add invoice
  const addInvoice = (invoice: Invoice) => {
    setInvoices((prev) => [invoice, ...prev]);
  };

  // Update invoice status
  const updateStatus = (id: string, status: 'paid') => {
    setInvoices((prev) =>
      prev.map((invoice) =>
        invoice.id === id ? { ...invoice, status } : invoice
      )
    );
  };

  // Update invoice in draft
  const updateInvoice = (id: string, newInvoice: Invoice) => {
    setInvoices((prev) =>
      prev.map((invoice) => (invoice.id === id ? { ...newInvoice } : invoice))
    );
  };

  // Get invoice
  const getInvoice = (id: string): Invoice | undefined => {
    return invoices.find((invoice) => invoice.id === id);
  };

  // Delete invoice
  const deleteInvoice = (id: string) => {
    setInvoices(...[invoices.filter((invoice) => invoice.id != id)]);
  };

  return (
    <invoiceContext.Provider
      value={{
        invoices,
        addInvoice,
        updateStatus,
        updateInvoice,
        getInvoice,
        deleteInvoice,
      }}
    >
      {children}
    </invoiceContext.Provider>
  );
};

export const useInvoices = () => {
  const context = useContext(invoiceContext);
  if (!context) {
    throw new Error('useInvoice must be used withing Invoice Provider');
  }
  return context;
};
