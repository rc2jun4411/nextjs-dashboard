// C:\Users\rc2ju\Desktop\GitHub\nextjs-dashboard-1\app\ui\search.tsx

'use client';

import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useSearchParams, usePathname, useRouter } from 'next/navigation'; //added
import { useDebouncedCallback } from 'use-debounce'; //added chapter 10

export default function Search({ placeholder }: { placeholder: string }) {
  const searchParams = useSearchParams(); //added
  const pathname = usePathname();         //added
  const { replace } = useRouter();        //added  

  const handleSearch = useDebouncedCallback((term) => { //mod. chapter 10
    const params = new URLSearchParams(searchParams); //added
    params.set('page', '1'); //added chapter 10

    if (term) {
      params.set('query', term);
    } else {
      params.delete('query');
    }
    replace(`${pathname}?${params.toString()}`); //added

    console.log(term);
  }, 300);

  return (
    <div className="relative flex flex-1 flex-shrink-0">
      <label htmlFor="search" className="sr-only">
        Search
      </label>
      <input
        id="search"
        name="query"
        className="peer block w-full rounded-md border border-gray-200 py-[9px] pl-10 text-sm outline-2 placeholder:text-gray-500"
        placeholder={placeholder}
        onChange={(e) => {
          handleSearch(e.target.value);
        }}     
        defaultValue={searchParams.get('query')?.toString()}   
      />
      <MagnifyingGlassIcon className="absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
    </div>
  );
}
