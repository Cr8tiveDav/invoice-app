import React from 'react';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog';
import { Button } from '../ui/button';
import { useInvoices } from '@/app/providers/InvoiceProvider';
import { useRouter } from 'next/navigation';

const DeleteInvoiceModal = ({ invoiceID }: { invoiceID: string }) => {
  const { deleteInvoice } = useInvoices();
  const router = useRouter();

  const handleDelete = (id: string) => {
    router.replace('/invoices');
    deleteInvoice(id);
  };

  return (
    <Dialog>
      <DialogTrigger>
        <Button
          size='lg'
          className='font-bold text-white bg-destructive hover:bg-[#FF9797] h-12 p-6 rounded-full cursor-pointer'
        >
          Delete
        </Button>
      </DialogTrigger>
      <DialogContent className='max-w-81.75 md:max-w-120 h-62.25 p-12 bg-white dark:bg-[#1E2139] shadow-[#48549F1A]!'>
        <DialogTitle className='text-heading-m font-bold'>
          Confirm Deletion
        </DialogTitle>
        <DialogDescription className='text-primary-foreground! text-body font-medium'>
          {`Are you sure you want to delete invoice #${invoiceID}? This action cannot be
          undone.`}
        </DialogDescription>

        <div className='flex justify-end gap-4'>
          <DialogClose asChild>
            <Button
              size='lg'
              className='font-bold bg-[#F9FAFE] dark:bg-[#252945] hover:bg-[#DFE3FA] dark:hover:bg-transparent dark:hover:text-[#DFE3FA] h-12 p-6 rounded-full cursor-pointer'
            >
              Cancel
            </Button>
          </DialogClose>
          <Button
            size='lg'
            onClick={() => handleDelete(invoiceID)}
            className='font-bold text-white bg-destructive hover:bg-[#FF9797] h-12 p-6 rounded-full cursor-pointer'
          >
            Delete
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteInvoiceModal;
