"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface CardItem {
  title: string;
  description: string;
  bgImage: string;
  link: string;
}

export const Footer: React.FC = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const cards: CardItem[] = [
    {
      title: "PR",
      description: "News on LOTTE,\na global business group\nrepresenting Asia",
      bgImage: "https://images.unsplash.com/photo-1535747790212-30c585ab4867?q=80&w=800&auto=format&fit=crop",
      link: "#",
    },
    {
      title: "IR",
      description: "Business performance\ninformation for transparent and\nefficient management",
      bgImage: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=800&auto=format&fit=crop",
      link: "#",
    },
    {
      title: "CONTACT US",
      description: "Fulfilling ethical and\nsocial responsibilities",
      bgImage: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=800&auto=format&fit=crop",
      link: "#",
    },
  ];

  const familySites = [
    { name: "LOTTE Group", url: "#" },
    { name: "LOTTE Chemical", url: "#" },
    { name: "LOTTE Shopping", url: "#" },
    { name: "LOTTE Confectionery", url: "#" },
    { name: "LOTTE Chilsung", url: "#" },
    { name: "LOTTE Hotels & Resorts", url: "#" },
    { name: "LOTTE Rental", url: "#" },
  ];

  return (
    <footer className="w-full flex flex-col bg-white">
      {/* 3 Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 w-full border-t border-neutral-100">
        {cards.map((card, idx) => (
          <a
            key={idx}
            href={card.link}
            className="relative block w-full h-[380px] md:h-[480px] overflow-hidden group select-none border-b md:border-b-0 md:border-r border-neutral-100 last:border-0"
          >
            {/* Background Image with Zoom on Hover */}
            <div
              className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-700 ease-out scale-100 group-hover:scale-105"
              style={{ backgroundImage: `url(${card.bgImage})` }}
            />
            {/* Dark/Warm Overlay that softens on hover */}
            <div className="absolute inset-0 bg-black/60 transition-colors duration-500 group-hover:bg-black/45" />

            {/* Card Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-14 text-left z-10">
              {/* Title */}
              <h3 className="text-3xl md:text-4xl font-light tracking-wider text-white mb-3">
                {card.title}
              </h3>
              {/* Description */}
              <p className="text-xs md:text-[13px] font-light text-white/70 leading-relaxed whitespace-pre-line mb-8 max-w-[260px]">
                {card.description}
              </p>
              {/* Thin Arrow line */}
              <div className="w-12 h-6 flex items-center relative overflow-hidden">
                <svg
                  className="w-10 h-4 stroke-white stroke-[1.2] fill-none transition-transform duration-300 ease-out transform group-hover:translate-x-2"
                  viewBox="0 0 40 16"
                >
                  <line x1="0" y1="8" x2="38" y2="8" />
                  <polyline points="32,2 38,8 32,14" />
                </svg>
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* Main Footer Info Bar */}
      <div className="w-full bg-[#4b4f56] text-white py-12 md:py-16 px-6 md:px-16 xl:px-[120px] flex flex-col relative z-20">
        <div className="max-w-[1400px] mx-auto w-full flex flex-col gap-6 md:gap-8">
          {/* Top Row: Links and Dropdown */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-4">
            {/* Logo and Links */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8">
              {/* White Circular LOTTE Logo */}
              <div className="flex-shrink-0">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 120 120"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="rounded-full"
                >
                  <circle cx="60" cy="60" r="50" fill="white" />
                  {/* Stylized Lotte 'l' cut-out matching the background color */}
                  <path
                    d="M50 78c4 3 10.5.5 14-3.5 4.5-5.1 8-13 8.5-22.5.3-5-2-9-5.5-9-4.5 0-8 6-8.5 14.5-.4 6.5 1.5 12.5 5 15 2 1.5 4.5.5 6-1.5s2-5 2-8c0-3-.5-6-.5-6s-1.5 5-2.5 7.5-3 2.5-4 1.5c-1-.8-1.5-3.5-1.2-6.5.4-4 2-8 4.5-10.5 2-2 4-2.5 5-1 1 1.5.5 4-.5 7.5-1.5 5-4.5 10.5-8.5 14-3.5 3-7.5 4.5-9.8 2.5z"
                    fill="#4b4f56"
                  />
                </svg>
              </div>

              {/* Navigation Links */}
              <div className="flex flex-wrap items-center gap-x-4 md:gap-x-6 gap-y-2 text-[11px] md:text-xs tracking-wider font-light">
                <a
                  href="#"
                  className="text-[#d8c095] hover:text-white font-semibold transition-colors duration-300"
                >
                  Privacy Policy
                </a>
                <span className="text-white/20">|</span>
                <a
                  href="#"
                  className="text-white/80 hover:text-white transition-colors duration-300"
                >
                  CONTACT US
                </a>
                <span className="text-white/20">|</span>
                <a
                  href="#"
                  className="text-white/80 hover:text-white transition-colors duration-300"
                >
                  SITEMAP
                </a>
              </div>
            </div>

            {/* Custom Styled Family Site Select Dropdown */}
            <div className="relative w-full md:w-56 flex-shrink-0">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-full flex items-center justify-between bg-[#3b3f46] border border-white/10 hover:border-white/20 px-4 py-2.5 text-[12px] md:text-xs tracking-wide text-white/90 focus:outline-none transition-all duration-300 cursor-pointer select-none rounded-[1px]"
              >
                <span>LOTTE Family</span>
                <ChevronDown
                  className={`h-4 w-4 text-white/70 transition-transform duration-300 ${
                    isDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Dropdown Menu Options */}
              {isDropdownOpen && (
                <>
                  {/* Invisible Backdrop to close click outside */}
                  <div
                    className="fixed inset-0 z-35"
                    onClick={() => setIsDropdownOpen(false)}
                  />
                  <ul className="absolute bottom-full mb-1 right-0 w-full bg-[#3b3f46] border border-white/10 max-h-56 overflow-y-auto z-40 shadow-xl rounded-[1px] animate-fade-in">
                    {familySites.map((site, i) => (
                      <li key={i}>
                        <a
                          href={site.url}
                          onClick={() => setIsDropdownOpen(false)}
                          className="block px-4 py-2 text-[11px] md:text-xs text-white/80 hover:text-white hover:bg-white/10 transition-colors duration-150 cursor-pointer"
                        >
                          {site.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>

          {/* Bottom Row: Copyright */}
          <div className="text-[10px] md:text-xs font-light text-white/50 tracking-wider">
            Copyright © 1996-2017 LOTTE. All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};
