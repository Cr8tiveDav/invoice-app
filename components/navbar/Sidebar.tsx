// 'use client';

// import Image from 'next/image';
// import React from 'react';
// import { Theme } from './Theme';

// const Sidebar = () => {
//   return (
//     <aside className='w-full lg:w-25.75 flex justify-between lg:flex-col bg-sidebar lg:rounded-r-[20px] z-50'>
//       <Image
//         src='/logo.png'
//         alt='invoice app logo'
//         width={103}
//         height={103}
//         priority
//       />

//       <div className='mt-auto flex items-center justify-center lg:flex-col gap-4'>
//         <Theme />
//         <hr className='w-full h-0.1 bg-[#494E6E] dark:bg-#494E6E' />
//         <div className='h-full w-1 border border-red-500 lg:hidden' />
//         <div className='p-6 '>
//           <Image
//             src='/avatar.png'
//             alt='invoice app logo'
//             width={40}
//             height={40}
//             priority
//           />
//         </div>
//       </div>
//     </aside>
//   );
// };

// export default Sidebar;

'use client';

import Image from 'next/image';
import React from 'react';
import { Theme } from './Theme';

const Sidebar = () => {
  return (
    <aside className='fixed flex w-full justify-between bg-sidebar z-50 lg:min-h-screen lg:w-25.75 lg:flex-col lg:rounded-r-[20px]'>
      <Image
        src='/logo.png'
        alt='invoice app logo'
        width={103}
        height={103}
        className='h-[72px] w-[72px] md:h-[80px] md:w-[80px] lg:h-[103px] lg:w-[103px]'
        priority
      />

      <div className='flex items-center justify-center lg:mt-auto lg:w-full lg:flex-col lg:justify-end'>
        <div className='px-6 lg:px-0 lg:py-6'>
          <Theme />
        </div>
        <div className='w-px self-stretch bg-[#494E6E] lg:h-px lg:w-full lg:self-auto' />
        <div className='px-6 lg:p-6'>
          <Image
            src='/avatar.png'
            alt='user avatar'
            width={40}
            height={40}
            className='h-8 w-8 rounded-full md:h-10 md:w-10'
            priority
          />
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
