"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUpHeader, fadeUpItem } from "./revealMotion";

interface ReviewItem {
  id: string;
  name: string;
  role: string;
  rating: number;
  review: string;
  image: string;
}

const reviews: ReviewItem[] = [
  {
    id: "dr-arjun",
    name: "Dr. Arjun Sharma",
    role: "Orthopedic Surgeon · Delhi",
    rating: 5,
    review:
      "Motion Media turned my medical expertise into high-trust reels. Patient inquiries jumped 4x within two months.",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: "rohan-kapoor",
    name: "Rohan Kapoor",
    role: "Founder · Apex Audio Labs",
    rating: 5,
    review:
      "Their 4K commercial shoot and Meta Ads creatives scaled our product launch to 3.8M+ views and record ROAS.",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: "dr-ananya",
    name: "Dr. Ananya Verma",
    role: "Dermatologist · Skin Studio",
    rating: 5,
    review:
      "From scripting to studio lighting, one 3-hour shoot gave us an entire month of viral educational reels and GMB growth.",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: "kabir-mehta",
    name: "Kabir Mehta",
    role: "Director · Urban Realty",
    rating: 5,
    review:
      "Super crisp visual storytelling and consistent social media management. Easily the best creative crew we have hired.",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: "dr-vikram",
    name: "Dr. Vikram Nair",
    role: "Dental Implantologist",
    rating: 5,
    review:
      "Our clinic now ranks #1 on local Google Maps and patient trust before consultations has completely transformed.",
    image:
      "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: "meera-desai",
    name: "Meera Desai",
    role: "Co-Founder · Aura Botanics",
    rating: 5,
    review:
      "Clean editing, rapid turnaround, and ad hooks that actually convert. Our YouTube and Instagram grew faster than ever.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: "neha-chawla",
    name: "Neha Chawla",
    role: "Founder · Studio Verve",
    rating: 5,
    review:
      "Their YouTube management and thumbnail hooks doubled our average watch time within just four uploads.",
    image:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=85",
  },
  {
    id: "siddharth-rao",
    name: "Siddharth Rao",
    role: "CEO · Pulse Fitness",
    rating: 5,
    review:
      "Every reel and Meta ad creative looks straight out of a cinema production house. Lead quality improved overnight.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=85",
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
          className={`relative flex flex-row items-center gap-3.5 sm:gap-5 overflow-x-auto snap-x snap-mandatory px-[14vw] md:px-8 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))] md:scroll-pl-8 lg:scroll-pl-[max(2rem,calc((100vw-80rem)/2+2rem))] py-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${
            isDragging ? "cursor-grabbing snap-none" : "cursor-grab"
          }`}
        >
          {extendedReviews.map((item, vIdx) => {
            const isCenter = virtualIndex === vIdx;
            const setTag = Math.floor(vIdx / TOTAL);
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
                className={`group relative shrink-0 snap-center md:snap-start w-[72vw] max-w-[290px] sm:w-[295px] md:w-[305px] h-[355px] sm:h-[375px] rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col justify-end shadow-2xl ${
                  isCenter
                    ? "scale-100 opacity-100 border-[#EE1C25]/55 md:border-white/15 md:hover:border-[#EE1C25]/60"
                    : "scale-[0.94] opacity-70 md:scale-100 md:opacity-100 border-white/10 hover:border-[#EE1C25]/55"
                }`}
              >
                {/* Background Portrait Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover object-top filter brightness-[0.95] contrast-[1.04] group-hover:scale-105 transition-transform duration-700 ease-out z-0 pointer-events-none"
                />

                {/* Clean Bottom Scrim for Sharp Text Readability */}
                <div
                  className="absolute inset-0 z-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(to top, #07080E 0%, rgba(7, 8, 14, 0.92) 32%, rgba(7, 8, 14, 0.45) 54%, transparent 78%)",
                  }}
                />

                {/* Bottom Overlay: Stars, Short Review & Client Name */}
                <div className="relative z-10 p-4 sm:p-5 pt-3">
                  {/* Google Gold Rating Stars */}
                  <div className="flex items-center gap-1 mb-2">
                    {Array.from({ length: item.rating }).map((_, sIdx) => (
                      <Star
                        key={sIdx}
                        className="w-3.5 h-3.5 text-[#FBBC04] fill-[#FBBC04]"
                      />
                    ))}
                    <span className="ml-1 text-[11px] font-mono font-bold text-white/90">
                      5.0
                    </span>
                  </div>

                  {/* Short Review Quote */}
                  <p className="text-xs sm:text-[13px] text-neutral-200 font-sans font-light leading-relaxed line-clamp-3 mb-3">
                    &ldquo;{item.review}&rdquo;
                  </p>

                  {/* Client Name & Role */}
                  <div className="pt-2.5 border-t border-white/15">
                    <h3 className="font-bebas text-xl sm:text-2xl text-white uppercase tracking-wide leading-none">
                      {item.name}
                    </h3>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 mt-1 truncate">
                      {item.role}
                    </p>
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
