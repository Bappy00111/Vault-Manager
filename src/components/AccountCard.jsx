// AccountCard.jsx

// const AccountCard = ({ item }) => {
//   return (
//     <article
//       className="rounded-3xl border border-neutral-800 bg-neutral-900/70 p-6 shadow-2xl shadow-black/30 transition hover:-translate-y-1 hover:border-blue-500/60 hover:shadow-blue-500/20"
//     >
//       <div className="flex items-start justify-between">
//         <div className="flex items-center gap-4">
//           <div
//             className={`flex h-12 w-12 items-center justify-center rounded-2xl border border-neutral-800 ${item.bg} text-sm font-semibold uppercase ${item.textColor}`}
//           >
//             {item.initials}
//           </div>

//           <div>
//             <h3 className="text-lg font-semibold">{item.name}</h3>
//             <p className="text-xs uppercase tracking-wide text-neutral-500">
//               {item.category}
//             </p>
//           </div>
//         </div>
//       </div>

//       <p className="mt-4 text-sm text-neutral-400">{item.url}</p>

//       <dl className="mt-5 space-y-3 text-sm">
//         <div className="flex items-center justify-between rounded-2xl border border-neutral-800 bg-neutral-900/60 px-4 py-3">
//           <dt className="text-xs uppercase tracking-wide text-neutral-500">
//             Username
//           </dt>
//           <dd className="text-neutral-50">{item.username}</dd>
//         </div>

//         <div className="flex items-center justify-between rounded-2xl border border-neutral-800 bg-neutral-900/60 px-4 py-3">
//           <dt className="text-xs uppercase tracking-wide text-neutral-500">
//             Password
//           </dt>
//           <dd className="flex items-center gap-2 text-neutral-50">
//             <span>{item.password}</span>
//             <button className="text-xs font-semibold text-blue-400">
//               Reveal
//             </button>
//           </dd>
//         </div>
//       </dl>
//     </article>
//   );
// };

// export default AccountCard;

// AccountCard.jsx


// AccountCard.jsx
// import React from "react";

// // URL থেকে domain বের করা (www, .com ইত্যাদি বাদ দিয়ে)
// const getDomainFromUrl = (url) => {
//   try {
//     const hostname = new URL(url).hostname;        // www.facebook.com
//     const withoutWWW = hostname.replace(/^www\./, ""); // facebook.com
//     const parts = withoutWWW.split(".");
//     return parts[0] || withoutWWW;                // facebook
//   } catch {
//     // যদি valid URL না হয়, fallback হিসেবে পুরো url ফেরত দিই
//     return url;
//   }
// };

// // domain থেকে initials বানানো (প্রথম + শেষ অক্ষর, uppercase)
// const getInitialsFromUrl = (url) => {
//   const domain = getDomainFromUrl(url);
//   const clean = domain.replace(/[^a-zA-Z0-9]/g, ""); // special char বাদ
//   if (!clean) return "??";

//   const upper = clean.toUpperCase();
//   if (upper.length === 1) return upper;
//   return upper[0] + upper[upper.length - 1]; // ফাস্ট + লাস্ট → FB
// };

// // name হিসেবে শুধু domain দেখাব (facebook.com না, শুধু facebook)
// const getNameFromUrl = (url) => {
//   const domain = getDomainFromUrl(url);
//   if (!domain) return url;
//   return domain; // চাইলে এখানে ক্যাপিটালাইজও করতে পারো (Facebook)
// };

// const AccountCard = ({ item }) => {
//   // item = { url, category, username, password, color }
//   const name = getNameFromUrl(item.url);
//   const initials = getInitialsFromUrl(item.url);

//   return (
//     <article className="rounded-3xl border border-neutral-800 bg-neutral-900/70 p-6 shadow-2xl shadow-black/30 transition hover:-translate-y-1 hover:border-blue-500/60 hover:shadow-blue-500/20">
//       <div className="flex items-start justify-between">
//         <div className="flex items-center gap-4">
//           {/* Icon - domain এর ২টা character + selected color */}
//           <div
//             className="flex h-12 w-12 items-center justify-center rounded-2xl border border-neutral-800 text-sm font-semibold uppercase text-white"
//             style={{
//               backgroundColor: item.color, // ফর্ম থেকে আসা hex color
//             }}
//           >
//             {initials}
//           </div>

//           <div>
//             <h3 className="text-lg font-semibold">{name}</h3>
//             <p className="text-xs uppercase tracking-wide text-neutral-500">
//               {item.category}
//             </p>
//           </div>
//         </div>
//       </div>

//       <p className="mt-4 text-sm text-neutral-400">{item.url}</p>

