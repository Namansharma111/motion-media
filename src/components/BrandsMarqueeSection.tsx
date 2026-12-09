"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { fadeUpHeader } from "./revealMotion";

interface PartnerBrand {
  id: string;
  name: string;
  category: string;
  logo: string;
  cover?: boolean;
}

const rowOneBrands: PartnerBrand[] = [
  {
    id: "rk-retina",
    name: "RK Retina Eye Care",
    category: "Healthcare · Indore",
    logo: "/images/brand-logos/Dr sumeet logo.png",
  },
  {
    id: "dr-trushaa",
    name: "Dr. Trushaa Agrawal",
    category: "Eye Health For You",
    logo: "/images/brand-logos/DR trushaa .png",
  },
  {
    id: "bone-care",
    name: "Bone Care Clinic",
    category: "Dr. Atul Agrawal",
    logo: "/images/brand-logos/dr atul logo.jpg",
    cover: true,
  },
  {
    id: "rajiv-dixit",
    name: "Rajiv Dixit Ayurved",
    category: "Multispeciality Ayurved",
    logo: "/images/brand-logos/Rajiv Dixit Ayurveda.png",
  },
  {
    id: "ca-amit-patel",
    name: "CA Amit Patel",
    category: "Tax & Finance Advisory",
    logo: "/images/brand-logos/Taxupdateswithcaamit.jpg",
    cover: true,
  },
  {
    id: "design-cell",
    name: "Design Cell, Indore",
    category: "Ar. Himanshu Dudwadkar",
    logo: "/images/brand-logos/Architecture life with Himashu and Shreya.jpg",
  },
  {
    id: "nutrimental",
    name: "Nutrimental Innovations",
    category: "Health & Nutrition",
    logo: "/images/brand-logos/Nutrimental  innovations logo_3 (1).png",
  },
  {
    id: "tedx",
    name: "TEDx",
    category: "Global Ideas Platform",
    logo: "/images/brand-logos/tedx.jpg",
  },
  {
    id: "humans-of-bombay",
    name: "Humans of Bombay",
    category: "Digital Storytelling",
    logo: "/images/brand-logos/Humans of Bombay Minimal Logo.png",
  },
  {
    id: "milaap",
    name: "Milaap",
    category: "Social Crowdfunding",
    logo: "/images/brand-logos/Milaap Heart Logo.png",
  },
];

const rowTwoBrands: PartnerBrand[] = [
  {
    id: "corteva",
    name: "Corteva Agriscience",
    category: "Global Agriscience",
    logo: "/images/brand-logos/LOG-Corteva_Logo-Corporate-Global-V1.jpg",
  },
  {
    id: "dh-secheron",
    name: "D&H Sécheron",
    category: "Complete Welding Support",
    logo: "/images/brand-logos/D&H Sécheron 60th Anniversary Logo.png",
  },
  {
    id: "dezy",
    name: "Dezy Dental",
    category: "Modern Dental Care",
    logo: "/images/brand-logos/Dezy Purple Logo on White.png",
  },
  {
    id: "betul-oil",
    name: "Betul Oil Refinery",
    category: "From Farms to Homes",
    logo: "/images/brand-logos/betul oil refinery Logo.png",
  },
  {
    id: "maan-aluminium",
    name: "Maan Aluminium Ltd",
    category: "Industrial Manufacturing",
    logo: "/images/brand-logos/maan_aluminium_limited_logo.jpg",
  },
  {
    id: "footprints",
    name: "Footprints Preschool",
    category: "Preschool & Daycare",
    logo: "/images/brand-logos/FOOTPRINTS PRESCOOL.jpg",
    cover: true,
  },
  {
    id: "cortland",
    name: "Cortland International",
    category: "Engineering Solutions",
    logo: "/images/brand-logos/CortlandIntl_RGB (1).webp",
  },
  {
    id: "tufnet",
    name: "Tufnet",
    category: "Industrial Products",
    logo: "/images/brand-logos/Logo-TUFNET.avif",
  },
  {
    id: "pickleball-united",
    name: "Pickleball United",
    category: "Sports & Community",
    logo: "/images/brand-logos/pickleball united.avif",
  },
  {
    id: "eye-health-en",
    name: "Eye Health For You",
    category: "YouTube Education",
    logo: "/images/brand-logos/eye health for you english Logo.png",
  },
];

const rowOneLoop = [...rowOneBrands, ...rowOneBrands, ...rowOneBrands];
const rowTwoLoop = [...rowTwoBrands, ...rowTwoBrands, ...rowTwoBrands];

const BrandPill: React.FC<{ item: PartnerBrand }> = ({ item }) => {
  return (
    <div className="group/pill flex items-center gap-3.5 px-4 py-2.5 sm:px-5 sm:py-3 rounded-2xl bg-[#121626]/95 hover:bg-[#181D33] border border-white/10 hover:border-[#EE1C25]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors duration-200 shrink-0 cursor-default">
      <div
        className={`w-12 h-11 sm:w-14 sm:h-12 rounded-xl bg-white border border-white/80 overflow-hidden flex items-center justify-center shrink-0 shadow-sm ${
          item.cover ? "p-0" : "p-1.5"
        }`}
      >
        <img
          src={encodeURI(item.logo)}
          alt={`${item.name} logo`}
          loading="lazy"
          className={`w-full h-full ${
            item.cover ? "object-cover object-top" : "object-contain"
          }`}
        />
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
