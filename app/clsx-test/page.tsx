'use client';

import { useState } from 'react';
import clsx from 'clsx';

export default function Page() {
  const [isActive, setIsActive] = useState(true);

  return (
    <main className="p-8">
      <button
        type="button"
        onClick={() => setIsActive((active) => !active)}
        className="mb-4 rounded bg-blue-600 px-4 py-2 text-white"
      >
        Toggle
      </button>

      <div
        className={clsx('rounded border p-4', {
          'border-green-500 bg-green-100 text-green-800': isActive,
          'border-gray-300 bg-gray-100 text-gray-800': !isActive,
        })}
      >
        clsx test: {isActive ? 'active' : 'inactive'}
      </div>
    </main>
  );
}

// import clsx from 'clsx';

// export default function Page() {
//   // const isActive = true;
//    const isActive = false;

//   return (
//     <main className="p-8">
//       <div
//         className={clsx('rounded border p-4', {
//           'border-green-500 bg-green-100 text-green-800': isActive,
//           'border-gray-300 bg-gray-100 text-gray-800': !isActive,
//         })}
//       >
//         clsx test: {isActive ? 'active' : 'inactive'}
//       </div>
//     </main>
//   );
// }