"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Stethoscope,
  Headphones,
  Building2,
  Sparkles,
  Flame,
  Play,
  ShieldCheck,
  Leaf,
  Award,
  Camera,
  Mic,
  Activity,
} from "lucide-react";
import { motion } from "framer-motion";
import { fadeUpHeader } from "./revealMotion";

interface PartnerBrand {
  id: string;
  name: string;
  category: string;
  monogram?: string;
  icon?: React.ComponentType<{ className?: string }>;
  tileClass: string;
  iconColorClass: string;
}

const rowOneBrands: PartnerBrand[] = [
  {
    id: "apex-audio",
    name: "Apex Audio Labs",
    category: "Consumer Tech",
    icon: Headphones,
    tileClass: "bg-white border-white/80",
    iconColorClass: "text-[#08090E]",
  },
  {
    id: "sharma-ortho",
    name: "Sharma Ortho Clinic",
    category: "Healthcare",
    icon: Stethoscope,
    tileClass: "bg-[#EE1C25] border-[#EE1C25]",
    iconColorClass: "text-white",
  },
  {
    id: "aura-botanics",
    name: "Aura Botanics",
    category: "D2C Skincare",
    monogram: "AB",
    tileClass: "bg-[#465199] border-[#5966B8]",
    iconColorClass: "text-white",
  },
  {
    id: "urban-realty",
    name: "Urban Realty",
    category: "Real Estate",
    icon: Building2,
    tileClass: "bg-white border-white/80",
    iconColorClass: "text-[#465199]",
  },
  {
    id: "verma-skin",
    name: "Verma Skin Studio",
    category: "Dermatology",
    icon: Sparkles,
    tileClass: "bg-[#15192B] border-white/20",
    iconColorClass: "text-[#EE1C25]",
  },
  {
    id: "pulse-fitness",
    name: "Pulse Fitness",
    category: "Lifestyle",
    icon: Flame,
    tileClass: "bg-[#EE1C25] border-[#EE1C25]",
    iconColorClass: "text-white",
  },
  {
    id: "studio-verve",
    name: "Studio Verve",
    category: "Creator Network",
    icon: Play,
    tileClass: "bg-white border-white/80",
    iconColorClass: "text-[#EE1C25]",
  },
];

const rowTwoBrands: PartnerBrand[] = [
  {
    id: "nair-dental",
    name: "Nair Dental Care",
    category: "Implantology",
    icon: ShieldCheck,
    tileClass: "bg-white border-white/80",
    iconColorClass: "text-[#465199]",
  },
  {
    id: "neo-fuel",
    name: "Neo-Fuel Energy",
    category: "D2C Beverage",
    monogram: "NF",
    tileClass: "bg-[#EE1C25] border-[#EE1C25]",
    iconColorClass: "text-white",
  },
  {
    id: "aero-horology",
    name: "Aero Horology",
    category: "Luxury Retail",
    icon: Award,
    tileClass: "bg-[#15192B] border-white/20",
    iconColorClass: "text-white",
  },
  {
    id: "medcore",
    name: "MedCore Labs",
    category: "Diagnostics",
    icon: Activity,
    tileClass: "bg-[#465199] border-[#5966B8]",
    iconColorClass: "text-white",
  },
  {
    id: "vastra-atelier",
    name: "Vastra Atelier",
    category: "Fashion House",
    icon: Camera,
    tileClass: "bg-white border-white/80",
    iconColorClass: "text-[#08090E]",
  },
  {
    id: "kiran-eye",
    name: "Kiran Eye Care",
    category: "Healthcare",
    icon: Leaf,
    tileClass: "bg-[#465199] border-[#5966B8]",
    iconColorClass: "text-white",
  },
  {
    id: "founders-uncut",
    name: "Founders Uncut",
    category: "Podcast Studio",
    icon: Mic,
    tileClass: "bg-white border-white/80",
    iconColorClass: "text-[#EE1C25]",
  },
];

const rowOneLoop = [...rowOneBrands, ...rowOneBrands, ...rowOneBrands];
const rowTwoLoop = [...rowTwoBrands, ...rowTwoBrands, ...rowTwoBrands];

