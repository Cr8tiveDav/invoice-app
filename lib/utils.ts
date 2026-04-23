import { BindPayload, Invoice, Status } from './types';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { InvoiceFormValues } from './schema';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatDate = (date?: Date) => {
  const options: Intl.DateTimeFormatOptions = {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  };
  return new Intl.DateTimeFormat('en-US', options).format(date);
};

const getFormattedDate = (dateValue: Date | string) => {
  const date = new Date(dateValue);

  // Check if date is valid to avoid "Invalid Date" errors
  if (isNaN(date.getTime())) return 'Invalid date';

  const day = date.getDate();
  const month = date.toLocaleString('en-GB', { month: 'short' });
  const year = date.getFullYear();

  return `${day} ${month} ${year}`;
};

const formatPaymentDue = (startDate: Date, terms: string): string => {
  // Calculate Due Date with invoice date + payment terms
  const result = new Date(startDate);
  result.setDate(result.getDate() + Number(terms));
  const dueDate = result.toISOString();

  if (!dueDate) return 'No date set';

  const formattedDate = getFormattedDate(dueDate);

  return `Due ${formattedDate}`;
};

export const mapFormDataToInvoice = (
  data: InvoiceFormValues | Record<string, any>,
  status: Status,
  payload: BindPayload
): Invoice => {
  const grandTotal = payload.items.reduce((acc, item) => {
    const itemTotal = item.price * item.quantity || 0;
    return acc + itemTotal;
  }, 0);

  const id = Math.random().toString(36).slice(2, 8).toUpperCase();
  const invoiceDate = getFormattedDate(payload.invoiceDate);
  const formattedPaymentDue = formatPaymentDue(
    payload.invoiceDate,
    payload.paymentTerms
  );

  return {
    // Basic Info
    id,
    invoiceDate,
    paymentDue: formattedPaymentDue,
    paymentTerms: Number(payload.paymentTerms),
    description: data.projectDescription || '',
    clientName: data.clientName || '',
    clientEmail: data.clientEmail || '',
    status: status,

    // Bill From (Nested)
    senderAddress: {
      street: data.streetAddFrom || '',
      city: data.cityFrom || '',
      postCode: data.postCodeFrom || '',
      country: data.countryFrom || '',
    },

    // Bill To (Nested)
    clientAddress: {
      street: data.streetAddTo || '',
      city: data.cityTo || '',
      postCode: data.postCodeTo || '',
      country: data.countryTo || '',
    },

    // Handle Items (Ensure these come from your state, not just formData)
    items: payload.items || [],
    total: grandTotal,
  };
};
