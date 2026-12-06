"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUpHeader, fadeUpItem } from "./revealMotion";

type BrandMarkVariant =
  | "ortho"
  | "audio"
  | "skin"
  | "realty"
  | "dental"
  | "botanics"
  | "studio"
  | "fitness";

interface ReviewItem {
  id: string;
  brand: string;
  brandTag: string;
  mark: BrandMarkVariant;
  name: string;
  role: string;
  rating: number;
  review: string;
}

const BrandLogoMark: React.FC<{ variant: BrandMarkVariant; isRed: boolean }> = ({
  variant,
  isRed,
}) => {
  const accent = isRed ? "#EE1C25" : "#6F7CE0";

  switch (variant) {
    case "ortho":
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7" aria-hidden="true">
          <rect x="13" y="5" width="6" height="22" rx="2" fill="white" />
          <rect x="5" y="13" width="22" height="6" rx="2" fill={accent} />
        </svg>
      );
    case "audio":
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7" aria-hidden="true">
          <rect x="5" y="12" width="3.5" height="8" rx="1.75" fill="white" />
          <rect x="11" y="7" width="3.5" height="18" rx="1.75" fill={accent} />
          <rect x="17.5" y="5" width="3.5" height="22" rx="1.75" fill="white" />
          <rect x="23.5" y="10" width="3.5" height="12" rx="1.75" fill={accent} />
        </svg>
      );
    case "skin":
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7" aria-hidden="true">
          <path
            d="M16 4L19.2 12.8L28 16L19.2 19.2L16 28L12.8 19.2L4 16L12.8 12.8L16 4Z"
            fill="white"
          />
          <circle cx="16" cy="16" r="3" fill={accent} />
        </svg>
      );
    case "realty":
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7" aria-hidden="true">
          <path d="M6 26V11L14 6V26H6Z" fill="white" />
          <path d="M16 26V13L26 9V26H16Z" fill={accent} />
        </svg>
      );
    case "dental":
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7" aria-hidden="true">
          <path
            d="M16 5C10.5 5 7 8.5 7 13.5C7 17.5 9 23.5 11.5 26.5C12.8 28 14.5 23 16 23C17.5 23 19.2 28 20.5 26.5C23 23.5 25 17.5 25 13.5C25 8.5 21.5 5 16 5Z"
            stroke="white"
            strokeWidth="2.2"
          />
          <circle cx="16" cy="12" r="2.5" fill={accent} />
        </svg>
      );
    case "botanics":
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7" aria-hidden="true">
          <path
            d="M16 26C16 26 7 20 7 12C7 8 10.5 5.5 16 5.5C21.5 5.5 25 8 25 12C25 20 16 26 16 26Z"
            stroke="white"
            strokeWidth="2.2"
          />
          <path d="M16 9V25" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case "studio":
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7" aria-hidden="true">
          <rect x="4" y="6" width="24" height="20" rx="5" stroke="white" strokeWidth="2.2" />
          <path d="M13 11.5L21 16L13 20.5V11.5Z" fill={accent} />
        </svg>
      );
    case "fitness":
      return (
        <svg viewBox="0 0 32 32" fill="none" className="w-7 h-7" aria-hidden="true">
          <path
            d="M4 17H9.5L13 8L18.5 24L22.5 14H28"
            stroke={accent}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="28" cy="14" r="2" fill="white" />
        </svg>
      );
  }
};

