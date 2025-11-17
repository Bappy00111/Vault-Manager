// import React from 'react';

// const Search = ({search,setSearch}) => {
//   return (
//     <section
//       class="rounded-3xl border border-neutral-800 bg-gradient-to-br from-neutral-900/80 to-neutral-900/40 p-6 shadow-2xl shadow-black/40 backdrop-blur"
//     >
//       <div class="flex flex-col gap-4 lg:flex-row lg:items-center">

//         <label class="relative flex-1">
//           <span
//             class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500"
//           >
//             <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path
//                 stroke-linecap="round"
//                 stroke-linejoin="round"
//                 stroke-width="2"
//                 d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
//               ></path>
//             </svg>
//           </span>
//           <input
//             name='search'
//             value={search}
//             onChange={(e)=> setSearch(e.target.name)}
//             type="text"
//             placeholder="Search saved credentials"
//             class="w-full rounded-2xl border border-neutral-800 bg-neutral-950/60 py-3 pl-11 pr-4 text-sm text-white placeholder:text-neutral-500 transition focus:border-blue-500 focus:bg-neutral-950 focus:outline-none"
//           />
//         </label>

//         <div class="flex flex-wrap gap-2">
//           <button
//             class="inline-flex items-center gap-2 rounded-2xl border border-neutral-800/80 bg-neutral-900/80 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-neutral-300 transition hover:border-blue-500 hover:text-white"
//           >
//             <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path
//                 stroke-linecap="round"
//                 stroke-linejoin="round"
//                 stroke-width="2"
//                 d="M3 4h18l-8 8v6l-4 4v-8z"
//               ></path>
//             </svg>
//             Sort by
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Search;

// import React from 'react';

// const Search = ({ search, setSearch }) => {
//   return (
//     <section
//       className="rounded-3xl border border-neutral-800 bg-gradient-to-br from-neutral-900/80 to-neutral-900/40 p-6 shadow-2xl shadow-black/40 backdrop-blur"
//     >
//       <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
//         <label className="relative flex-1">
//           <span
//             className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500"
//           >
//             <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth="2"
//                 d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
//               ></path>
//             </svg>
//           </span>

//           <input
//             name="search"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}  // ✅ এখানে value
//             type="text"
//             placeholder="Search saved credentials"
//             className="w-full rounded-2xl border border-neutral-800 bg-neutral-950/60 py-3 pl-11 pr-4 text-sm text-white placeholder:text-neutral-500 transition focus:border-blue-500 focus:bg-neutral-950 focus:outline-none"
//           />
//         </label>

//         <div className="flex flex-wrap gap-2">
//           <button
//             className="inline-flex items-center gap-2 rounded-2xl border border-neutral-800/80 bg-neutral-900/80 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-neutral-300 transition hover:border-blue-500 hover:text-white"
//           >
//             <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth="2"
//                 d="M3 4h18l-8 8v6l-4 4v-8z"
//               ></path>
//             </svg>
//             Sort by
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Search;

// import React from 'react';

// const Search = ({ search, setSearch }) => {
//   return (
//     <section
//       className="rounded-3xl border border-neutral-800 bg-gradient-to-br from-neutral-900/80 to-neutral-900/40 p-6 shadow-2xl shadow-black/40 backdrop-blur"
//     >
//       <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
//         <label className="relative flex-1">
//           <span
//             className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500"
//           >
//             <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth="2"
//                 d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
//               ></path>
//             </svg>
//           </span>

//           <input
//             name="search"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}  // ✅ এখানে value
//             type="text"
//             placeholder="Search saved credentials"
//             className="w-full rounded-2xl border border-neutral-800 bg-neutral-950/60 py-3 pl-11 pr-4 text-sm text-white placeholder:text-neutral-500 transition focus:border-blue-500 focus:bg-neutral-950 focus:outline-none"
//           />
//         </label>

//         <div className="flex flex-wrap gap-2">
//           <button
//             className="inline-flex items-center gap-2 rounded-2xl border border-neutral-800/80 bg-neutral-900/80 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-neutral-300 transition hover:border-blue-500 hover:text-white"
//           >
//             <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth="2"
//                 d="M3 4h18l-8 8v6l-4 4v-8z"
//               ></path>
//             </svg>
//             Sort by
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Search;


import React, { useState } from 'react';

const Search = ({ search, setSearch, sortOption, setSortOption }) => {
  const [open, setOpen] = useState(false);

  const handleSelect = (value) => {
    setSortOption(value);
    setOpen(false);
  };

  const getSortLabel = () => {
    switch (sortOption) {
      case "date-desc":
        return "Date · Newest";
      case "date-asc":
        return "Date · Oldest";
      case "name-asc":
        return "Name · A → Z";
      case "name-desc":
        return "Name · Z → A";
      default:
        return "Sort by";
    }
  };

  return (
    <section className="rounded-3xl border border-neutral-800 bg-gradient-to-br from-neutral-900/80 to-neutral-900/40 p-6 shadow-2xl shadow-black/40 backdrop-blur">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        {/* Search input */}
        <label className="relative flex-1">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              ></path>
            </svg>
          </span>

          <input
            name="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="text"
            placeholder="Search saved credentials"
            className="w-full rounded-2xl border border-neutral-800 bg-neutral-950/60 py-3 pl-11 pr-4 text-sm text-white placeholder:text-neutral-500 transition focus:border-blue-500 focus:bg-neutral-950 focus:outline-none"
          />
        </label>

        {/* Sort by */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-2xl border border-neutral-800/80 bg-neutral-900/80 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-neutral-300 transition hover:border-blue-500 hover:text-white"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 4h18l-8 8v6l-4 4v-8z"
              ></path>
            </svg>
            {getSortLabel()}
          </button>

          {open && (
            <div className="absolute right-0 z-20 mt-2 w-52 rounded-2xl border border-neutral-800 bg-neutral-950/95 p-2 text-xs text-neutral-200 shadow-xl">
              <p className="px-3 py-2 text-[10px] font-semibold uppercase tracking-wide text-neutral-500">
                Sort by
              </p>

              <button
                type="button"
                onClick={() => handleSelect("date-desc")}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left hover:bg-neutral-800 ${
                  sortOption === "date-desc" ? "bg-neutral-800" : ""
                }`}
              >
                <span>Date · Newest first</span>
              </button>

              <button
                type="button"
                onClick={() => handleSelect("date-asc")}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left hover:bg-neutral-800 ${
                  sortOption === "date-asc" ? "bg-neutral-800" : ""
                }`}
              >
                <span>Date · Oldest first</span>
              </button>

              <div className="my-1 h-px bg-neutral-800" />

              <button
                type="button"
                onClick={() => handleSelect("name-asc")}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left hover:bg-neutral-800 ${
                  sortOption === "name-asc" ? "bg-neutral-800" : ""
                }`}
              >
                <span>Name · A → Z</span>
              </button>

              <button
                type="button"
                onClick={() => handleSelect("name-desc")}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left hover:bg-neutral-800 ${
                  sortOption === "name-desc" ? "bg-neutral-800" : ""
                }`}
              >
                <span>Name · Z → A</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Search;



