'use client';

import * as React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

import { Button } from '@/components/ui/button';

export function Theme() {
  const { setTheme, theme } = useTheme();
  // const [isDark, setIsDark] = React.useState<boolean>(true);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <Button
      variant='ghost'
      size='icon-lg'
      onClick={() => toggleTheme()}
      className='group flex items-center justify-center transition-all duration-300 cursor-pointer'
    >
      {theme === 'dark' ? (
        <Sun className='h-5 w-5 text-primary-foreground transition-all' />
      ) : (
        <Moon className='h-5 w-5 text-primary-foreground transition-all' />
      )}
      <span className='sr-only'>Toggle theme</span>
    </Button>
  );
}
