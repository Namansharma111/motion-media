"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUpHeader, fadeUpItem } from "./revealMotion";

interface ReviewItem {
  id: string;
  brand: string;
  brandTag: string;
  logo?: string;
  logoCover?: boolean;
  name: string;
  role: string;
  rating: number;
  review: string;
}

const reviews: ReviewItem[] = [
  {
    id: "dr-sumeet-agrawal",
    brand: "RK RETINA EYE CARE",
    brandTag: "Eye Care · Indore",
    logo: "/images/brand-logos/Dr sumeet logo.png",
    name: "Dr. Sumeet Agrawal",
    role: "RK Retina Eye Care Centre · Indore",
    rating: 5,
    review:
      "Motion Media has helped us build a consistent presence for our eye-care content on YouTube. From planning topics and scripting to production, editing, thumbnails, and publishing, the team understands how to present complex medical information in a clear and engaging way. Their organised approach has made our content workflow smoother.",
  },
  {
    id: "dr-trushaa-agrawal",
    brand: "DR. TRUSHAA AGRAWAL",
    brandTag: "Eye Health For You",
    logo: "/images/brand-logos/DR trushaa .png",
    name: "Dr. Trushaa Agrawal",
    role: "Eye Health Specialist",
    rating: 5,
    review:
      "The Motion Media team brings a thoughtful approach to healthcare content. They understand the importance of communicating eye-health information clearly and professionally. Their support with content ideas, video editing, thumbnails, and YouTube publishing has helped us maintain consistency across our digital platforms.",
  },
  {
    id: "dr-atul-agrawal",
    brand: "BONE CARE CLINIC",
    brandTag: "Orthopedic Care",
    logo: "/images/brand-logos/dr atul logo.jpg",
    logoCover: true,
    name: "Dr. Atul Agrawal",
    role: "Bone Care Clinic",
    rating: 5,
    review:
      "Working with Motion Media has made our video-content process more structured. The team supports us with topic planning, scripting, shooting coordination, editing, and presentation. They make an effort to understand the subject before turning it into content that patients can easily follow.",
  },
  {
    id: "dr-rajeshwar-singh",
    brand: "EKDANT ENDODONTICS",
    brandTag: "Dental Specialists",
    name: "Dr. Rajeshwar Singh",
    role: "Ekdant Endodontics",
    rating: 5,
    review:
      "Motion Media understands how to shape professional knowledge into informative video content. Their team has been supportive with planning, creative direction, editing, and maintaining a consistent content schedule. The process is professional, collaborative, and focused on clear communication.",
  },
  {
    id: "ca-amit-patel",
    brand: "TAX UPDATES WITH CA AMIT",
    brandTag: "Tax & Finance Advisory",
    logo: "/images/brand-logos/Taxupdateswithcaamit.jpg",
    logoCover: true,
    name: "CA Amit Patel",
    role: "Chartered Accountant",
    rating: 5,
    review:
      "The team at Motion Media is professional and dependable. They take time to understand the subject and the communication goals before developing content. Their planning and execution support has helped make our digital content more organised and consistent.",
  },
  {
    id: "ar-himanshu-dudwadkar",
    brand: "DESIGN CELL, INDORE",
    brandTag: "Architecture & Design",
    logo: "/images/brand-logos/Architecture life with Himashu and Shreya.jpg",
    name: "Ar. Himanshu Dudwadkar",
    role: "Design Cell · Indore",
    rating: 5,
    review:
      "Motion Media brings creativity and structure to the content process. The team understands how to present design-related ideas visually and works collaboratively from planning through final delivery. Their professional approach and attention to detail make the experience smooth.",
  },
  {
    id: "rajiv-dixit-ayurved",
    brand: "RAJIV DIXIT AYURVED",
    brandTag: "Multispeciality Ayurved",
    logo: "/images/brand-logos/Rajiv Dixit Ayurveda.png",
    name: "Rajiv Dixit Ayurved",
    role: "Multispeciality Ayurveda",
    rating: 5,
    review:
      "Motion Media has supported our digital communication with planned healthcare content and a consistent publishing approach. The team works on understanding our services and audience before developing ideas, creatives, and videos. Their coordination helps keep our online communication organised.",
  },
  {
    id: "aditya-maheshwari",
    brand: "NUTRIMENTAL INNOVATIONS",
    brandTag: "Health & Nutrition",
    logo: "/images/brand-logos/Nutrimental  innovations logo_3 (1).png",
    name: "Aditya Maheshwari",
    role: "Nutrimental Innovations",
    rating: 5,
    review:
      "Excellent work with timeline. Professional approach in work and personal touch with client.",
  },
  {
    id: "hemlata-jadon",
    brand: "HEMLATA JADON",
    brandTag: "Product Brand Partner",
    name: "Hemlata Jadon",
    role: "Brand Partner",
    rating: 5,
    review:
      "Motion Media helped us create engaging product videos that perfectly highlight the features and benefits. Their team is creative, skilled, and truly cares about delivering the best content. Highly recommended.",
  },
  {
    id: "amit-bilotiya",
    brand: "AMIT BILOTIYA",
    brandTag: "Brand Partner · Indore",
    name: "Amit Bilotiya",
    role: "Product Partner · Indore",
    rating: 5,
    review:
      "Motion Media’s work is top-notch in Indore. Their creativity and expertise helped bring our product to life.",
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
              <span className="text-neutral-400">Rated across 5,000+ Productions</span>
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
                className={`group relative shrink-0 snap-center md:snap-start w-[82vw] max-w-[330px] sm:w-[350px] md:w-[375px] min-h-[305px] sm:min-h-[325px] rounded-2xl overflow-hidden border bg-gradient-to-br from-[#131726] via-[#0B0E17] to-[#08090E] p-5 sm:p-6 transition-all duration-300 flex flex-col justify-between shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_20px_45px_rgba(0,0,0,0.45)] md:hover:-translate-y-1 ${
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
                    {/* Matched Brand Logo (Omitted cleanly if logo file is not supplied yet) */}
                    {item.logo && (
                      <div
                        className={`w-12 h-11 rounded-xl bg-white border border-white/80 overflow-hidden flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform duration-300 ${
                          item.logoCover ? "p-0" : "p-1"
                        }`}
                      >
                        <img
                          src={encodeURI(item.logo)}
                          alt={`${item.brand} logo`}
                          loading="lazy"
                          className={`w-full h-full ${
                            item.logoCover ? "object-cover object-top" : "object-contain"
                          }`}
                        />
                      </div>
                    )}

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
