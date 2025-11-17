// import './App.css'
// import AccountCard from './components/AccountCard';
// import Footer from './components/Footer';
// import From from './components/From';
// import Header from './components/Header';
// import Search from './components/Search';
// import { useState } from 'react';

// function App() {
//   const accounts = []; // initial data চাইলে এখানে দাও

//   const [data, setData] = useState(accounts);
//   const [search, setSearch] = useState("");

//   const handleBookmark = (form) => {
//     const newItem = {
//       ...form,
//       id: crypto.randomUUID(),
//     };
//     setData((prev) => [...prev, newItem]);
//   };

//   // search অনুযায়ী filter (url-এর উপর ভিত্তি করে)
//   const filteredData = data.filter((item) =>
//     item.url.toLowerCase().includes(search.toLowerCase())
//   );

//   const isNotFound = filteredData.length === 0 && search.trim() !== "";

//   return (
//     <>
//       <Header />
//       <From handleBookmark={handleBookmark} />

//       <main className="p-8">
//         <div className="max-w-7xl mx-auto space-y-10 px-4">
//           {/* search field */}
//           <Search search={search} setSearch={setSearch} />

//           <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
//             {isNotFound ? (
//               <p className="col-span-full text-center text-neutral-500 text-sm">
//                 Not Found for <span className="font-semibold">"{search}"</span>
//               </p>
//             ) : (
//               filteredData.map((item) => (
//                 <AccountCard key={item.id} item={item} />
//               ))
//             )}
//           </div>
//         </div>
//       </main>

//       <Footer />
//     </>
//   );
// }

// export default App;

import './App.css';
import AccountCard from './components/AccountCard';
import Footer from './components/Footer';
import From from './components/From';
import Header from './components/Header';
import Search from './components/Search';
import { useState } from 'react';

function App() {
  const accounts = []; // চাইলে এখানে initial data রাখতে পারো

  const [data, setData] = useState(accounts);
  const [search, setSearch] = useState("");
  const [sortOption, setSortOption] = useState("date-desc");
  // date-desc = latest প্রথমে

  const handleBookmark = (form) => {
    const newItem = {
      ...form,
      id: crypto.randomUUID(),
      createdAt: Date.now(), // 🔥 Date sort এর জন্য timestamp
    };
    setData((prev) => [...prev, newItem]);
  };

  // 🔍 ১) search অনুযায়ী filter (url এর উপর ভিত্তি করে)
  const filteredData = data.filter((item) =>
    item.url.toLowerCase().includes(search.toLowerCase())
  );

  // 🔢 ২) sortOption অনুযায়ী sort
  const sortedData = [...filteredData].sort((a, b) => {
    switch (sortOption) {
      case "date-asc":
        // পুরনো আগে
        return (a.createdAt || 0) - (b.createdAt || 0);
      case "date-desc":
        // নতুন আগে
        return (b.createdAt || 0) - (a.createdAt || 0);
      case "name-asc": {
        const nameA = a.url.toLowerCase();
        const nameB = b.url.toLowerCase();
        if (nameA < nameB) return -1;
        if (nameA > nameB) return 1;
        return 0;
      }
      case "name-desc": {
        const nameA = a.url.toLowerCase();
        const nameB = b.url.toLowerCase();
        if (nameA < nameB) return 1;
        if (nameA > nameB) return -1;
        return 0;
      }
      default:
        return 0;
    }
  });

  const isNotFound = sortedData.length === 0 && search.trim() !== "";

  return (
    <>
      <Header />
      <From handleBookmark={handleBookmark} />

      <main className="p-8">
        <div className="max-w-7xl mx-auto space-y-10 px-4">
          {/* 🔎 Search + Sort */}
          <Search
            search={search}
            setSearch={setSearch}
            sortOption={sortOption}
            setSortOption={setSortOption}
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {isNotFound ? (
              <p className="col-span-full text-center text-neutral-500 text-sm">
                Not Found for <span className="font-semibold">"{search}"</span>
              </p>
            ) : (
              sortedData.map((item) => (
                <AccountCard key={item.id} item={item} />
              ))
            )}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default App;
