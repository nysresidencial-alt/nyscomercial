"use client";

import { useState } from "react";
import { Header } from "@/components/sections/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrajectorySection } from "@/components/sections/TrajectorySection";
import { BusinessAreasSection } from "@/components/sections/BusinessAreasSection";
import { AssetsGallerySection } from "@/components/sections/AssetsGallerySection";
import { ClientsSection } from "@/components/sections/ClientsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";

export function LandingPageClient() {
  const [inquiryTopic, setInquiryTopic] = useState("");

  return (
    <>
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#CE1156] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:uppercase focus:tracking-[0.14em] focus:text-[#F2F1ED]"
      >
        Ir al contenido principal
      </a>

      <Header />

      <main id="contenido-principal">
        <HeroSection />
        <TrajectorySection />
        <BusinessAreasSection onSelectInquiry={setInquiryTopic} />
        <AssetsGallerySection onSelectInquiry={setInquiryTopic} />
        <ClientsSection />
        <ContactSection
          selectedTopic={inquiryTopic}
          onClearTopic={() => setInquiryTopic("")}
        />
      </main>

      <Footer />
    </>
  );
}
