'use client';

import { ActionFunction, ActionState } from '@/lib/types';
import React from 'react';
import { useActionState } from 'react';

const initialState: ActionState = {
  message: '',
  success: false,
  errors: {},
};

interface FormContainerProps {
  action: ActionFunction;
  className: string;
  onSuccess: (state: ActionState) => void;
  children: (state: ActionState) => React.ReactNode;
}

const FormContainer = ({
  action,
  className,
  onSuccess,
  children,
}: FormContainerProps) => {
  const actionWrapper = async (prevState: ActionState, formData: FormData) => {
    const result = await action(prevState, formData);

    if (result?.success) {
      onSuccess(result);
    }

    return result;
  };

  const [state, formAction] = useActionState(actionWrapper, initialState);

  return (
    <form action={formAction} className={className}>
      {children(state)}
    </form>
  );
};
export default FormContainer;