const BrandPill: React.FC<{ item: PartnerBrand }> = ({ item }) => {
  const Icon = item.icon;
  return (
    <div className="group/pill flex items-center gap-3.5 px-4 py-2.5 sm:px-5 sm:py-3 rounded-2xl bg-[#121626]/95 hover:bg-[#181D33] border border-white/10 hover:border-[#EE1C25]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors duration-200 shrink-0 cursor-default">
      <div
        className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl border flex items-center justify-center shrink-0 shadow-sm ${item.tileClass}`}
      >
        {item.monogram ? (
          <span
            className={`font-bebas text-lg sm:text-xl tracking-wider leading-none ${item.iconColorClass}`}
          >
            {item.monogram}
          </span>
        ) : Icon ? (
          <Icon className={`w-5 h-5 ${item.iconColorClass}`} />
        ) : null}
      </div>

      <div className="pr-1">
        <p className="font-sans font-semibold text-sm sm:text-[15px] text-white whitespace-nowrap leading-tight">
          {item.name}
        </p>
        <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 group-hover/pill:text-neutral-300 whitespace-nowrap mt-0.5">
          {item.category}
        </p>
      </div>
    </div>
  );
};

export const BrandsMarqueeSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const rowOneRef = useRef<HTMLDivElement | null>(null);
  const rowTwoRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia(sectionRef);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (!sectionRef.current || !rowOneRef.current || !rowTwoRef.current) {
        return;
      }

      // Scroll-driven opposing horizontal glide synced with Lenis + ScrollTrigger
      const tracks = [
        { el: rowOneRef.current, fromX: -6, toX: -34 },
        { el: rowTwoRef.current, fromX: -34, toX: -6 },
      ];

      tracks.forEach(({ el, fromX, toX }) => {
        gsap.fromTo(
          el,
          { xPercent: fromX },
          {
            xPercent: toX,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.75,
              invalidateOnRefresh: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="partners"
      className="py-16 sm:py-20 bg-gradient-to-b from-[#090B14] via-[#0D1120] to-[#08090E] relative overflow-hidden select-none border-t border-white/10"
    >
      {/* Zero-Cost Radial Studio Glows (No heavy GPU blur filter) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(620px 260px at 50% 52%, rgba(70, 81, 153, 0.16), transparent 72%), radial-gradient(380px 180px at 32% 15%, rgba(238, 28, 37, 0.08), transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Unique Studio Header */}
        <motion.div
          {...fadeUpHeader}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-2.5">
            <span className="w-5 h-[2px] bg-[#EE1C25]" />
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#EE1C25]">
              CREATIVE PARTNERSHIPS
            </span>
            <span className="w-5 h-[2px] bg-[#EE1C25]" />
          </div>

          <h2 className="font-bebas text-4xl sm:text-6xl lg:text-7xl text-white uppercase tracking-tight leading-[0.95]">
            POWERING GROWTH FOR{" "}
            <span className="text-[#EE1C25]">LEADING BRANDS</span>
          </h2>

          <p className="mt-3 text-neutral-400 font-sans text-sm sm:text-base font-light leading-relaxed max-w-2xl mx-auto">
            Collaborating with visionary founders, top clinics, and consumer brands across India to turn visual storytelling into market leadership.
          </p>
        </motion.div>
      </div>

      {/* Dual Opposing Scroll-Driven Motion Rows */}
      <div className="relative z-10 space-y-4 sm:space-y-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        {/* Row 1: Glides Left on Scroll Down */}
        <div className="brands-track w-full overflow-hidden py-1">
          <div
            ref={rowOneRef}
            className="flex w-max items-center gap-4 sm:gap-5 pr-4 sm:pr-5 will-change-transform"
          >
            {rowOneLoop.map((brand, idx) => (
              <BrandPill key={`r1-${idx}-${brand.id}`} item={brand} />
            ))}
          </div>
        </div>

        {/* Row 2: Glides Right on Scroll Down */}
        <div className="brands-track w-full overflow-hidden py-1">
          <div
            ref={rowTwoRef}
            className="flex w-max items-center gap-4 sm:gap-5 pr-4 sm:pr-5 will-change-transform"
          >
            {rowTwoLoop.map((brand, idx) => (
              <BrandPill key={`r2-${idx}-${brand.id}`} item={brand} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
