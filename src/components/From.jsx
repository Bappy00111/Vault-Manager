

import React, { useState } from "react";

const From = ({handleBookmark}) => {
  const [form, setForm] = useState({
    url: "",
    color: "#3b82f6",
    category: "",
    username: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    url: "",
    category: "",
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });

    // টাইপ করার সময় ওই ফিল্ডের error ক্লিয়ার করে দিচ্ছি
    setErrors((prev) => ({
      ...prev,
      [e.target.name]: "",
    }));
  };

  const validate = () => {
    const newErrors = {};

    // URL required + format check
    if (!form.url.trim()) {
      newErrors.url = "Website URL ফাঁকা রাখা যাবে না।";
    } else {
      const urlPattern =
        /^(https?:\/\/)([\w-]+\.)+[\w-]{2,}(\/.*)?$/i;
      if (!urlPattern.test(form.url)) {
        newErrors.url = "সঠিক URL লিখুন (http:// বা https:// দিয়ে শুরু হতে হবে)।";
      }
    }

    // Category required
    if (!form.category) {
      newErrors.category = "Category সিলেক্ট করা বাধ্যতামূলক।";
    }

    // Username required
    if (!form.username.trim()) {
      newErrors.username = "Username ফাঁকা রাখা যাবে না।";
    }

    // Password required + min length
    if (!form.password) {
      newErrors.password = "Password ফাঁকা রাখা যাবে না।";
    } else if (form.password.length < 6) {
      newErrors.password = "Password অন্তত ৬ অক্ষরের হতে হবে।";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const isValid = validate();
    if (!isValid) return; // কোন error থাকলে সাবমিট হবে না

    // সব ঠিক থাকলে এখানে form submit হবে
    handleBookmark(form)
    // console.log("data", form);
    alert("Bookmark সফলভাবে যোগ হয়েছে ✅");
  };

  const handleClear = () => {
    setForm({
      url: "",
      color: "#3b82f6",
      category: "",
      username: "",
      password: "",
    });
    setErrors({
      url: "",
      category: "",
      username: "",
      password: "",
    });
  };

  return (
    <div className="max-w-7xl mx-auto mt-8 px-4">
      <form
        onSubmit={handleSubmit}
        className="mb-10 rounded-2xl border border-neutral-800 bg-gradient-to-br from-neutral-900/70 to-neutral-800/40 p-8 shadow-2xl shadow-black/40 backdrop-blur"
      >
        <div className="mb-8 flex flex-col gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
            New bookmark
          </p>
          <h2 className="text-2xl font-semibold">
            Store website credentials safely
          </h2>
          <p className="text-sm text-neutral-400">
            Fill the details below. Your brand color helps us render a matching favicon.
          </p>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Website URL */}
            <label className="flex flex-col gap-3 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 text-sm transition focus-within:border-blue-500 focus-within:bg-neutral-900 focus-within:shadow-lg focus-within:shadow-blue-500/10">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Website URL
              </span>
              <input
                name="url"
                value={form.url}
                onChange={handleChange}
                type="url"
                placeholder="https://example.com"
                className="w-full bg-transparent text-base text-white placeholder:text-neutral-500 focus:outline-none"
              />
              <span className="text-xs text-neutral-500">
                Include https:// for best results.
              </span>
              {errors.url && (
                <span className="text-xs text-red-500 mt-1">
                  {errors.url}
                </span>
              )}
            </label>

            {/* Color */}
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 text-sm transition focus-within:border-blue-500 focus-within:bg-neutral-900 focus-within:shadow-lg focus-within:shadow-blue-500/10">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    Favicon color
                  </p>
                  <p className="text-xs text-neutral-500">
                    Select the accent color we should render.
                  </p>
                </div>
                <input
                  name="color"
                  value={form.color}
                  onChange={handleChange}
                  type="color"
                  className="h-12 w-12 cursor-pointer rounded-full border border-neutral-700 bg-neutral-800 p-1 shadow-inner shadow-black/50"
                />
              </div>
              <div className="mt-5 flex items-center gap-3 text-xs text-neutral-500">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-700 bg-neutral-800/80 text-[10px] font-semibold uppercase text-neutral-400">
                  Hex
                </span>
                <span>Matches any brand primary color.</span>
              </div>
            </div>

            {/* Category */}
            <label className="flex flex-col gap-3 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 text-sm transition focus-within:border-blue-500 focus-within:bg-neutral-900 focus-within:shadow-lg focus-within:shadow-blue-500/10">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Category
              </span>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full bg-transparent text-base text-white outline-none"
              >
                <option value="" className="bg-neutral-900 text-white">
                  Select category
                </option>
                <option className="bg-neutral-900 text-white">Social</option>
                <option className="bg-neutral-900 text-white">Video</option>
                <option className="bg-neutral-900 text-white">Design</option>
                <option className="bg-neutral-900 text-white">Streaming</option>
                <option className="bg-neutral-900 text-white">Productivity</option>
                <option className="bg-neutral-900 text-white">Entertainment</option>
                <option className="bg-neutral-900 text-white">Shopping</option>
                <option className="bg-neutral-900 text-white">Music</option>
              </select>
              <span className="text-xs text-neutral-500">
                Helps you filter quicker later.
              </span>
              {errors.category && (
                <span className="text-xs text-red-500 mt-1">
                  {errors.category}
                </span>
              )}
            </label>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Username */}
            <label className="flex flex-col gap-3 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 text-sm transition focus-within:border-blue-500 focus-within:bg-neutral-900 focus-within:shadow-lg focus-within:shadow-blue-500/10">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Username
              </span>
              <input
                name="username"
                value={form.username}
                onChange={handleChange}
                type="text"
                placeholder="Enter username"
                className="w-full bg-transparent text-base text-white placeholder:text-neutral-500 focus:outline-none"
              />
              <span className="text-xs text-neutral-500">
                Use workspace or personal handle.
              </span>
              {errors.username && (
                <span className="text-xs text-red-500 mt-1">
                  {errors.username}
                </span>
              )}
            </label>

            {/* Password */}
            <label className="flex flex-col gap-3 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 text-sm transition focus-within:border-blue-500 focus-within:bg-neutral-900 focus-within:shadow-lg focus-within:shadow-blue-500/10">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Password
              </span>
              <input
                name="password"
                value={form.password}
                onChange={handleChange}
                type="password"
                placeholder="Enter password"
                className="w-full bg-transparent text-base text-white placeholder:text-neutral-500 focus:outline-none"
              />
              <span className="text-xs text-neutral-500">
                Choose at least 6 characters.
              </span>
              {errors.password && (
                <span className="text-xs text-red-500 mt-1">
                  {errors.password}
                </span>
              )}
            </label>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="text-xs text-neutral-500">
            By submitting you confirm the entry is safe to store.
          </div>
          <div className="flex flex-1 justify-end gap-3">
            <button
              type="button"
              onClick={handleClear}
              className="w-full rounded-full border border-neutral-700 px-6 py-3 text-sm font-semibold text-neutral-200 transition hover:border-neutral-500 hover:text-white md:w-auto"
            >
              Clear
            </button>
            <button
              type="submit"
              className="w-full rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 md:w-auto"
            >
              Add Bookmark
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default From;







