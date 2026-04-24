import React, { Dispatch, SetStateAction, useState } from 'react';
import { Button } from '../ui/button';
import { Plus } from 'lucide-react';
import InvoiceFilter from './InvoiceFilter';
import InvoiceForm from '../form/InvoiceForm';
import { createInvoiceAction } from '@/lib/actions';
import { useInvoices } from '@/app/providers/InvoiceProvider';
import { mapFormDataToInvoice } from '@/lib/utils';
import { ActionState, BindPayload, Invoice } from '@/lib/types';

interface InvoiceActionProps {
  activeFilters: string[];
  filteredInvoices: Invoice[];
  onFilterChange: (status: string) => void;
}

const InvoiceAction = ({
  activeFilters,
  filteredInvoices,
  onFilterChange,
}: InvoiceActionProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const { addInvoice } = useInvoices();

  const handleCreateInvoice = async (state: ActionState) => {
    if (state.success && state.data) {
      console.log('Invoice Created');
      addInvoice(state.data);
    }
  };

  const handleSaveAsDraft = async (
    formData: FormData,
    payload: BindPayload
  ) => {
    const rawData = Object.fromEntries(formData.entries());
    try {
      const mappedData = mapFormDataToInvoice(rawData, 'draft', payload);
      addInvoice(mappedData);
    } catch (error) {
      console.error(error);
    }
  };

  const renderButton = () => {
    return (
      <Button className='h-12 md:w-37.5 rounded-full bg-primary hover:bg-primary-hover px-2 py-2 cursor-pointer'>
        <div className='flex items-center gap-2'>
          <span className='flex h-8 w-8 items-center justify-center rounded-full bg-white font-extrabold'>
            <Plus strokeWidth={4} className='text-primary h-4 w-4' />
          </span>
          <span className='text-white font-bold text-heading-s mr-2'>
            New <span className='hidden md:inline-block'>Invoice</span>
          </span>
        </div>
      </Button>
    );
  };

  const totalInvoices = filteredInvoices.length;

  return (
    <section className='flex justify-between mb-8 md:mb-19.25'>
      <div>
        <h2 className='font-spartan text-heading-l tracking-heading-l font-bold'>
          Invoices
        </h2>
        {/* Mobile */}
        <p className='text-primary-foreground text-heading-s md:hidden -mt-2'>
          {`${totalInvoices} ${totalInvoices > 1 ? 'invoices' : 'invoice'}`}
        </p>
        {/* Tablet & Desktop */}
        <p className='text-primary-foreground text-heading-s hidden md:block'>
          {`There are ${totalInvoices} total ${totalInvoices > 1 ? 'invoices' : 'invoice'}`}
        </p>
      </div>
      <div className='flex items-center gap-4 md:gap-10'>
        <InvoiceFilter
          activeFilters={activeFilters}
          onFilterChange={onFilterChange}
        />

        <InvoiceForm
          title='New Invoice'
          open={isOpen}
          openOnChange={setIsOpen}
          trigger={renderButton()}
          action={createInvoiceAction}
          onSuccess={handleCreateInvoice}
          onDraft={handleSaveAsDraft}
          showDraftButton={true}
          cancelButtonText='Discard'
        >
          <Button
            size='lg'
            className='bg-primary text-white hover:bg-primary-hover font-bold h-12 p-4 md:p-6 rounded-full cursor-pointer'
          >
            Save & Send
          </Button>
        </InvoiceForm>
      </div>
    </section>
  );
};

export default InvoiceAction;
