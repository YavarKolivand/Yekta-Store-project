
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { FiSearch, FiX } from "react-icons/fi";

function SearchBox() {
  const [search, setSearch] = useState("");
  const router = useRouter();

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const query = search.trim();

    if (!query) return;

    router.push(`/store?title:contains=${encodeURIComponent(query.trim())}&_page=1&_per_page=8`);
  };

  return (
    <section className="w-full min-w-0">
      <form
        onSubmit={handleSearch}
        className="flex w-full min-w-0 items-center gap-1 rounded-xl border border-sky-100 bg-linear-to-l from-sky-50 to-white p-1 shadow-sm shadow-sky-100/60 transition duration-300 focus-within:border-sky-300 focus-within:shadow-md focus-within:shadow-sky-100"
      >
        <FiSearch className="mr-1 shrink-0 text-lg text-sky-500 sm:mr-2 sm:text-xl" />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="جستجوی محصول..."
          aria-label="جستجوی محصول"
          className="min-w-0 flex-1 bg-transparent  text-xs text-slate-700 outline-none placeholder:text-slate-400 sm:text-sm"
        />

        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            aria-label="پاک کردن جستجو"
            className="shrink-0 rounded-lg p-1 text-slate-400 transition hover:bg-sky-50 hover:text-sky-600"
          >
            <FiX size={17} />
          </button>
        )}

        <button
          type="submit"

          disabled={!search.trim()}
          aria-label="جستجو"
          className="flex shrink-0 items-center justify-center gap-1 rounded-lg bg-sky-500 p-1 text-white transition hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-50 sm:px-2"
        >
          <FiSearch size={17} />
          <span className="hidden sm:inline">جستجو</span>
        </button>
      </form>
    </section>
  );
}

export default SearchBox;
