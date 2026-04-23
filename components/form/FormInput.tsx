'use client';
import { cn } from '@/lib/utils';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { ComponentPropsWithoutRef } from 'react';

interface FormInputProps extends ComponentPropsWithoutRef<'input'> {
  name: string;
  type: string;
  label?: string;
  defaultValue?: string;
  placeholder?: string;
  isRequired?: boolean;
  className?: string;
  error?: string;
}

const FormInput = ({
  name,
  type,
  label,
  defaultValue,
  placeholder,
  isRequired = false,
  className,
  error,
  ...props
}: FormInputProps) => {
  return (
    <div className={cn('mb-6', className)}>
      <div className='flex justify-between mb-2'>
        <Label
          htmlFor={name}
          className={cn(
            error ? 'text-destructive' : 'text-primary-foreground font-medium'
          )}
        >
          {label}
        </Label>
        {error && <p className='mt-2 text-destructive text-sm'>{error}</p>}
      </div>
      <Input
        id={name}
        name={name}
        type={type}
        defaultValue={defaultValue}
        placeholder={placeholder}
        required={isRequired}
        className={cn(
          'rounded-[4px] h-[48px] text-heading-s font-bold placeholder:text-sm border-border focus-visible:border-primary focus-visible:ring-0 focus-visible:ring-offset-0 caret-primary px-5',
          error ? 'border-destructive' : 'border-border'
        )}
        {...props}
      />
    </div>
  );
};
export default FormInput;
