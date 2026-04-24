import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import FormFields from './FormFields';
import FormContainer from './FormContainer';
import { ActionState, BindPayload, InvoiceItem } from '@/lib/types';
import { ChevronLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface InvoiceFormProps {
  title: string;
  open: boolean;
  openOnChange: (open: boolean) => void;
  children: React.ReactNode;
  trigger?: React.ReactNode;
  initialData?: any; // Accepting full invoice data for initial values
  action: (
    payload: BindPayload,
    prev: ActionState,
    formData: FormData
  ) => Promise<ActionState>;
  onSuccess: (state: ActionState) => void;
  showDraftButton?: boolean;
  onDraft?: (formData: FormData, payload: BindPayload) => void;
  cancelButtonText?: string;
}

const InvoiceForm = ({
  title,
  open,
  openOnChange,
  children,
  trigger,
  initialData,
  action,
  onSuccess,
  showDraftButton = true,
  onDraft,
  cancelButtonText = 'Discard',
}: InvoiceFormProps) => {
  const router = useRouter();
  const [invoiceDate, setInvoiceDate] = useState<Date>(
    initialData?.invoiceDate ? new Date(initialData.invoiceDate) : new Date()
  );
  const [paymentTerms, setPaymentTerms] = useState<string>(
    initialData?.paymentTerms || '30'
  );
  const [items, setItems] = useState<InvoiceItem[]>(
    initialData?.items?.length > 0
      ? initialData.items
      : [{ name: '', quantity: 1, price: 0, total: 0 }]
  );

  // Reset state when open changes to populate the form correctly
  const [prevOpen, setPrevOpen] = useState(open);

  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setInvoiceDate(
        initialData?.invoiceDate
          ? new Date(initialData.invoiceDate)
          : new Date()
      );
      setPaymentTerms(initialData?.paymentTerms || '30');
      setItems(
        initialData?.items?.length > 0
          ? initialData.items
          : [{ name: '', quantity: 1, price: 0, total: 0 }]
      );
    }
  }

  const handleSuccess = async (state: ActionState) => {
    if (state.success && state.data) {
      onSuccess(state);
      openOnChange(false);
    }
  };

  const handleSaveAsDraft = async (formData: FormData) => {
    const payload: BindPayload = {
      items,
      invoiceDate,
      paymentTerms,
    };
    if (onDraft) {
      onDraft(formData, payload);
      openOnChange(false);
    }
  };

  const payload: BindPayload = {
    items,
    invoiceDate,
    paymentTerms,
  };

  const boundAction = action.bind(null, payload);

  useEffect(() => {
    // Use 'overflow-hidden' directly as a class
    if (open) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }

    return () => document.body.classList.remove('overflow-hidden');
  }, [open]);

  return (
    <Sheet modal={false} open={open} onOpenChange={openOnChange}>
      <SheetTrigger asChild>{trigger}</SheetTrigger>

      {open && (
        <div
          className='fixed inset-0 bg-black/50 z-40 ml-25.75 touch-none pointer-events-auto'
          onClick={() => openOnChange(false)}
        />
      )}

      <SheetContent
        side='left'
        onPointerDownOutside={(e) => e.preventDefault()}
        onInteractOutside={(e) => e.preventDefault()}
        className='w-full! max-w-full! sm:max-w-154! md:max-w-154! top-18! md:top-20! lg:top-0! lg:left-25.75! h-[calc(100vh-72px)]! md:h-[calc(100vh-80px)]! lg:h-screen! bg-[#FFFFFF] dark:bg-[#141625] data-[side=bottom]:max-h-[50vh] data-[side=top]:max-h-[50vh] rounded-r-[20px] px-6 md:px-10 py-6'
      >
        <SheetHeader className='items-start'>
          <Button
            variant='ghost'
            onClick={() => openOnChange(false)}
            className='flex items-center gap-4 mb-6 md:hidden p-0'
          >
            <ChevronLeft strokeWidth={4} className='text-primary' />
            <span className='text-heading-s font-bold'>Go back</span>
          </Button>
          <SheetTitle className='font-bold text-heading-m'>{title}</SheetTitle>
        </SheetHeader>

        <FormContainer
          action={boundAction}
          onSuccess={handleSuccess}
          className='flex-1 flex flex-col overflow-hidden'
        >
          {(state) => (
            <>
              <div className='no-scrollbar overflow-y-auto md:px-4'>
                <FormFields
                  errors={state.errors}
                  items={items}
                  setItems={setItems}
                  invoiceDate={invoiceDate}
                  setInvoiceDate={setInvoiceDate}
                  paymentTerms={paymentTerms}
                  setPaymentTerms={setPaymentTerms}
                  initialData={initialData}
                />
              </div>
              <SheetFooter className=' w-full flex flex-row md:items-center justify-end p-0 md:p-4'>
                <SheetClose asChild>
                  <Button
                    size='lg'
                    className='bg-[#F9FAFE] dark:bg-[##373B53] text-[#7E88C3] font-bold h-12 p-4 md:p-6 rounded-full cursor-pointer'
                  >
                    {cancelButtonText}
                  </Button>
                </SheetClose>
                <div className='flex gap-3'>
                  {showDraftButton && (
                    <Button
                      size='lg'
                      className='bg-[#373B53] dark:bg-[##373B53] hover:bg-[#0C0E16] dark:hover:bg-[#1E2139] text-primary-foreground font-bold h-12 p-4 md:p-6 rounded-full cursor-pointer'
                      formAction={(formData: FormData) =>
                        handleSaveAsDraft(formData)
                      }
                    >
                      Save as Draft
                    </Button>
                  )}
                  {children}
                </div>
              </SheetFooter>
            </>
          )}
        </FormContainer>
      </SheetContent>
    </Sheet>
  );
};

export default InvoiceForm;