const reviews: ReviewItem[] = [
  {
    id: "dr-arjun",
    brand: "SHARMA ORTHO CLINIC",
    brandTag: "Healthcare Partner",
    mark: "ortho",
    name: "Dr. Arjun Sharma",
    role: "Orthopedic Surgeon · Delhi",
    rating: 5,
    review:
      "Motion Media turned my medical expertise into high-trust reels. Patient inquiries jumped 4x within two months.",
  },
  {
    id: "rohan-kapoor",
    brand: "APEX AUDIO LABS",
    brandTag: "Commercial Brand",
    mark: "audio",
    name: "Rohan Kapoor",
    role: "Founder · Consumer Tech",
    rating: 5,
    review:
      "Their 4K commercial shoot and Meta Ads creatives scaled our product launch to 3.8M+ views and record ROAS.",
  },
  {
    id: "dr-ananya",
    brand: "VERMA SKIN STUDIO",
    brandTag: "Dermatology Clinic",
    mark: "skin",
    name: "Dr. Ananya Verma",
    role: "Dermatologist · Aesthetics",
    rating: 5,
    review:
      "From scripting to studio lighting, one 3-hour shoot gave us an entire month of viral educational reels and GMB growth.",
  },
  {
    id: "kabir-mehta",
    brand: "URBAN REALTY GROUP",
    brandTag: "Real Estate Brand",
    mark: "realty",
    name: "Kabir Mehta",
    role: "Director · Luxury Spaces",
    rating: 5,
    review:
      "Super crisp visual storytelling and consistent social media management. Easily the best creative crew we have hired.",
  },
  {
    id: "dr-vikram",
    brand: "NAIR DENTAL CARE",
    brandTag: "Implantology Center",
    mark: "dental",
    name: "Dr. Vikram Nair",
    role: "Dental Implantologist",
    rating: 5,
    review:
      "Our clinic now ranks #1 on local Google Maps and patient trust before consultations has completely transformed.",
  },
  {
    id: "meera-desai",
    brand: "AURA BOTANICS",
    brandTag: "D2C Skincare",
    mark: "botanics",
    name: "Meera Desai",
    role: "Co-Founder · Beauty",
    rating: 5,
    review:
      "Clean editing, rapid turnaround, and ad hooks that actually convert. Our YouTube and Instagram grew faster than ever.",
  },
  {
    id: "neha-chawla",
    brand: "STUDIO VERVE",
    brandTag: "YouTube Channel",
    mark: "studio",
    name: "Neha Chawla",
    role: "Founder · Creator Studio",
    rating: 5,
    review:
      "Their YouTube management and thumbnail hooks doubled our average watch time within just four uploads.",
  },
  {
    id: "siddharth-rao",
    brand: "PULSE FITNESS CLUB",
    brandTag: "Lifestyle Brand",
    mark: "fitness",
    name: "Siddharth Rao",
    role: "CEO · Performance Gym",
    rating: 5,
    review:
      "Every reel and Meta ad creative looks straight out of a cinema production house. Lead quality improved overnight.",
  },
];

const TOTAL = reviews.length;
// Triple cloned array: [Set 0 (left buffer), Set 1 (primary middle), Set 2 (right buffer)]
const extendedReviews = [...reviews, ...reviews, ...reviews];

