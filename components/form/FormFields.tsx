import { Button } from '@/components/ui/button';
import { Dispatch, SetStateAction } from 'react';
import FormInput from './FormInput';
import { Invoice, InvoiceItem } from '@/lib/types';
import PaymentTerms from './PaymentTerms';
import InvoiceDate from './InvoiceDate';
import { Trash2 } from 'lucide-react';

interface FormFieldsProps {
  items: InvoiceItem[];
  invoiceDate: Date;
  paymentTerms: string;
  errors?: Record<string, string>;
  setItems: Dispatch<SetStateAction<InvoiceItem[]>>;
  setInvoiceDate: Dispatch<SetStateAction<Date>>;
  setPaymentTerms: Dispatch<SetStateAction<string>>;
  initialData?: Invoice;
}

const FormFields = ({
  items,
  invoiceDate,
  paymentTerms,
  errors,
  setItems,
  setInvoiceDate,
  setPaymentTerms,
  initialData,
}: FormFieldsProps) => {
  // Add item to list
  const addItem = () => {
    setItems([...items, { name: '', quantity: 1, price: 0, total: 0 }]);
  };

  // Remove item from list
  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  // Update a field and auto-calculate the row total
  const updateItem = <K extends keyof InvoiceItem>(
    index: number,
    field: K,
    value: InvoiceItem[K]
  ) => {
    const newItems = [...items];
    newItems[index] = {
      ...newItems[index],
      // Update the specific field
      [field]: value,
    };

    // Auto-calculate the total for this row
    newItems[index].total = newItems[index].quantity * newItems[index].price;

    setItems(newItems);
  };

  return (
    <>
      {/* Bill From */}
      <div className='mb-12'>
        <h2 className='text-primary text-heading-s font-bold mb-6'>
          Bill From
        </h2>
        <FormInput
          name='streetAddFrom'
          type='text'
          label='Street Address'
          defaultValue={initialData?.senderAddress.street || ''}
          error={errors?.streetAddFrom}
        />

        <div className='grid grid-cols-2 md:flex gap-6'>
          <FormInput
            name='cityFrom'
            type='text'
            label='City'
            defaultValue={initialData?.senderAddress.city || ''}
            error={errors?.cityFrom}
          />
          <FormInput
            name='postCodeFrom'
            type='text'
            label='Post Code'
            defaultValue={initialData?.senderAddress.postCode || ''}
            error={errors?.postCodeFrom}
          />
          <FormInput
            name='countryFrom'
            type='text'
            label='Country'
            defaultValue={initialData?.senderAddress.country || ''}
            error={errors?.countryFrom}
            className='col-span-2'
          />
        </div>
      </div>

      <div className='mb-12'>
        {/* Bill To */}
        <h2 className='text-primary text-heading-s font-bold mb-6'>Bill To</h2>
        <FormInput
          name='clientName'
          type='text'
          label={"Client's Name "}
          defaultValue={initialData?.clientName || ''}
          error={errors?.clientName}
        />
        <FormInput
          name='clientEmail'
          type='email'
          label={"Client's Email"}
          defaultValue={initialData?.clientEmail || ''}
          error={errors?.clientEmail}
        />
        <FormInput
          name='streetAddTo'
          type='text'
          label='Street Address'
          defaultValue={initialData?.clientAddress.street || ''}
          error={errors?.streetAddTo}
        />

        <div className='grid grid-cols-2 md:flex gap-6'>
          <FormInput
            name='cityTo'
            type='text'
            label='City'
            defaultValue={initialData?.clientAddress.city || ''}
            error={errors?.cityTo}
          />
          <FormInput
            name='postCodeTo'
            type='text'
            label='Post Code'
            defaultValue={initialData?.clientAddress.postCode || ''}
            error={errors?.postCodeTo}
          />
          <FormInput
            name='countryTo'
            type='text'
            label='Country'
            defaultValue={initialData?.clientAddress.country || ''}
            error={errors?.countryTo}
            className='col-span-2'
          />
        </div>
      </div>

      <div className='mb-6 grid grid-cols-1 md:flex gap-6'>
        {/* Calendar */}
        <InvoiceDate value={invoiceDate} onChange={setInvoiceDate} />
        {/* Payment Terms */}
        <PaymentTerms value={paymentTerms} onChange={setPaymentTerms} />
      </div>
      <FormInput
        name='projectDescription'
        type='text'
        label='Project Description'
        defaultValue={initialData?.description || ''}
        error={errors?.projectDescription}
      />

      {/* Item list */}
      <div className='my-12'>
        <h3 className='text-primary-foreground font-bold text-[18px] mb-4'>
          Item List
        </h3>

        {/* Desktop-only header row */}
        <div className='hidden md:grid md:grid-cols-[3fr_0.7fr_1.2fr_0.8fr_30px] gap-4 mb-2'>
          <label htmlFor='itemName' className='text-body-s text-[#7E88C3]'>
            Item Name
          </label>
          <label htmlFor='itemQuantity' className='text-body-s text-[#7E88C3]'>
            Qty.
          </label>
          <label htmlFor='itemPrice' className='text-body-s text-[#7E88C3]'>
            Price
          </label>
          <label className='text-body-s text-[#7E88C3]'>Total</label>
          {/* spacer for delete column */}
          <span />
        </div>

        {items.map((item, index) => (
          <div key={index} className='mb-6 md:mb-4'>
            {/* Mobile: stacked card layout */}
            <div className='md:hidden'>
              <FormInput
                name='itemName'
                type='text'
                label='Item Name'
                value={item.name}
                onChange={(e) => updateItem(index, 'name', e.target.value)}
                className='w-full mb-4'
              />

              {/* Sub-row: Qty | Price | Total | Delete */}
              <div className='grid grid-cols-[1.5fr_1.5fr_1.5fr_30px] gap-4 items-end justify-self-start'>
                <FormInput
                  name='itemQuantity'
                  type='number'
                  label='Qty.'
                  value={item.quantity}
                  onChange={(e) =>
                    updateItem(index, 'quantity', Number(e.target.value))
                  }
                />

                <FormInput
                  name='itemPrice'
                  type='text'
                  label='Price'
                  inputMode='decimal'
                  placeholder='0.00'
                  value={item.price}
                  onChange={(e) =>
                    updateItem(index, 'price', Number(e.target.value))
                  }
                />

                <div className='flex flex-col self-start'>
                  <label className='text-body-s text-[#7E88C3] block'>
                    Total
                  </label>
                  <div className='h-12 flex items-center font-bold text-[#7E88C3]'>
                    {item.total.toFixed(2)}
                  </div>
                </div>
                <button
                  onClick={() => removeItem(index)}
                  className='flex h-12 self-center cursor-pointer'
                >
                  <Trash2 className='text-[#888EB0] hover:text-destructive transition-colors' />
                </button>
              </div>
            </div>

            {/* Desktop: flat single-row layout */}
            <div className='hidden md:grid md:grid-cols-[3fr_0.7fr_1.2fr_0.8fr_30px] gap-4 items-center'>
              <FormInput
                name='itemName'
                type='text'
                value={item.name}
                onChange={(e) => updateItem(index, 'name', e.target.value)}
              />
              <FormInput
                name='itemQuantity'
                type='number'
                value={item.quantity}
                onChange={(e) =>
                  updateItem(index, 'quantity', Number(e.target.value))
                }
              />
              <FormInput
                name='itemPrice'
                type='text'
                inputMode='decimal'
                value={item.price}
                onChange={(e) =>
                  updateItem(index, 'price', Number(e.target.value))
                }
              />
              <div className='h-12 flex items-center font-bold text-[#7E88C3]'>
                {item.total.toFixed(2)}
              </div>
              <button
                onClick={() => removeItem(index)}
                className='flex h-12 items-center cursor-pointer'
              >
                <Trash2 className='text-[#888EB0] hover:text-destructive transition-colors' />
              </button>
            </div>
          </div>
        ))}

        <Button
          type='button'
          onClick={addItem}
          className='w-full h-12 mt-4 mb-8 bg-[#F9FAFE] dark:bg-[#252945] text-[#7E88C3] hover:bg-[#DFE3FA] rounded-full font-bold'
        >
          + Add New Item
        </Button>

        {/* Error paragraph */}
        {/* TODO */}
        {/* {errors && (
          <p className='text-destructive font-bold'>
            - All fields must be added
          </p>
        )}
        {errors && (
          <p className='text-destructive font-bold'>- An item must be added</p>
        )} */}
      </div>
    </>
  );
};

export default FormFields;
