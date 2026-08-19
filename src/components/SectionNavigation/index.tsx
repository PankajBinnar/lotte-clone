"use client";

import React, { useState, useEffect, useRef } from "react";
import { SECTIONS_DATA } from "@/data/sections";
import { MEGA_MENU_DATA } from "@/data/menu";
import { useLenis } from "@/components/LenisProvider";
import { X } from "lucide-react";
import { gsap } from "gsap";

interface SectionNavigationProps {
  activeSection: string;
  setActiveSection: (id: string) => void;
  sections?: typeof SECTIONS_DATA;
  hideNav?: boolean;
}

export const SectionNavigation: React.FC<SectionNavigationProps> = ({
  activeSection,
  setActiveSection,
  sections = SECTIONS_DATA,
  hideNav = false,
}) => {
  const lenis = useLenis();
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Handle smooth scroll to section
  const handleScrollTo = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element && lenis) {
      lenis.scrollTo(element, {
        duration: 1.5,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = `/#${id}`;
    }
  };

  // Stagger animate menu rows when opened
  useEffect(() => {
    if (isMenuOpen && menuRef.current) {
      gsap.fromTo(
        menuRef.current.querySelectorAll(".menu-row"),
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.6, ease: "power2.out", stagger: 0.08, delay: 0.2 }
      );
    }
  }, [isMenuOpen]);

  return (
    <>
      {/* Sidebar Nav Container */}
      <div className="fixed top-0 left-0 z-40 flex h-screen flex-col justify-start pt-20 md:pt-28 pointer-events-none">
        {/* Hamburger MENU Button (Aligned to vertical grid line) */}
        <button
          onClick={() => setIsMenuOpen(true)}
          className="group flex flex-col items-start gap-1 cursor-pointer pointer-events-auto pl-10 md:pl-[120px] xl:pl-[180px]"
          aria-label="Open Menu"
        >
          {/* Hamburger Icon */}
          <div className="flex flex-col gap-1.5 w-6">
            <span className="h-[1.5px] w-full bg-white transition-all duration-300" />
            <span className="h-[1.5px] w-full bg-white transition-all duration-300" />
            <span className="h-[1.5px] w-full bg-white transition-all duration-300" />
          </div>
          {/* MENU Text */}
          <span className="text-[9px] font-normal tracking-[0.25em] text-white/70 uppercase mt-1.5 transition-all duration-300 group-hover:text-white">
            Menu
          </span>
        </button>

        {/* Vertical Navigation Items */}
        {!hideNav && (
          <div className="relative mt-24 flex flex-col items-start gap-[64px] pointer-events-auto w-screen">
            {sections.map((section, idx) => {
              const isActive = activeSection === section.id;
              const isHovered = hoveredSection === section.id;
              const showText = isActive || isHovered;

              return (
                <div
                  key={section.id}
                  className="relative flex items-center h-[14px] w-full cursor-pointer"
                  onMouseEnter={() => setHoveredSection(section.id)}
                  onMouseLeave={() => setHoveredSection(null)}
                  onClick={() => handleScrollTo(section.id)}
                >
                  {/* Horizontal active indicator line */}
                  {isActive && (
                    <div
                      className="absolute left-0 h-[1px] bg-white/40 animate-line-slide w-10 md:w-[120px] xl:w-[180px]"
                    />
                  )}

                  {/* Vertical alignment content container */}
                  <div className="pl-10 md:pl-[120px] xl:pl-[180px] flex items-center h-full">
                    {showText ? (
                      <span className="text-[12px] md:text-[13px] font-light tracking-[0.2em] text-white uppercase transition-all duration-300 whitespace-nowrap leading-none">
                        {section.label}
                      </span>
                    ) : (
                      <div className="h-3.5 w-3.5 rounded-full bg-[#E30613] transition-all duration-300 hover:scale-110" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Dimmed Dark Backdrop on the Right */}
      <div
        onClick={() => setIsMenuOpen(false)}
        className={`fixed inset-0 z-45 bg-black/50 transition-opacity duration-500 ${
          isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Sliding Mega Menu Drawer (Left to Right - takes 68% width on desktop) */}
      <div
        ref={menuRef}
        className={`fixed inset-y-0 left-0 z-50 flex flex-col justify-start w-full md:w-[68vw] bg-white text-[#171717] transition-transform duration-500 ease-out transform ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        } shadow-2xl`}
      >
        {/* Subtle Watermark Background of Lotte World Tower */}
        <div
          className="absolute right-12 bottom-0 w-[45%] h-[80%] bg-no-repeat bg-contain bg-bottom opacity-[0.03] pointer-events-none select-none"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1535747790212-30c585ab4867?q=80&w=1920&auto=format&fit=crop')" }}
        />

        {/* Top Header Row of Drawer */}
        <div className="flex h-20 items-center justify-end px-8 md:px-16 flex-shrink-0">
          <button
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center gap-2 text-neutral-800 hover:text-neutral-500 transition-colors duration-300 cursor-pointer pt-6"
            aria-label="Close Menu"
          >
            <X className="h-8 w-8 stroke-[1.5]" />
          </button>
        </div>

        {/* Menu Body - Scrollable content area */}
        <div className="flex-1 overflow-y-auto px-10 md:px-20 xl:px-[120px] py-6">
          <div className="flex flex-col max-w-4xl">
            {MEGA_MENU_DATA.map((category, idx) => (
              <div
                key={idx}
                className="menu-row flex flex-col md:flex-row py-7 md:py-8 border-b border-gray-100 items-start transition-opacity duration-300"
              >
                {/* Category Title on Left */}
                <button
                  onClick={() => handleScrollTo(category.linkId)}
                  className="w-full md:w-[200px] text-left text-[16px] md:text-[17px] font-semibold tracking-wider uppercase text-neutral-900 hover:text-[#E30613] transition-colors duration-300 mb-3 md:mb-0 cursor-pointer"
                >
                  {category.title}
                </button>

                {/* Sub links on Right */}
                <div className="flex-1 flex flex-col gap-4 pl-0 md:pl-6">
                  {category.rows.map((row, rowIdx) => (
                    <div key={rowIdx} className="flex flex-wrap gap-x-8 gap-y-3">
                      {row.map((linkText, linkIdx) => (
                        <button
                          key={linkIdx}
                          onClick={() => handleScrollTo(category.linkId)}
                          className="relative text-left text-[13px] md:text-[14px] font-light text-neutral-600 hover:text-[#E30613] transition-colors duration-200 cursor-pointer pb-1 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#E30613] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-250 after:origin-left"
                        >
                          {linkText}
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
