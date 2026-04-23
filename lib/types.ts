export type ActionState<T = any> = {
  errors?: Record<string, string>;
  error?: string;
  message?: string;
  data?: T;
  success: boolean;
};

export type ActionFunction = (
  prev: ActionState,
  formData: FormData
) => Promise<ActionState>;

export type Status = 'draft' | 'pending' | 'paid';

export interface InvoiceItem {
  name: string;
  quantity: number;
  price: number;
  total: number;
}

export interface Invoice {
  id: string;
  invoiceDate: string;
  paymentDue: string;
  paymentTerms: number;
  description: string;
  clientName: string;
  clientEmail: string;
  status: Status;

  // Sender Address (Bill From)
  senderAddress: {
    street: string;
    city: string;
    postCode: string;
    country: string;
  };

  // Client Address (Bill To)
  clientAddress: {
    street: string;
    city: string;
    postCode: string;
    country: string;
  };

  items: InvoiceItem[];
  total: number;
}

export interface BindPayload {
  items: InvoiceItem[];
  invoiceDate: Date;
  paymentTerms: string;
}