export const ReviewsSection: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [virtualIndex, setVirtualIndex] = useState(TOTAL);
  const [isDragging, setIsDragging] = useState(false);

  const virtualIndexRef = useRef(TOTAL);
  const isPausedRef = useRef(false);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragState = useRef({
    isDown: false,
    hasDragged: false,
    startX: 0,
    scrollLeft: 0,
  });
  const isJumpingRef = useRef(false);
  const isSmoothScrollingRef = useRef(false);
  const smoothTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Measure the exact pixel width of one full review set
  const getSetWidth = useCallback(() => {
    const first = cardRefs.current[0];
    const secondSetFirst = cardRefs.current[TOTAL];
    if (!first || !secondSetFirst) return 0;
    return secondSetFirst.offsetLeft - first.offsetLeft;
  }, []);

  // Compute scrollLeft target for any virtual index (0 .. 3*TOTAL - 1)
  const getTargetLeftForIndex = useCallback((vIdx: number) => {
    const container = trackRef.current;
    const card = cardRefs.current[vIdx];
    if (!container || !card) return 0;

    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    if (isMobile) {
      return card.offsetLeft - (container.clientWidth - card.clientWidth) / 2;
    }
    const leftPadding =
      parseFloat(getComputedStyle(container).paddingLeft) || 0;
    return card.offsetLeft - leftPadding;
  }, []);

  // Instantly jump scrollLeft without triggering visual snap glitch
  const silentJump = useCallback((newScrollLeft: number) => {
    const container = trackRef.current;
    if (!container) return;

    isJumpingRef.current = true;
    const prevSnap = container.style.scrollSnapType;
    container.style.scrollSnapType = "none";
    container.scrollLeft = newScrollLeft;
    // Force layout flush so the jump settles cleanly before restoring snap
    void container.offsetWidth;
    container.style.scrollSnapType = prevSnap;

    requestAnimationFrame(() => {
      isJumpingRef.current = false;
    });
  }, []);

  // Smoothly or instantly scroll to a virtual index
  const scrollToVirtualIndex = useCallback(
    (vIdx: number, behavior: ScrollBehavior = "smooth") => {
      const container = trackRef.current;
      if (!container) return;

      const targetLeft = getTargetLeftForIndex(vIdx);

      if (behavior === "smooth") {
        isSmoothScrollingRef.current = true;
        if (smoothTimerRef.current) clearTimeout(smoothTimerRef.current);
        smoothTimerRef.current = setTimeout(() => {
          isSmoothScrollingRef.current = false;
        }, 480);
      }

      container.scrollTo({
        left: targetLeft,
        behavior,
      });
      virtualIndexRef.current = vIdx;
      setVirtualIndex(vIdx);
    },
    [getTargetLeftForIndex]
  );

  // Initialize centered/aligned on the middle set (index = TOTAL) so both left & right overflow infinitely
  useEffect(() => {
    if (typeof window === "undefined") return;
    const raf = requestAnimationFrame(() => {
      const target = getTargetLeftForIndex(TOTAL);
      silentJump(target);
      virtualIndexRef.current = TOTAL;
      setVirtualIndex(TOTAL);
    });
    return () => {
      cancelAnimationFrame(raf);
      if (smoothTimerRef.current) clearTimeout(smoothTimerRef.current);
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, [getTargetLeftForIndex, silentJump]);

  // Auto-advance reviews infinitely every 3.2s when not hovered or touched
  useEffect(() => {
    const interval = setInterval(() => {
      if (
        isPausedRef.current ||
        dragState.current.isDown ||
        (typeof document !== "undefined" && document.hidden)
      ) {
        return;
      }

      const container = trackRef.current;
      const setWidth = getSetWidth();
      if (!container || setWidth <= 0) return;

      let baseIdx = virtualIndexRef.current;
      if (baseIdx >= TOTAL * 3 - 3) {
        silentJump(container.scrollLeft - setWidth);
        baseIdx -= TOTAL;
      }
      scrollToVirtualIndex(baseIdx + 1, "smooth");
    }, 3200);

    return () => clearInterval(interval);
  }, [getSetWidth, scrollToVirtualIndex, silentJump]);

  // Find closest card to active anchor & silently wrap if entering outer clone edges
  const handleScroll = () => {
    const container = trackRef.current;
    if (!container || isJumpingRef.current) return;

    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    const setWidth = getSetWidth();

    let closestIdx = TOTAL;
    let minDistance = Infinity;

    if (isMobile) {
      const containerCenter = container.scrollLeft + container.clientWidth / 2;
      cardRefs.current.forEach((card, idx) => {
        if (!card) return;
        const cardCenter = card.offsetLeft + card.clientWidth / 2;
        const distance = Math.abs(containerCenter - cardCenter);
        if (distance < minDistance) {
          minDistance = distance;
          closestIdx = idx;
        }
      });
    } else {
      const leftPadding =
        parseFloat(getComputedStyle(container).paddingLeft) || 0;
      const anchorX = container.scrollLeft + leftPadding;
      cardRefs.current.forEach((card, idx) => {
        if (!card) return;
        const distance = Math.abs(card.offsetLeft - anchorX);
        if (distance < minDistance) {
          minDistance = distance;
          closestIdx = idx;
        }
      });
    }

    // Silently recycle back into the middle set during swipe/drag when nearing clones' outer boundaries
    if (setWidth > 0 && !isSmoothScrollingRef.current) {
      if (closestIdx <= 2) {
        silentJump(container.scrollLeft + setWidth);
        virtualIndexRef.current = closestIdx + TOTAL;
        setVirtualIndex(closestIdx + TOTAL);
        return;
      }
      if (closestIdx >= TOTAL * 3 - 3) {
        silentJump(container.scrollLeft - setWidth);
        virtualIndexRef.current = closestIdx - TOTAL;
        setVirtualIndex(closestIdx - TOTAL);
        return;
      }
    }

    virtualIndexRef.current = closestIdx;
    setVirtualIndex(closestIdx);
  };

  // Mouse drag-to-scroll handlers for desktop
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = trackRef.current;
    if (!container) return;
    isSmoothScrollingRef.current = false;
    dragState.current = {
      isDown: true,
      hasDragged: false,
      startX: e.pageX - container.offsetLeft,
      scrollLeft: container.scrollLeft,
    };
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = trackRef.current;
    if (!dragState.current.isDown || !container) return;
    e.preventDefault();
    const x = e.pageX - container.offsetLeft;
    const delta = x - dragState.current.startX;
    if (Math.abs(delta) > 6) {
      dragState.current.hasDragged = true;
    }
    container.scrollLeft = dragState.current.scrollLeft - delta * 1.35;
  };

  const stopDragging = () => {
    dragState.current.isDown = false;
    setIsDragging(false);
  };

  const handlePrev = () => {
    const container = trackRef.current;
    const setWidth = getSetWidth();
    if (!container || setWidth <= 0) return;

    let baseIdx = virtualIndex;
    if (baseIdx <= 2) {
      silentJump(container.scrollLeft + setWidth);
      baseIdx += TOTAL;
    }
    scrollToVirtualIndex(baseIdx - 1, "smooth");
  };

  const handleNext = () => {
    const container = trackRef.current;
    const setWidth = getSetWidth();
    if (!container || setWidth <= 0) return;

    let baseIdx = virtualIndex;
    if (baseIdx >= TOTAL * 3 - 3) {
      silentJump(container.scrollLeft - setWidth);
      baseIdx -= TOTAL;
    }
    scrollToVirtualIndex(baseIdx + 1, "smooth");
  };

  const activeRealIndex = ((virtualIndex % TOTAL) + TOTAL) % TOTAL;

  const handleDotClick = (targetRealIdx: number) => {
    const container = trackRef.current;
    const setWidth = getSetWidth();
    if (!container || setWidth <= 0) return;

    // Normalize current virtual index to middle set cleanly if needed, then pick closest target
    let current = virtualIndex;
    if (current < TOTAL) {
      silentJump(container.scrollLeft + setWidth);
      current += TOTAL;
    } else if (current >= TOTAL * 2) {
      silentJump(container.scrollLeft - setWidth);
      current -= TOTAL;
    }

    const candidates = [
      targetRealIdx,
      targetRealIdx + TOTAL,
      targetRealIdx + TOTAL * 2,
    ];
    let best = targetRealIdx + TOTAL;
    let bestDist = Infinity;
    for (const c of candidates) {
      const dist = Math.abs(c - current);
      if (dist < bestDist) {
        bestDist = dist;
        best = c;
      }
    }
    scrollToVirtualIndex(best, "smooth");
  };

  return (
    <section
      id="reviews"
      className="py-20 sm:py-24 bg-[#08090E] relative overflow-hidden select-none border-t border-white/10"
    >
      {/* Subtle Studio Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-[380px] h-[380px] bg-[#EE1C25]/8 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[380px] h-[380px] bg-[#465199]/12 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header + Navigation Arrows */}
        <motion.div
          {...fadeUpHeader}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12"
        >
          <div className="text-center md:text-left max-w-2xl mx-auto md:mx-0">
            <div className="inline-flex items-center gap-2 mb-2.5">
              <span className="w-5 h-[2px] bg-[#EE1C25]" />
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#EE1C25]">
                CLIENT REVIEWS
              </span>
              <span className="w-5 h-[2px] bg-[#EE1C25]" />
            </div>

            <h2 className="font-bebas text-4xl sm:text-6xl lg:text-7xl text-white uppercase tracking-tight leading-[0.95]">
              TRUSTED BY <span className="text-[#EE1C25]">BRANDS & DOCTORS</span>
            </h2>

            <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs font-sans text-neutral-300">
              <span className="text-[#FBBC04] tracking-tight">★★★★★</span>
              <span className="font-bold text-white">4.9/5</span>
              <span className="text-neutral-400">Rated across 120+ Productions</span>
            </div>
          </div>

          {/* Desktop Slider Controls */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous review"
              className="w-11 h-11 rounded-full bg-neutral-900 hover:bg-[#EE1C25] border border-white/15 hover:border-[#EE1C25] text-white flex items-center justify-center transition-all duration-300 cursor-pointer active:scale-95 shadow-lg"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next review"
              className="w-11 h-11 rounded-full bg-neutral-900 hover:bg-[#EE1C25] border border-white/15 hover:border-[#EE1C25] text-white flex items-center justify-center transition-all duration-300 cursor-pointer active:scale-95 shadow-lg"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Horizontal X-Axis Infinite Auto-Sliding & Swipeable Carousel */}
      <motion.div
        {...fadeUpItem(1)}
        onMouseEnter={() => {
          if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
          isPausedRef.current = true;
        }}
        onMouseLeave={() => {
          isPausedRef.current = false;
        }}
        onTouchStart={() => {
          if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
          isPausedRef.current = true;
        }}
        onTouchEnd={() => {
          if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
          resumeTimerRef.current = setTimeout(() => {
            isPausedRef.current = false;
          }, 2000);
        }}
        className="relative z-10"
      >
        <div
          ref={trackRef}
          onScroll={handleScroll}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          className={`relative flex flex-row items-stretch gap-3.5 sm:gap-5 overflow-x-auto snap-x snap-mandatory px-[14vw] md:px-8 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))] md:scroll-pl-8 lg:scroll-pl-[max(2rem,calc((100vw-80rem)/2+2rem))] py-3 md:[mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${
            isDragging ? "cursor-grabbing snap-none" : "cursor-grab"
          }`}
        >
          {extendedReviews.map((item, vIdx) => {
            const isCenter = virtualIndex === vIdx;
            const setTag = Math.floor(vIdx / TOTAL);
            const isRedAccent = vIdx % 2 === 0;
            return (
              <div
                key={`${item.id}-set-${setTag}`}
                ref={(el) => {
                  cardRefs.current[vIdx] = el;
                }}
                onClick={() => {
                  if (
                    typeof window !== "undefined" &&
                    window.innerWidth < 768 &&
                    !dragState.current.hasDragged
                  ) {
                    scrollToVirtualIndex(vIdx, "smooth");
                  }
                }}
                className={`group relative shrink-0 snap-center md:snap-start w-[76vw] max-w-[310px] sm:w-[325px] md:w-[345px] min-h-[268px] sm:min-h-[282px] rounded-2xl overflow-hidden border bg-gradient-to-br from-[#131726] via-[#0B0E17] to-[#08090E] p-5 sm:p-6 transition-all duration-300 flex flex-col justify-between shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_20px_45px_rgba(0,0,0,0.45)] md:hover:-translate-y-1 ${
                  isCenter
                    ? "scale-100 opacity-100 border-[#EE1C25]/55 md:border-white/10 md:hover:border-[#EE1C25]/45"
                    : "scale-[0.94] opacity-70 md:scale-100 md:opacity-100 border-white/[0.08] hover:border-[#EE1C25]/45"
                }`}
              >
                {/* Top Accent Hairline */}
                <div
                  className={`absolute top-0 left-0 right-0 h-[2px] opacity-65 group-hover:opacity-100 transition-opacity duration-300 ${
                    isRedAccent
                      ? "bg-gradient-to-r from-[#EE1C25] via-[#EE1C25]/40 to-transparent"
                      : "bg-gradient-to-r from-[#465199] via-[#7A86D9]/50 to-transparent"
                  }`}
                />

                {/* Subtle Top-Left Studio Tint */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-80"
                  style={{
                    background: isRedAccent
                      ? "radial-gradient(180px 100px at 14% 0%, rgba(238, 28, 37, 0.12), transparent 72%)"
                      : "radial-gradient(180px 100px at 14% 0%, rgba(70, 81, 153, 0.16), transparent 72%)",
                  }}
                />

                {/* Top Brand / Clinic Logo Header */}
                <div className="relative z-10 flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    {/* Custom Vector Brand Logo Mark (No generic image box) */}
                    <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/12 flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 group-hover:border-white/25 transition-all duration-300">
                      <BrandLogoMark variant={item.mark} isRed={isRedAccent} />
                    </div>

                    {/* Brand Name & Category Pill */}
                    <div className="min-w-0">
                      <h3 className="font-bebas text-lg sm:text-xl text-white uppercase tracking-wider leading-none truncate">
                        {item.brand}
                      </h3>
                      <span className="inline-block mt-1.5 px-2 py-0.5 rounded-md bg-white/[0.05] border border-white/10 text-[9px] font-mono uppercase tracking-wider text-neutral-300 truncate max-w-full">
                        {item.brandTag}
                      </span>
                    </div>
                  </div>

                  {/* Subtle Studio Quote Mark */}
                  <Quote
                    className={`w-5 h-5 shrink-0 transition-colors duration-300 ${
                      isRedAccent
                        ? "text-[#EE1C25]/35 group-hover:text-[#EE1C25]/70"
                        : "text-[#7A86D9]/35 group-hover:text-[#7A86D9]/75"
                    }`}
                  />
                </div>

                {/* Middle: Full Uncut Client Review Copy */}
                <p className="relative z-10 text-[13px] sm:text-sm text-neutral-200/95 font-sans font-light leading-[1.6] my-4">
                  &ldquo;{item.review}&rdquo;
                </p>

                {/* Bottom: Reviewer Attribution & Google-Gold Stars */}
                <div className="relative z-10 pt-3.5 border-t border-white/10 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        isRedAccent ? "bg-[#EE1C25]" : "bg-[#465199]"
                      }`}
                    />
                    <div className="min-w-0">
                      <p className="font-sans font-semibold text-xs sm:text-[13px] text-white truncate">
                        {item.name}
                      </p>
                      <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 truncate mt-0.5">
                        {item.role}
                      </p>
                    </div>
                  </div>

                  {/* Google Gold Rating Stars */}
                  <div className="flex items-center gap-0.5 shrink-0 bg-black/40 border border-white/10 px-2.5 py-1.5 rounded-full">
                    {Array.from({ length: item.rating }).map((_, sIdx) => (
                      <Star
                        key={sIdx}
                        className="w-3 h-3 text-[#FBBC04] fill-[#FBBC04]"
                      />
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Prev/Next + Interactive Slide Dots */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous review"
            className="md:hidden w-8 h-8 rounded-full bg-neutral-900 border border-white/15 text-white flex items-center justify-center active:scale-95"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1.5">
            {reviews.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Go to review ${idx + 1}`}
                onClick={() => handleDotClick(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  activeRealIndex === idx
                    ? "w-6 bg-[#EE1C25]"
                    : "w-1.5 bg-white/25 hover:bg-white/50"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next review"
            className="md:hidden w-8 h-8 rounded-full bg-neutral-900 border border-white/15 text-white flex items-center justify-center active:scale-95"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </section>
  );
};
