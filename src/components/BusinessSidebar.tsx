"use client";

import React, { useState, useEffect } from "react";
import { X, Plus } from "lucide-react";

export interface SidebarMenuItem {
  label: string;
  bgImage: string;
}

interface BusinessSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  menuItems: SidebarMenuItem[];
}

export const BusinessSidebar: React.FC<BusinessSidebarProps> = ({
  isOpen,
  onClose,
  menuItems,
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Handle Escape key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Prevent background scrolling when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Reset hover state when closed
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => setHoveredIndex(null), 500); // delay reset until animation finishes
    } else if (menuItems.length > 0 && hoveredIndex === null) {
      setHoveredIndex(0); // Default to first image
    }
  }, [isOpen, menuItems.length, hoveredIndex]);

  return (
    <>
      {/* Dimmed Backdrop */}
      <div
        className={`fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm transition-opacity duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Sliding Panel */}
      <div
        onMouseLeave={onClose}
        className={`fixed top-0 right-0 h-full w-full md:w-[35vw] bg-[#1a1c20]/80 backdrop-blur-md z-[110] transform transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close Button (Absolute Top Right) */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 md:right-8 z-30 group flex items-center justify-center p-2 text-white/60 hover:text-white transition-colors duration-300"
          aria-label="Close Sidebar"
        >
          <X className="w-8 h-8 md:w-9 md:h-9 stroke-[1.5] transition-transform duration-500 group-hover:rotate-90" />
        </button>

        {/* Menu Items List - Scrollable */}
        <div 
          className="relative z-10 flex flex-col w-full h-full pt-24 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:-none] [scrollbar-width:none]"
          data-lenis-prevent="true"
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
        >
          {menuItems.map((item, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`group relative flex-shrink-0 h-[90px] md:h-[110px] flex items-center px-8 md:px-12 border-b border-white/10 cursor-pointer overflow-hidden transition-all duration-500 ease-out transform ${
                isOpen ? "translate-x-0 opacity-100" : "translate-x-12 opacity-0"
              }`}
              style={{
                transitionDelay: isOpen ? `${100 + idx * 60}ms` : "0ms", // Staggered entrance
              }}
            >
              {/* Background Image scoped strictly to this row */}
              <div
                className={`absolute inset-0 bg-cover bg-center transition-all duration-500 ease-out transform pointer-events-none ${
                  hoveredIndex === idx ? "opacity-100 scale-100" : "opacity-0 scale-105"
                }`}
                style={{ backgroundImage: `url(${item.bgImage})` }}
              >
                {/* Subtle dark overlay over the image for readability */}
                <div className="absolute inset-0 bg-black/40 transition-opacity duration-300 group-hover:bg-black/20" />
              </div>

              {/* Row Content */}
              <div className="relative z-10 flex w-full items-center justify-between pointer-events-none">
                {/* Text Label */}
                <span className="text-[17px] md:text-[20px] lg:text-[22px] font-normal tracking-wide text-white transition-colors duration-300 drop-shadow-sm">
                  {item.label}
                </span>

                {/* Red Circular Plus Button (Outline default, solid on hover) */}
                <div className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full border border-[#E30613] bg-transparent group-hover:bg-[#E30613] transition-colors duration-300">
                  <Plus className="w-4 h-4 md:w-5 md:h-5 text-[#E30613] group-hover:text-white stroke-[1.5] transition-transform duration-500 group-hover:rotate-90" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
