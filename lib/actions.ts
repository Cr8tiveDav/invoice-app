import { InvoiceSchema } from './schema';
import { ActionState, BindPayload, InvoiceItem } from './types';
import { mapFormDataToInvoice } from './utils';

export const createInvoiceAction = async (
  payload: BindPayload,
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> => {
  const rawData = Object.fromEntries(formData.entries());

  const validatedFields = InvoiceSchema.safeParse({ ...rawData });
  if (!validatedFields.success) {
    const FieldsError: Record<string, string> = {};
    for (const issue of validatedFields.error.issues) {
      const fields = issue.path[0];
      if (typeof fields === 'string') {
        FieldsError[fields] = issue.message;
      }
    }
    console.log('An error occurred in', FieldsError);
    return { errors: FieldsError, success: false };
  }

  const data = validatedFields.data;
  const mappedData = mapFormDataToInvoice(data, 'pending', payload);
  return {
    success: true,
    data: mappedData,
    message: 'Invoice created successfully',
  };
};

export const updateInvoiceAction = async (
  payload: BindPayload,
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> => {
  const rawData = Object.fromEntries(formData.entries());

  const validatedFields = InvoiceSchema.safeParse({ ...rawData });
  if (!validatedFields.success) {
    const FieldsError: Record<string, string> = {};
    for (const issue of validatedFields.error.issues) {
      const fields = issue.path[0];
      if (typeof fields === 'string') {
        FieldsError[fields] = issue.message;
      }
    }
    console.log('An error occurred in', FieldsError);
    return { errors: FieldsError, success: false };
  }

  const data = validatedFields.data;
  const mappedData = mapFormDataToInvoice(data, 'pending', payload);
  return {
    success: true,
    data: mappedData,
    message: 'Invoice created successfully',
  };
};
