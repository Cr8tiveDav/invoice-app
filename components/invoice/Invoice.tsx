'use client';

import React from 'react';
import Container from '@/components/global/Container';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useInvoices } from '@/app/providers/InvoiceProvider';
import StatusBadge from '../home/StatusBadge';
import InvoiceItemsTable from './InvoiceItemsTable';
import DeleteInvoiceModal from '../home/DeleteInvoiceModal';
import EditInvoice from './EditInvoice';

const Invoice = ({ id }: { id: string }) => {
  const router = useRouter();
  const { getInvoice, updateStatus } = useInvoices();

  const invoice = getInvoice(id);
  if (!invoice) {
    return <p>Invoice not found</p>;
  }

  return (
    <>
      <Container className='w-[90%] lg:w-182.5 min-h-screen mt-16 mb-8 p-0'>
        <Button
          variant='ghost'
          onClick={() => router.back()}
          className='flex items-center gap-4 mb-8'
        >
          <ChevronLeft strokeWidth={4} className='text-primary' />
          <span className='text-heading-s font-bold'>Go back</span>
        </Button>

        {/* Status & action */}
        <div className='group bg-card flex justify-between gap-4 mb-4 p-6 md:p-8 items-center rounded-lg shadow-[#48549F1A] border border-transparent transition-all'>
          {/* Status */}
          <div className='w-full md:w-fit flex items-center justify-between md:justify-self-start gap-4'>
            <span className='text-primary-foreground font-medium'>Status</span>
            <StatusBadge status={invoice.status} />
          </div>

          {/* Action */}
          {/* Hidden on mobile */}
          <div className='hidden md:flex gap-2'>
            {/* EditInvoice */}
            <EditInvoice invoice={invoice} />
            {/* Delete Invoice */}
            <DeleteInvoiceModal invoiceID={invoice.id} />
            {invoice.status !== 'paid' && (
              <Button
                size='lg'
                onClick={() => updateStatus(invoice.id, 'paid')}
                className='font-bold text-white h-12 p-6 rounded-full cursor-pointer'
              >
                Mark as Paid
              </Button>
            )}
          </div>
        </div>

        {/* Invoice Details */}
        <section className='group bg-card flex flex-col gap-4 mb-4 p-6 md:p-10 rounded-lg shadow-[#48549F1A] border border-transparent transition-all'>
          <>
            <div className='flex flex-col md:flex-row md:justify-between items-start gap-8 md:gap-4 mb-5'>
              <div className='flex flex-col gap-2 md:gap-1'>
                <span className='font-bold text-heading-s'>
                  <span className='text-[#7E88C3]'>#</span>
                  {invoice.id}
                </span>
                <p className='text-primary-foreground font-medium'>
                  {invoice.description}
                </p>
              </div>

              <div className='text-left md:text-right text-primary-foreground font-medium flex flex-col gap-1 md:gap-[2px]'>
                <p>{invoice.senderAddress.street}</p>
                <p>{invoice.senderAddress.city}</p>
                <p>{invoice.senderAddress.postCode}</p>
                <p>{invoice.senderAddress.country}</p>
              </div>
            </div>

            <div className='flex flex-col md:flex-row gap-8 md:gap-[100px]'>
              {/* Dates and Bill To  */}
              <div className='grid grid-cols-2 md:flex md:gap-[100px] gap-8'>
                <div className='flex flex-col gap-8'>
                  <div className='flex flex-col gap-3'>
                    <span className='text-primary-foreground font-medium'>
                      Invoice Date
                    </span>
                    <p className='text-heading-s font-bold'>
                      {invoice.invoiceDate}
                    </p>
                  </div>
                  <div className='flex flex-col gap-3'>
                    <span className='text-primary-foreground font-medium'>
                      Payment Due
                    </span>
                    <p className='text-heading-s font-bold'>
                      {invoice.paymentDue}
                    </p>
                  </div>
                </div>

                <div className='flex flex-col'>
                  <div className='flex flex-col gap-3 mb-2'>
                    <span className='text-primary-foreground font-medium'>
                      Bill To
                    </span>
                    <p className='text-heading-s font-bold'>
                      {invoice.clientName}
                    </p>
                  </div>
                  <div className='flex flex-col text-primary-foreground font-medium gap-1 md:gap-[2px]'>
                    <p>{invoice.clientAddress.street}</p>
                    <p>{invoice.clientAddress.city}</p>
                    <p>{invoice.clientAddress.postCode}</p>
                    <p>{invoice.clientAddress.country}</p>
                  </div>
                </div>
              </div>

              <div className='flex flex-col gap-3 mt-2 md:mt-0'>
                <span className='text-primary-foreground font-medium'>
                  Sent to
                </span>
                <p className='text-heading-s font-bold'>
                  {invoice.clientEmail}
                </p>
              </div>
            </div>
          </>

          {/* Invoice Items */}
          <InvoiceItemsTable items={invoice.items} totalDue={invoice.total} />
        </section>
      </Container>

      {/* Actions btn on Mobile */}
      <div className='bg-card w-full p-4 flex md:hidden justify-between gap-2'>
        {/* EditInvoice */}
        <EditInvoice invoice={invoice} />
        {/* Delete Invoice */}
        <DeleteInvoiceModal invoiceID={invoice.id} />
        {invoice.status !== 'paid' && (
          <Button
            size='lg'
            onClick={() => updateStatus(invoice.id, 'paid')}
            className='font-bold text-white h-12 p-6 rounded-full cursor-pointer'
          >
            Mark as Paid
          </Button>
        )}
      </div>
    </>
  );
};

export default Invoice;
