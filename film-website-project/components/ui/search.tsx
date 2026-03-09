// components/Search.tsx
import React, { useEffect, useRef, useState } from "react";

/**
 * matchQuery(title, query)
 * - giữ nguyên thứ tự ký tự và khoảng trắng (search bằng includes)
 * - không phân biệt hoa thường (lowercase compare) — dễ chỉnh nếu cần case-sensitive
 * - query rỗng => true
 */
export function matchQuery(title: string, query: string) {
  if (!query || query.trim() === "") return true;
  // preserve spaces and order, ignore case
  try {
    return String(title).toLowerCase().includes(String(query).toLowerCase());
  } catch {
    return false;
  }
}

export default function Search() {
  const [value, setValue] = useState("");
  const debounceRef = useRef<number | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // emit search event (debounced)
  const emit = (q: string) => {
    // dispatch event globally so any page/component can listen
    window.dispatchEvent(new CustomEvent("app-search", { detail: q }));
  };

  useEffect(() => {
    // initial empty broadcast so listeners can reset if needed
    emit("");
    return () => {
      if (debounceRef.current) window.clearTimeout(debounceRef.current);
      // optional final clear
      // window.dispatchEvent(new CustomEvent("app-search", { detail: "" }));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onChange = (v: string) => {
    setValue(v);
    if (debounceRef.current) window.clearTimeout(debounceRef.current);
    debounceRef.current = window.setTimeout(() => {
      emit(v);
    }, 260); // debounce 260ms
  };

  const onClear = () => {
    setValue("");
    if (debounceRef.current) window.clearTimeout(debounceRef.current);
    emit("");
    inputRef.current?.focus();
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // immediate emit
    if (debounceRef.current) window.clearTimeout(debounceRef.current);
    emit(value);
  };

  return (
    <form onSubmit={onSubmit} className="search w-125 mt-20 ml-3 flex items-center justify-center -mb-150" role="search" aria-label="Search movies and series">
      <div className="relative w-full max-w-3xl px-2">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          {/* search icon */}
          <svg className="w-5 h-5 text-gray-500 -mt-156 ml-2" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        <input
          ref={inputRef}
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search"
          className="block -mt-0.5 w-full rounded-full bg-white/95 dark:bg-white/8 text-gray-800 dark:text-gray-100 px-14 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-cyan-300 transition"
          aria-label="Search"
        />

       
      </div>
    </form>
  );
}
