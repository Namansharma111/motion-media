"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUpHeader, fadeUpItem } from "./revealMotion";

interface FAQItem {
  num: string;
  category: string;
  q: string;
  a: string;
}

const faqs: FAQItem[] = [
  {
    num: "01",
    category: "TURNAROUND",
    q: "What is the typical turnaround time for a shoot or video project?",
    a: "Our standard delivery is 3 to 5 business days for commercial videos, doctor authority reels, and product shoots. An express 48-hour priority rush option is also available for tight launch deadlines.",
  },
  {
    num: "02",
    category: "PERSONAL BRANDING",
    q: "How do Doctors & Executive Personal Branding sessions work?",
    a: "We handle topic research, hook scripting, on-location or studio 4K filming, teleprompter support, and authority editing—allowing you to batch-record an entire month of content in one 3-hour session.",
  },
  {
    num: "03",
    category: "YOUTUBE",
    q: "How do you optimize YouTube channels for high retention and views?",
    a: "We engineer pacing with strong first-5-second retention hooks, kinetic motion callouts, sound design, high-CTR custom thumbnails, and complete YouTube SEO packaging across long-form and Shorts.",
  },
  {
    num: "04",
    category: "META ADS",
    q: "Do you handle both Meta Ads creatives and performance scaling?",
    a: "Yes. From scripting and shooting scroll-stopping ad hooks to creative A/B testing, retargeting funnels, and daily ROAS optimization, our team manages both production and paid performance.",
  },
  {
    num: "05",
    category: "GROWTH & GMB",
    q: "What is included in Social Media & GMB Management?",
    a: "We manage full monthly content calendars, viral Reels editing, consistent posting across Instagram & LinkedIn, and Google My Business optimization to rank higher in local Map Packs and drive inbound calls.",
  },
  {
    num: "06",
    category: "DELIVERABLES",
    q: "What formats do you deliver and what is your revision policy?",
    a: "We export crisp 4K masters in 16:9 (YouTube & Web), 9:16 (Reels & Shorts), and 1:1 formats. Every project includes 2 full rounds of free revisions covering pacing, color grading, and motion graphics.",
  },
];

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const leftColumn = faqs.slice(0, 3);
  const rightColumn = faqs.slice(3, 6);

  const renderCard = (faq: FAQItem, idx: number) => {
    const isOpen = openIndex === idx;
    return (
      <motion.div
        key={faq.num}
        {...fadeUpItem(idx % 3)}
        className={`rounded-2xl border transition-[background-color,border-color,box-shadow] duration-300 overflow-hidden ${
          isOpen
            ? "bg-white border-[#EE1C25]/40 shadow-xl shadow-slate-900/5"
            : "bg-[#F8FAFC] border-slate-200/90 hover:border-slate-300 hover:bg-white shadow-xs"
        }`}
      >
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={() => setOpenIndex(isOpen ? null : idx)}
          className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 cursor-pointer group"
        >
          <div>
            <span className="block text-[10px] font-mono font-bold tracking-[0.18em] uppercase text-[#465199] mb-1">
              {faq.category}
            </span>
            <span
              className={`block font-sans font-semibold text-base sm:text-[17px] leading-snug transition-colors ${
                isOpen
                  ? "text-slate-950"
                  : "text-slate-800 group-hover:text-slate-950"
              }`}
            >
              {faq.q}
            </span>
          </div>

          <span
            className={`mt-1 w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-all duration-300 ${
              isOpen
                ? "bg-[#EE1C25] border-[#EE1C25] text-white rotate-180"
                : "bg-white border-slate-200 text-slate-500 group-hover:border-slate-300 group-hover:text-slate-900"
            }`}
          >
            {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          </span>
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-slate-600 font-sans text-sm leading-relaxed border-t border-slate-100 pt-3.5">
                {faq.a}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    );
  };

  return (
    <section
      id="faq"
      className="py-20 sm:py-24 bg-[#FFFFFF] relative border-t border-slate-200 overflow-hidden select-none"
    >
      {/* Subtle Studio Corner Accents */}
      <div className="absolute top-0 right-1/4 w-[420px] h-[260px] bg-[#EE1C25]/[0.03] blur-[110px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[420px] h-[260px] bg-[#465199]/[0.04] blur-[110px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          {...fadeUpHeader}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-14"
        >
          <div className="flex items-center justify-center gap-2 mb-2.5">
            <span className="w-5 h-[2px] bg-[#EE1C25]" />
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#EE1C25]">
              STUDIO INSIGHTS & FAQ
            </span>
            <span className="w-5 h-[2px] bg-[#EE1C25]" />
          </div>

          <h2 className="font-bebas text-4xl sm:text-6xl lg:text-7xl text-slate-950 uppercase tracking-tight leading-[0.95]">
            EVERYTHING YOU NEED TO <span className="text-[#EE1C25]">KNOW</span>
          </h2>

          <p className="mt-3 text-slate-600 font-sans text-sm sm:text-base font-normal leading-relaxed max-w-2xl mx-auto">
            Quick answers on shoot workflows, personal branding, YouTube growth, Meta Ads scaling, and production deliverables.
          </p>
        </motion.div>

        {/* 2-Column on Desktop, Single Column on Mobile (6 Total FAQs) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6 items-start">
          <div className="flex flex-col gap-4 lg:gap-5">
            {leftColumn.map((faq, i) => renderCard(faq, i))}
          </div>

          <div className="flex flex-col gap-4 lg:gap-5">
            {rightColumn.map((faq, i) => renderCard(faq, i + 3))}
          </div>
        </div>
      </div>
    </section>
  );
};
