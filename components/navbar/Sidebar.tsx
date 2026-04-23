'use client';

import Image from 'next/image';
import React from 'react';
import { Theme } from './Theme';

const Sidebar = () => {
  return (
    <aside className='w-full lg:w-25.75 flex lg:flex-col bg-sidebar rounded-r-[20px] z-50'>
      <Image
        src='/logo.png'
        alt='invoice app logo'
        width={103}
        height={103}
        priority
      />

      <div className='mt-auto flex items-center justify-center lg:flex-col gap-4'>
        <Theme />
        <hr className='w-full h-0.1 bg-[#494E6E] dark:bg-#494E6E' />
        <div className='p-6'>
          <Image
            src='/avatar.png'
            alt='invoice app logo'
            width={40}
            height={40}
            priority
          />
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
