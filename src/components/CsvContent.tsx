"use client";

import React, { useEffect, useRef } from "react";
import { Footer } from "@/components/Footer";
import { useLenis } from "@/components/LenisProvider";
import { CustomIcon } from "@/components/CustomIcons";
import { SectionNavigation } from "@/components/SectionNavigation";
import { Building2, Heart } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export const CsvContent: React.FC = () => {
  const lenis = useLenis();
  const topRef = useRef<HTMLDivElement>(null);
  
  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.5 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    // Reveal animations for content
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".fade-up").forEach((element: any) => {
        gsap.fromTo(
          element,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: "top 85%",
            },
          }
        );
      });
    });
    return () => ctx.revert();
  }, []);

  const categories = [
    { label: "Infants · Toddlers", icon: "csv-infants", active: true },
    { label: "Children · Adolescents", icon: "csv-children", active: false },
    { label: "Youth", icon: "csv-youth", active: false },
    { label: "A middle aged man", icon: "csv-adults", active: false },
    { label: "Etc.", icon: "csv-etc", active: false },
  ];

  return (
    <div ref={topRef} className="relative bg-white min-h-screen text-[#333]">
      <SectionNavigation hideNav={true} activeSection="" setActiveSection={() => {}} />
      
      {/* 1. Hero Banner */}
      <section className="relative h-[80vh] md:h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/csv/bg_visual_csv.gif')" }}
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col items-center text-center mt-20 px-6">
          <h1 className="text-white text-5xl md:text-7xl font-semibold mb-4 drop-shadow-md">CSV</h1>
          <h2 className="text-white text-3xl md:text-5xl font-light mb-8 drop-shadow-md">Creating Shared Value</h2>
          <div className="w-12 h-[1px] bg-white/60 mb-8" />
          <p className="text-white/90 text-sm md:text-lg lg:text-xl font-light max-w-3xl leading-relaxed mb-12">
            We have been building social infrastructure and practicing various<br className="hidden md:block" />
            sharing activities to create a world of abundance across the lifecycle.
          </p>
          <div className="flex flex-col items-center group cursor-pointer">
            <span className="text-white text-lg md:text-xl font-medium tracking-wide mb-2 group-hover:text-white/80 transition-colors">
              LOTTE CSV
            </span>
            <div className="w-8 h-[2px] bg-[#E30613] transition-all duration-300 group-hover:w-full" />
          </div>
        </div>

        {/* Hero Bottom Icons */}
        <div className="absolute bottom-0 left-0 right-0 z-10 hidden md:flex items-end justify-center w-full px-12">
          {categories.map((cat, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center justify-end pb-8 border-t border-white/20 hover:bg-black/20 transition-colors cursor-pointer h-32 group">
              <div className={`text-white mb-3 transition-transform duration-300 group-hover:-translate-y-2 ${cat.active ? 'opacity-100' : 'opacity-60'}`}>
                 <CustomIcon name={cat.icon} size={44} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Sticky Navigation Bar */}
      <nav className="sticky top-0 z-50 w-full bg-[#4a4c50] shadow-md flex justify-center h-14 md:h-16">
        <div className="w-full max-w-7xl flex h-full">
          {categories.map((cat, idx) => (
            <div 
              key={idx}
              className={`flex-1 flex items-center justify-center text-xs md:text-sm lg:text-base transition-colors cursor-pointer border-r border-white/10 last:border-r-0
                ${cat.active ? 'text-white font-medium bg-black/10' : 'text-white/70 hover:text-white hover:bg-black/5'}
              `}
            >
              {cat.label}
            </div>
          ))}
        </div>
      </nav>

      {/* 3. Sub-Navigation Tabs */}
      <div className="w-full bg-[#f8f8f8] border-b border-gray-200">
        <div className="max-w-5xl mx-auto flex h-16 md:h-20">
          <div className="flex-1 flex items-center justify-center border-r border-gray-200 relative cursor-pointer group">
            <span className="text-[#333] font-medium text-sm md:text-base">Life Sprout</span>
            <div className="absolute bottom-0 left-10 right-10 h-[2px] bg-[#E30613]" />
          </div>
          <div className="flex-1 flex items-center justify-center cursor-pointer group hover:bg-gray-100 transition-colors">
            <span className="text-gray-500 group-hover:text-gray-800 text-sm md:text-base">Affiliates CSV</span>
          </div>
        </div>
      </div>

      {/* 4. Main Content Area */}
      <main className="w-full max-w-5xl mx-auto px-6 py-24 md:py-32 flex flex-col items-center text-center">
        
        {/* Title */}
        <div className="fade-up flex flex-col items-center mb-24">
          <h3 className="text-3xl md:text-4xl lg:text-[42px] font-medium text-[#111] tracking-tight mb-8">
            Project for encouraging childbirth in rural areas
          </h3>
          <div className="w-10 h-[2px] bg-[#E30613]" />
        </div>

        {/* Circular Icons */}
        <div className="fade-up flex flex-col md:flex-row items-start justify-center gap-12 md:gap-24 mb-32">
          {/* Partner Organization */}
          <div className="flex flex-col items-center">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border border-[#E30613] flex items-center justify-center mb-6">
              <Building2 className="w-12 h-12 md:w-16 md:h-16 text-[#E30613] stroke-[1.5]" />
            </div>
            <h4 className="text-[#E30613] text-lg md:text-xl font-medium mb-4">Partner<br/>organizations</h4>
            <span className="text-[#333] text-sm md:text-base">The Salvation Army</span>
          </div>

          {/* Beneficiary */}
          <div className="flex flex-col items-center">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border border-[#E30613] flex items-center justify-center mb-6">
              <div className="flex flex-col items-center text-[#E30613]">
                <Heart className="w-6 h-6 md:w-8 md:h-8 mb-1 stroke-[2]" />
                <div className="flex gap-1">
                  <div className="w-4 h-4 rounded-full border-2 border-[#E30613]" />
                  <div className="w-5 h-5 rounded-full border-2 border-[#E30613]" />
                  <div className="w-4 h-4 rounded-full border-2 border-[#E30613]" />
                </div>
              </div>
            </div>
            <h4 className="text-[#E30613] text-lg md:text-xl font-medium mb-4">Beneficiary</h4>
            <span className="text-[#333] text-sm md:text-base">Cumulative 300 households</span>
          </div>
        </div>

        {/* Image */}
        <div className="fade-up w-full max-w-4xl mb-16 shadow-lg">
          <img 
            src="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1920&auto=format&fit=crop" 
            alt="Life Sprout Kit Distribution"
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Text Descriptions */}
        <div className="fade-up flex flex-col gap-8 max-w-4xl text-[#444] text-[15px] md:text-[17px] leading-[1.8] font-light text-center px-4 md:px-0">
          <p>
            In October 2024, Lotte Group delivered the 'Life Sprout' birth kits to Gyeongsang Province to solve the problem of low birth rates and population decline.
          </p>
          <p>
            The 'Life Sprout' birth kit consists of essential items for pregnancy and postpartum care, including health supplements, snacks for expectant mothers, and maternity and baby care products. Through the Salvation Army, we distributed kits worth a total of 60 million KRW to 300 rural households (including families expecting a child) to support healthy childbirth and parenting in local communities.
          </p>
        </div>

      </main>

      {/* 5. TOP Button */}
      <button 
        onClick={scrollToTop}
        className="fixed bottom-24 right-8 z-50 bg-[#E30613] hover:bg-[#c20511] text-white text-xs font-medium tracking-widest px-4 py-4 transition-colors duration-300 flex items-center justify-center shadow-md"
        aria-label="Scroll to Top"
      >
        TOP
      </button>

      {/* Footer */}
      <Footer />
    </div>
  );
};
