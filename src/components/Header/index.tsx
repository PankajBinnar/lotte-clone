"use client";

import React from "react";
import Link from "next/link";

export const Header: React.FC = () => {
  const languages = ["KR", "EN", "CN", "JP", "VN", "ID"];
  const activeLanguage = "EN";

  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex h-20 items-center justify-between px-8 md:px-16 pointer-events-none">
      {/* Empty spacer on left to balance layout since Menu is fixed in SectionNavigation */}
      <div className="w-24 md:w-32 hidden md:block" />

      {/* Center Logo */}
      <div className="flex-1 flex justify-center pointer-events-auto">
        <Link href="#lotte" className="group flex items-center justify-center" aria-label="LOTTE Home">
          {/* LOTTE Red Circular Badge Logo */}
          <svg
            width="44"
            height="44"
            viewBox="0 0 120 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="transform transition-transform duration-500 group-hover:scale-105"
          >
            {/* Lotte Red Circle */}
            <circle cx="60" cy="60" r="50" fill="#E30613" />
            {/* Stylized script 'l' */}
            <path
              d="M58 28c-3.1 0-6.1 1.2-8.3 3.4-2.2 2.2-3.4 5.2-3.4 8.3 0 3.3 1.3 6.4 3.7 8.6 2.4 2.2 5.7 3.4 9.1 3.4s6.7-1.2 9.1-3.4c2.4-2.2 3.7-5.3 3.7-8.6 0-3.1-1.2-6.1-3.4-8.3-2.2-2.2-5.2-3.4-8.3-3.4zm0 6c1.5 0 2.9.6 3.9 1.6 1 1 1.6 2.4 1.6 3.9 0 1.6-.6 3-1.6 4-1 1-2.4 1.6-3.9 1.6s-2.9-.6-3.9-1.6c-1-1-1.6-2.4-1.6-4 0-1.5.6-2.9 1.6-3.9 1-1 2.4-1.6 3.9-1.6z"
              fill="white"
              className="hidden" // Used for reference, we'll draw the solid stylized shape
            />
            {/* Official style Lotte 'l' shape */}
            <path
              d="M50 78c4 3 10.5.5 14-3.5 4.5-5.1 8-13 8.5-22.5.3-5-2-9-5.5-9-4.5 0-8 6-8.5 14.5-.4 6.5 1.5 12.5 5 15 2 1.5 4.5.5 6-1.5s2-5 2-8c0-3-.5-6-.5-6s-1.5 5-2.5 7.5-3 2.5-4 1.5c-1-.8-1.5-3.5-1.2-6.5.4-4 2-8 4.5-10.5 2-2 4-2.5 5-1 1 1.5.5 4-.5 7.5-1.5 5-4.5 10.5-8.5 14-3.5 3-7.5 4.5-9.8 2.5z"
              fill="white"
            />
          </svg>
        </Link>
      </div>

      {/* Right Language Selector */}
      <div className="flex items-center justify-end gap-3 text-[10px] md:text-xs font-semibold tracking-wider text-white/70 pointer-events-auto">
        {languages.map((lang) => {
          const isActive = lang === activeLanguage;
          return (
            <button
              key={lang}
              className={`hover:text-white transition-colors duration-300 cursor-pointer ${
                isActive ? "text-white font-extrabold border-b border-white pb-0.5" : ""
              }`}
            >
              {lang}
            </button>
          );
        })}
      </div>
    </header>
  );
};
