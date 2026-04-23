import { z } from 'zod';

export const InvoiceSchema = z.object({
  // Bill From
  streetAddFrom: z.string().trim().min(1, "can't be empty").max(100),
  cityFrom: z.string().trim().min(1, "can't be empty").max(50),
  postCodeFrom: z.string().trim().min(1, "can't be empty").max(20),
  countryFrom: z.string().trim().min(1, "can't be empty").max(50),

  // Bill To
  clientName: z.string().trim().min(1, "can't be empty").max(50),
  clientEmail: z.string().email('invalid email').min(1, "can't be empty"),
  streetAddTo: z.string().trim().min(1, "can't be empty").max(100),
  cityTo: z.string().trim().min(1, "can't be empty").max(50),
  postCodeTo: z.string().trim().min(1, "can't be empty").max(20),
  countryTo: z.string().trim().min(1, "can't be empty").max(50),

  // Project Info
  projectDescription: z.string().trim().min(1, "can't be empty").max(150),

  // Items (Handled as numbers)
  itemQuantity: z.coerce.number().min(1, 'min 1'),
  itemPrice: z.coerce.number().min(0.01, 'min 0.01'),
});

export type InvoiceFormValues = z.infer<typeof InvoiceSchema>;
