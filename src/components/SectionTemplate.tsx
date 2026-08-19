"use client";

import React, { useEffect, useRef, useState } from "react";
import { SectionItem } from "@/data/sections";
import { CustomIcon } from "@/components/CustomIcons";
import { BusinessSidebar } from "@/components/BusinessSidebar";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "@/components/LenisProvider";

interface SectionTemplateProps {
  section: SectionItem;
  index: number;
}

export const SectionTemplate: React.FC<SectionTemplateProps> = ({ section, index }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const lenis = useLenis();

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, linkPath: string) => {
    if (linkPath.startsWith("/#")) {
      e.preventDefault();
      const targetId = linkPath.replace("/#", "#");
      if (lenis) {
        lenis.scrollTo(targetId, { offset: 0 });
      } else {
        const targetElement = document.querySelector(targetId);
        targetElement?.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Parallax and slow zoom on background image
      gsap.fromTo(
        bgRef.current,
        { scale: 1.1, yPercent: 5 },
        {
          scale: 1.0,
          yPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      // 2. Entrance Animation for Titles & Icons
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 60%", // Triggers when top of section enters 60% of viewport
          toggleActions: "play none none reverse",
        },
      });

      tl.fromTo(
        contentRef.current?.querySelectorAll(".animate-fade-up") || [],
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power3.out", stagger: 0.15 }
      );

      if (footerRef.current) {
        tl.fromTo(
          footerRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 1.0, ease: "power2.out" },
          "-=0.6"
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [section.id]);

  return (
    <section
      id={section.id}
      ref={containerRef}
      className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-black text-white scroll-section"
    >
      {/* Background Container with Parallax Zoom */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full overflow-hidden transition-transform duration-300"
      >
        {section.bgVideo ? (
          <video
            src={section.bgVideo}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          <div
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${section.bgImage})` }}
          />
        )}
      </div>
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Hero Page Specific Right-Side Vertical Korean Text */}
      {section.rightSideKoreanText && (
        <div className="absolute right-8 md:right-16 top-1/3 z-10 flex flex-col items-center">
          <p className="vertical-text text-sm md:text-lg font-light tracking-[0.25em] text-white/80 leading-relaxed whitespace-pre">
            {section.rightSideKoreanText}
          </p>
        </div>
      )}

      {/* Content container */}
      <div
        ref={contentRef}
        className={`relative z-10 flex w-full flex-col select-none ${
          section.isBusinessPage ? "items-start px-12 md:pl-[220px] xl:pl-[300px] text-left pr-[25%]" : "max-w-4xl items-center px-6 text-center"
        }`}
      >
        {section.isBusinessPage ? (
          <div className="flex flex-col items-start w-full max-w-3xl">
            <div className="relative mb-6 animate-fade-up">
              <span className="absolute -left-5 top-2.5 md:-left-8 md:top-4 h-2.5 w-2.5 md:h-3 md:w-3 rounded-full bg-[#E30613]" />
              <h1 className="text-4xl md:text-6xl lg:text-[72px] font-light tracking-wide text-white leading-tight md:leading-none">
                {section.title}
              </h1>
            </div>
            <div className="animate-fade-up w-12 md:w-16 h-[2px] bg-[#E30613] mb-10 md:mb-12" />
            
            {section.icons && section.icons.length > 0 && (
              <div className="animate-fade-up mb-6 opacity-90">
                <CustomIcon name={section.icons[0].iconName} size={48} />
              </div>
            )}
            
            <p className="animate-fade-up text-sm md:text-[15px] font-light tracking-wider leading-[1.8] text-white/80 whitespace-pre-line">
              {section.subtitle}
            </p>
          </div>
        ) : (
          <>
            {/* Brand Tag: Lifetime Value Creator */}
            <div className="animate-fade-up flex items-center justify-center gap-1.5 text-xs md:text-sm font-medium tracking-[0.15em] text-white/90 uppercase mb-4">
              <span>Lifetime</span>
              <span className="bg-[#E30613] px-2 py-0.5 font-semibold text-white">Value</span>
              <span>Creator</span>
            </div>

            {/* Section Main Title */}
            <h1 className="animate-fade-up text-4xl md:text-6xl font-light tracking-wide uppercase leading-tight whitespace-pre-line mb-6">
              {section.title}
            </h1>

            {/* Section Subtitle Description */}
            <p className="animate-fade-up text-sm md:text-base font-light tracking-wider leading-relaxed text-white/70 max-w-2xl whitespace-pre-line mb-12">
              {section.subtitle}
            </p>

            {/* Icons/Buttons Layout Section */}
            {section.icons && section.icons.length > 0 && (
              <div className="animate-fade-up grid grid-cols-3 md:flex md:flex-row items-center justify-center gap-6 md:gap-16">
                {section.icons.map((item, idx) => {
                  const isHeroIcons = section.id === "lotte";

                  if (isHeroIcons) {
                    // Rotated Diamond Shape style for Hero Section
                    const innerContent = (
                      <>
                        <div className="relative flex h-16 w-16 items-center justify-center transform rotate-45 border border-white/20 bg-white/5 transition-all duration-300 group-hover:border-white group-hover:bg-white/10 group-hover:scale-105 rounded-[12px]">
                          <div className="transform -rotate-45 text-white/90 group-hover:text-white transition-colors duration-300">
                            <CustomIcon name={item.iconName} size={28} />
                          </div>
                        </div>
                        <span className="mt-4 text-xs font-semibold tracking-wider text-white/80 group-hover:text-white transition-colors duration-300">
                          {item.label}
                        </span>
                      </>
                    );
                    
                    if (item.link) {
                      return (
                        <Link 
                          href={item.link} 
                          key={idx} 
                          className="flex flex-col items-center group cursor-pointer"
                          onClick={(e) => handleSmoothScroll(e, item.link!)}
                        >
                          {innerContent}
                        </Link>
                      );
                    }
                    
                    return (
                      <div key={idx} className="flex flex-col items-center group cursor-pointer">
                        {innerContent}
                      </div>
                    );
                  }

                  // Normal clean Line-Art icons for other sections
                  const normalContent = (
                    <>
                      <div className="text-white/80 group-hover:text-white group-hover:scale-110 transform transition-all duration-300 mb-3">
                        <CustomIcon name={item.iconName} size={40} />
                      </div>
                      <div className="text-[11px] md:text-xs font-medium tracking-widest text-white/80 group-hover:text-white transition-colors duration-300 uppercase">
                        <div>{item.label}</div>
                        {item.subLabel && <div className="mt-0.5">{item.subLabel}</div>}
                      </div>
                    </>
                  );

                  if (item.link) {
                    return (
                      <Link 
                        href={item.link} 
                        key={idx} 
                        className="flex flex-col items-center group cursor-pointer"
                        onClick={(e) => handleSmoothScroll(e, item.link!)}
                      >
                        {normalContent}
                      </Link>
                    );
                  }

                  return (
                    <div key={idx} className="flex flex-col items-center group cursor-pointer">
                      {normalContent}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Circular Buttons for About Section */}
            {section.aboutButtons && section.aboutButtons.length > 0 && (
              <div className="animate-fade-up grid grid-cols-2 md:flex md:flex-row items-center justify-center gap-4 md:gap-6">
                {section.aboutButtons.map((btnLabel, idx) => (
                  <button
                    key={idx}
                    className="flex h-20 w-20 md:h-24 md:w-24 items-center justify-center rounded-full bg-white/10 border border-white/10 hover:border-white/30 text-xs md:text-sm font-light text-white/90 hover:text-white hover:bg-white/15 transition-all duration-300 cursor-pointer select-none"
                  >
                    {btnLabel}
                  </button>
                ))}
              </div>
            )}

            {/* BUSINESS HOME Button specifically for Business Section */}
            {section.hasBusinessHomeButton && (
              <Link href="/business" className="animate-fade-up mt-8 border border-white/40 hover:border-white px-8 py-2 text-[11px] md:text-xs font-semibold tracking-widest uppercase text-white/80 hover:text-white bg-black/10 hover:bg-white/10 transition-all duration-300 cursor-pointer">
                Business Home
              </Link>
            )}
          </>
        )}
      </div>

      {/* Right-Side Dark Navigation Panel for Business Pages */}
      {section.isBusinessPage && section.rightPanelText && (
        section.sidebarMenu ? (
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="absolute top-0 right-0 h-full w-[25%] md:w-[22%] xl:w-[20%] bg-[#1a1c20]/95 flex flex-col items-center justify-center border-l border-white/5 hover:bg-[#15171a] transition-colors duration-300 group z-20 cursor-pointer px-4 md:px-8"
          >
            <div className="flex flex-col md:flex-row items-center gap-3 md:gap-6 opacity-70 group-hover:opacity-100 transition-opacity duration-300">
              <svg width="36" height="14" viewBox="0 0 40 16" className="stroke-white stroke-[1.0] fill-none transition-transform duration-300 group-hover:-translate-x-2 shrink-0">
                <line x1="40" y1="8" x2="2" y2="8" />
                <polyline points="8,2 2,8 8,14" />
              </svg>
              <span className="text-[10px] md:text-sm font-light tracking-widest text-white whitespace-pre-line text-center md:text-left leading-relaxed">
                {section.rightPanelText.split('/').join('/\n')}
              </span>
            </div>
          </button>
        ) : (
          <Link 
            href={section.rightPanelLink || "/#business"}
            className="absolute top-0 right-0 h-full w-[25%] md:w-[22%] xl:w-[20%] bg-[#1a1c20]/95 flex flex-col items-center justify-center border-l border-white/5 hover:bg-[#15171a] transition-colors duration-300 group z-20 cursor-pointer px-4 md:px-8"
          >
            <div className="flex flex-col md:flex-row items-center gap-3 md:gap-6 opacity-70 group-hover:opacity-100 transition-opacity duration-300">
              <svg width="36" height="14" viewBox="0 0 40 16" className="stroke-white stroke-[1.0] fill-none transition-transform duration-300 group-hover:-translate-x-2 shrink-0">
                <line x1="40" y1="8" x2="2" y2="8" />
                <polyline points="8,2 2,8 8,14" />
              </svg>
              <span className="text-[10px] md:text-sm font-light tracking-widest text-white whitespace-pre-line text-center md:text-left leading-relaxed">
                {section.rightPanelText.split('/').join('/\n')}
              </span>
            </div>
          </Link>
        )
      )}

      {/* Bottom overlay: status line on Hero, scroll arrow on others */}
      <div
        ref={footerRef}
        className="absolute bottom-6 left-0 right-0 z-10 flex flex-col items-center px-8 md:px-16"
      >
        {section.bottomStatusText ? (
          <div className="w-full flex flex-col md:flex-row justify-between items-center text-[10px] md:text-xs font-light text-white/60 tracking-wider">
            <span className="hidden md:block" />
            <span className="bg-black/40 px-3 py-1 rounded-sm border border-white/10">
              {section.bottomStatusText}
            </span>
          </div>
        ) : (
          section.hasScrollIndicator && (
            <div className="flex flex-col items-center gap-1.5 cursor-pointer text-white/50 hover:text-white transition-colors duration-300">
              <ChevronDown className="h-4 w-4 animate-bounce" />
              <span className="text-[9px] font-bold tracking-[0.2em] uppercase">Scroll</span>
            </div>
          )
        )}
      </div>

      {/* Sidebar Overlay for Business Pages */}
      {section.sidebarMenu && (
        <BusinessSidebar 
          isOpen={isSidebarOpen} 
          onClose={() => setIsSidebarOpen(false)} 
          menuItems={section.sidebarMenu} 
        />
      )}
    </section>
  );
};
