"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { CinematicHeroSection } from "@/components/CinematicHeroSection";
import { ScrollExpandVideo } from "@/components/ScrollExpandVideo";
import { MarqueeTicker } from "@/components/MarqueeTicker";
import { ServicesGrid } from "@/components/ServicesGrid";
import GsapHorizontalScroll from "@/components/GsapHorizontalScroll";
import { BrandsMarqueeSection } from "@/components/BrandsMarqueeSection";
import { TeamOrbitSection } from "@/components/TeamOrbitSection";
import { FAQSection } from "@/components/FAQSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { ProjectBriefSection } from "@/components/ProjectBriefSection";
import { Footer } from "@/components/Footer";
import { ShowreelModal } from "@/components/ShowreelModal";
import { ProjectBriefModal } from "@/components/ProjectBriefModal";
import { SmoothScroll } from "@/components/SmoothScroll";

export default function Home() {
  const [reelOpen, setReelOpen] = useState(false);
  const [briefOpen, setBriefOpen] = useState(false);
  const [briefDetails, setBriefDetails] = useState("");
  const [briefBgImage, setBriefBgImage] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);

  const handleOpenBrief = (bgImage?: string) => {
    setBriefDetails("");
    setBriefBgImage(bgImage ?? null);
    setBriefOpen(true);
  };

  return (
    <SmoothScroll>
      <main className="min-h-screen bg-[#08090E] text-slate-100 selection:bg-[#EE1C25] selection:text-white relative font-sans overflow-x-hidden">
        {/* Top Navbar */}
        <Navbar
          onOpenBrief={() => handleOpenBrief()}
          onOpenReel={() => setReelOpen(true)}
          isMuted={isMuted}
          onToggleMute={() => setIsMuted(!isMuted)}
        />

        {/* Cinematic Hero Section */}
        <CinematicHeroSection
          onOpenReel={() => setReelOpen(true)}
          onOpenBrief={() => handleOpenBrief()}
        />

        {/* Scroll-Expanding Fullscreen Cinematic Video */}
        <ScrollExpandVideo />

        {/* Infinite Kinetic Text Ticker */}
        <MarqueeTicker />

        {/* Expertise & Services Grid */}
        <ServicesGrid
          onOpenBrief={(bgImage) => handleOpenBrief(bgImage)}
        />

        {/* GSAP Horizontal Scrolling Section */}
        <GsapHorizontalScroll
          onOpenReel={() => setReelOpen(true)}
          onOpenBrief={() => handleOpenBrief()}
        />

        {/* Client Reviews Carousel */}
        <ReviewsSection />

        {/* Continuous Opposing-Motion Partner Brands Marquee */}
        <BrandsMarqueeSection />

        {/* Interactive Rotating 5-Member Crew Orbit */}
        <TeamOrbitSection />

        {/* FAQ Section */}
        <FAQSection />

        {/* Project Brief Contact Form Section */}
        <ProjectBriefSection />

        {/* Footer */}
        <Footer />

        {/* Interactive Modals */}
        <ShowreelModal isOpen={reelOpen} onClose={() => setReelOpen(false)} />
        
        <ProjectBriefModal
          isOpen={briefOpen}
          onClose={() => {
            setBriefOpen(false);
            setBriefBgImage(null);
          }}
          initialDetails={briefDetails}
          bgImage={briefBgImage}
        />
      </main>
    </SmoothScroll>
  );
}
