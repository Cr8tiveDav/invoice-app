import React, { useState } from 'react';
import InvoiceForm from '../form/InvoiceForm';
import { Button } from '../ui/button';
import { updateInvoiceAction } from '@/lib/actions';
import { useInvoices } from '@/app/providers/InvoiceProvider';
import { ActionState, Invoice } from '@/lib/types';

interface EditInvoiceProps {
  invoice: Invoice;
}

const EditInvoice = ({ invoice }: EditInvoiceProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const { updateInvoice } = useInvoices();

  const handleUpdateInvoice = async (state: ActionState) => {
    if (state.success && state.data) {
      console.log('Invoice Updated');
      if (updateInvoice) {
        updateInvoice(invoice.id, state.data);
      }
    }
  };

  return (
    <InvoiceForm
      title={`Edit #${invoice?.id || 'Invoice'}`}
      open={isOpen}
      openOnChange={setIsOpen}
      initialData={invoice}
      action={updateInvoiceAction}
      onSuccess={handleUpdateInvoice}
      showDraftButton={false}
      cancelButtonText='Cancel'
      trigger={
        <Button
          size='lg'
          className='font-bold bg-[#F9FAFE] dark:bg-[#252945] hover:bg-[#DFE3FA] dark:hover:bg-white dark:hover:text-[#7E88C3] h-12 p-6 rounded-full cursor-pointer'
        >
          Edit
        </Button>
      }
    >
      <Button
        size='lg'
        className='bg-primary text-white hover:bg-primary-hover font-bold h-12 p-6 rounded-full cursor-pointer'
      >
        Save Changes
      </Button>
    </InvoiceForm>
  );
};

export default EditInvoice;
