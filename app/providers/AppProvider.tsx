'use client';

import React from 'react';
import { ThemeProvider } from './theme-provider';
import { InvoiceProvider } from './InvoiceProvider';

const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <InvoiceProvider>
      <ThemeProvider
        attribute='class'
        defaultTheme='system'
        enableSystem
        disableTransitionOnChange
      >
        {children}
      </ThemeProvider>
    </InvoiceProvider>
  );
};
export default Providers;
