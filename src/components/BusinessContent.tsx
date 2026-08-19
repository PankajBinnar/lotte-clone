"use client";

import React, { useState, useEffect } from "react";
import { LenisProvider } from "@/components/LenisProvider";
import { Header } from "@/components/Header";
import { SectionNavigation } from "@/components/SectionNavigation";
import { SectionTemplate } from "@/components/SectionTemplate";
import { BUSINESS_SECTIONS_DATA } from "@/data/sections";
import { Footer } from "@/components/Footer";

export const BusinessContent: React.FC = () => {
  const [activeSection, setActiveSection] = useState("food");

  useEffect(() => {
    const sections = BUSINESS_SECTIONS_DATA.map((s) => document.getElementById(s.id));

    // IntersectionObserver to detect active sections during scrolling
    const observerOptions = {
      root: null,
      rootMargin: "-40% 0px -40% 0px", // Checks if section occupies center viewport
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  return (
    <LenisProvider>
      {/* Global Header with Logo & Language Bar */}
      <Header />

      {/* Sidebar with Navigation Bullets & Menu drawer */}
      <SectionNavigation
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        sections={BUSINESS_SECTIONS_DATA}
      />

      {/* Main content scrollable container */}
      <main className="w-full relative">
        {BUSINESS_SECTIONS_DATA.map((section, index) => (
          <SectionTemplate key={section.id} section={section} index={index} />
        ))}
        <Footer />
      </main>
    </LenisProvider>
  );
};