//       <dl className="mt-5 space-y-3 text-sm">
//         <div className="flex items-center justify-between rounded-2xl border border-neutral-800 bg-neutral-900/60 px-4 py-3">
//           <dt className="text-xs uppercase tracking-wide text-neutral-500">
//             Username
//           </dt>
//           <dd className="text-neutral-50">{item.username}</dd>
//         </div>

//         <div className="flex items-center justify-between rounded-2xl border border-neutral-800 bg-neutral-900/60 px-4 py-3">
//           <dt className="text-xs uppercase tracking-wide text-neutral-500">
//             Password
//           </dt>
//           <dd className="flex items-center gap-2 text-neutral-50">
//             <span>{item.password}</span>
//             <button
//               type="button"
//               className="text-xs font-semibold text-blue-400"
//             >
//               Reveal
//             </button>
//           </dd>
//         </div>
//       </dl>
//     </article>
//   );
// };

// export default AccountCard;

// AccountCard.jsx
import React from "react";
import { useState } from "react"

// URL থেকে হোস্ট বের করা (facebook.com)
const getHostFromUrl = (url) => {
  try {
    const hostname = new URL(url).hostname;      // www.facebook.com
    return hostname.replace(/^www\./, "");       // facebook.com
  } catch {
    return url;
  }
};

// হোস্ট থেকে মূল ডোমেইন বের করা (facebook)
const getDomainFromUrl = (url) => {
  const host = getHostFromUrl(url);             // facebook.com
  const parts = host.split(".");
  return parts[0] || host;                      // facebook
};

// ডোমেইন থেকে initials বানানো (Facebook → FB)
const getInitialsFromUrl = (url) => {
  const domain = getDomainFromUrl(url);         // facebook
  const clean = domain.replace(/[^a-zA-Z0-9]/g, "");
  if (!clean) return "??";

  const upper = clean.toUpperCase();
  if (upper.length === 1) return upper;

  const midIndex = Math.floor(upper.length / 2);
  return upper[0] + upper[midIndex];           // F + B = FB
};

// ডোমেইন থেকে name বানানো (facebook → Facebook)
const getNameFromUrl = (url) => {
  const domain = getDomainFromUrl(url);
  if (!domain) return url;

  return domain
    .split(/[-_]/g)
    .map(
      (word) =>
        word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    )
    .join(" ");
};

const AccountCard = ({ item }) => {
  const [showPassword, setShowPassword] = useState(false);
  // item = { url, category, username, password, color }
  const host = getHostFromUrl(item.url);         // facebook.com
  const name = getNameFromUrl(item.url);         // Facebook
  const initials = getInitialsFromUrl(item.url); // FB
  const categoryLabel = item.category
    ? item.category.toUpperCase()
    : "";

  // password length অনুযায়ী dot তৈরি
  const maskedPassword = "•".repeat(item.password ? item.password.length : 0);
  const displayPassword = showPassword ? item.password : maskedPassword;

  return (
    <article className="rounded-3xl border border-neutral-800 bg-neutral-900/70 p-6 shadow-2xl shadow-black/30 transition hover:-translate-y-1 hover:border-blue-500/60 hover:shadow-blue-500/20">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          {/* Icon: FB + selected color */}
          <div
            className="flex h-12 w-12 items-center justify-center rounded-2xl border bg-neutral-950 text-sm font-semibold uppercase"
            style={{
              borderColor: item.color, // ফর্ম থেকে দেওয়া color
              color: item.color,       // FB টেক্সটের রঙ
            }}
          >
            {initials}
          </div>

          <div>
            <h3 className="text-lg font-semibold">{name}</h3>
            <p className="text-xs uppercase tracking-wide text-neutral-500">
              {categoryLabel}
            </p>
          </div>
        </div>
      </div>

      {/* নিচে শুধু facebook.com দেখাবে */}
      <p className="mt-4 text-sm text-neutral-400">{host}</p>

      <dl className="mt-5 space-y-3 text-sm">
        <div className="flex items-center justify-between rounded-2xl border border-neutral-800 bg-neutral-900/60 px-4 py-3">
          <dt className="text-xs uppercase tracking-wide text-neutral-500">
            Username
          </dt>
          <dd className="text-neutral-50">{item.username}</dd>
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-neutral-800 bg-neutral-900/60 px-4 py-3">
          <dt className="text-xs uppercase tracking-wide text-neutral-500">
            Password
          </dt>
          <dd className="flex items-center gap-2 text-neutral-50">
            {/* এখানে dot বা আসল password দেখাচ্ছে */}
            <span>{displayPassword}</span>
            <button
              type="button"
              className="text-xs font-semibold text-blue-400"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? "Hide" : "Reveal"}
            </button>
          </dd>
        </div>
      </dl>
    </article>
  );
};

export default AccountCard;



