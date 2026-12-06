"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  animate,
  motion,
  useInView,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  Camera,
  CheckCircle2,
  Compass,
  Film,
  Flame,
  Layers,
  MapPin,
  Quote,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Video,
} from "lucide-react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ProjectBriefModal } from "./ProjectBriefModal";
import { SmoothScroll } from "./SmoothScroll";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { InstagramIcon } from "./InstagramIcon";
import { fadeUpHeader, fadeUpItem } from "./revealMotion";

interface StatItem {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
  accent: "red" | "blue";
  icon: React.ComponentType<{ className?: string }>;
}

const impactStats: StatItem[] = [
  {
    value: 5,
    suffix: "+",
    label: "Years of Experience",
    sublabel: "Commercial production, digital direction & creator growth",
    accent: "red",
    icon: Award,
  },
  {
    value: 120,
    suffix: "+",
    label: "Clients Served",
    sublabel: "Leading doctors, clinics, real estate & D2C brands",
    accent: "blue",
    icon: Users,
  },
  {
    value: 50,
    suffix: "M+",
    label: "Views Generated",
    sublabel: "High-retention reels, YouTube channels & ad funnels",
    accent: "red",
    icon: TrendingUp,
  },
  {
    value: 1500,
    suffix: "+",
    label: "Productions Delivered",
    sublabel: "4K studio films, podcasts, thumbnails & ad creatives",
    accent: "blue",
    icon: Film,
  },
];

interface JourneyMilestone {
  year: string;
  step: string;
  title: string;
  subtitle: string;
  description: string;
  highlight: string;
  accent: "red" | "blue";
  icon: React.ComponentType<{ className?: string }>;
}

const originMilestones: JourneyMilestone[] = [
  {
    year: "2020",
    step: "CHAPTER 01",
    title: "ONE CAMERA. BIG CONVICTION.",
    subtitle: "Where Motion Media Started",
    description:
      "Born in Indore inside a compact editing desk with a single cinema rig, a lighting kit, and an obsession with frame-by-frame pacing. We started by helping local founders stand out on camera without sounding scripted.",
    highlight: "Founded in Indore",
    accent: "red",
    icon: Camera,
  },
  {
    year: "2021–2022",
    step: "CHAPTER 02",
    title: "FROM SHOOTS TO FULL GROWTH ENGINES",
    subtitle: "Cracking Retention & YouTube Systems",
    description:
      "We realized clean 4K footage alone wasn't enough — brands needed hooks, narrative structure, thumbnail psychology, and consistent distribution. We built end-to-end YouTube and short-form content pipelines.",
    highlight: "Full-Stack Content Lab",
    accent: "blue",
    icon: Video,
  },
  {
    year: "2023",
    step: "CHAPTER 03",
    title: "DOCTOR AUTHORITY & CLINIC SCALE",
    subtitle: "Turning Expertise Into Patient Trust",
    description:
      "Doctors and medical specialists had deep clinical mastery but lacked camera presence. We crafted a dedicated doctor personal branding and GMB visibility system that built instant patient trust before consultation.",
    highlight: "Healthcare Vertical",
    accent: "red",
    icon: Sparkles,
  },
  {
    year: "2024–NOW",
    step: "CHAPTER 04",
    title: "CREATIVE + PERFORMANCE POWERHOUSE",
    subtitle: "120+ Brands & Doctors Nationwide",
    description:
      "Today, Motion Media operates as a tight, specialized crew uniting Creative Direction, Editing, Social Strategy, Videography, and Performance Meta Ads — engineered to turn attention into compounding revenue.",
    highlight: "120+ Partners Served",
    accent: "blue",
    icon: Flame,
  },
];

const studioPillars = [
  {
    num: "01",
    title: "STRATEGY BEFORE RECORD",
    desc: "Every shoot starts with positioning, audience hooks, and conversion goals — never random B-roll without purpose.",
    accent: "text-[#EE1C25]",
  },
  {
    num: "02",
    title: "CINEMA-GRADE EXECUTION",
    desc: "Precision lighting, studio sound design, dynamic color grading, and razor-sharp pacing tailored to modern feeds.",
    accent: "text-[#7A86D9]",
  },
  {
    num: "03",
    title: "BUILT FOR REAL ROI",
    desc: "Whether it's patient bookings for clinics or high-ROAS Meta funnels for D2C brands, every creative earns its keep.",
    accent: "text-[#EE1C25]",
  },
];

const AnimatedCounter: React.FC<{ value: number; suffix: string }> = ({
  value,
  suffix,
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.5,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
};

export const AboutPageClient: React.FC = () => {
  const [briefOpen, setBriefOpen] = useState(false);

  return (
    <SmoothScroll>
      <main className="min-h-screen bg-[#08090E] text-slate-100 selection:bg-[#EE1C25] selection:text-white relative font-sans overflow-x-hidden">
        <Navbar onOpenBrief={() => setBriefOpen(true)} />

        {/* 1. CINEMATIC HERO BANNER */}
        <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 bg-[#08090E] overflow-hidden border-b border-white/10">
          {/* Subtle Monochrome Grid */}
          <div
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Hero Content */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-7"
              >
                {/* Breadcrumb / Back pill */}
                <div className="flex flex-wrap items-center gap-3 mb-6">
                  <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/12 text-xs font-mono uppercase tracking-wider text-neutral-300 hover:text-white transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 text-[#EE1C25]" />
                    <span>Back to Studio</span>
                  </Link>
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EE1C25]/10 border border-[#EE1C25]/30 text-[11px] font-mono font-bold uppercase tracking-widest text-[#EE1C25]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#EE1C25] animate-pulse" />
                    <span>ABOUT MOTION MEDIA • EST. 2020</span>
                  </div>
                </div>

                <h1 className="font-bebas text-5xl sm:text-7xl lg:text-[82px] text-white uppercase tracking-tight leading-[0.92]">
                  TURNING STORIES INTO{" "}
                  <span className="text-[#EE1C25]">MARKET AUTHORITY</span>
                </h1>

                <p className="mt-5 text-base sm:text-lg text-neutral-300 font-light leading-relaxed max-w-2xl">
                  Motion Media is an Indore-born creative production and growth studio built for visionary{" "}
                  <span className="text-white font-medium">brands</span> and{" "}
                  <span className="text-white font-medium">doctors</span>. We unite director-led 4K filmmaking with retention strategy and performance marketing so people don&apos;t just watch you — they trust you.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    onClick={() => setBriefOpen(true)}
                    className="relative group overflow-hidden rounded-full px-7 py-3.5 bg-[#EE1C25] text-white font-semibold text-xs sm:text-sm tracking-wider uppercase active:scale-95 transition-all cursor-pointer"
                  >
                    <span className="absolute inset-0 bg-[#465199] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
                    <span className="relative z-10 flex items-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      <span>Work With Our Studio</span>
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                  </button>

                  <Link
                    href="/#team"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white transition-all active:scale-95"
                  >
                    <span>Meet the 5-Member Crew</span>
                    <ArrowUpRight className="w-4 h-4 text-[#7A86D9]" />
                  </Link>
                </div>
              </motion.div>

              {/* Right Column: Plain Transparent 3D Studio Visual */}
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-5 relative flex items-center justify-center"
              >
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-10 w-full flex justify-center"
                >
                  <img
                    src="/images/right-about.png"
                    alt="Motion Media 3D Creative Visual"
                    className="w-full max-w-[320px] sm:max-w-[400px] lg:max-w-[460px] h-auto object-contain select-none pointer-events-none"
                  />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 2. EXPERIENCE & CLIENTS SERVED METRICS STRIP */}
        <section className="py-12 sm:py-16 bg-[#0A0C14] border-b border-white/10 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {impactStats.map((stat, idx) => {
                const Icon = stat.icon;
                const isRed = stat.accent === "red";
                return (
                  <motion.div
                    key={stat.label}
                    {...fadeUpItem(idx)}
                    className={`relative rounded-2xl p-6 bg-[#101320]/90 border border-white/10 transition-all duration-300 overflow-hidden group ${
                      isRed
                        ? "hover:border-[#EE1C25]/50 hover:shadow-[0_18px_45px_-20px_rgba(238,28,37,0.45)]"
                        : "hover:border-[#465199]/60 hover:shadow-[0_18px_45px_-20px_rgba(70,81,153,0.5)]"
                    }`}
                  >
                    {/* Top accent hairline */}
                    <div
                      className={`absolute inset-x-0 top-0 h-[2px] opacity-70 ${
                        isRed
                          ? "bg-gradient-to-r from-[#EE1C25] via-[#EE1C25]/40 to-transparent"
                          : "bg-gradient-to-r from-[#465199] via-[#7A86D9]/40 to-transparent"
                      }`}
                    />

                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                          isRed
                            ? "bg-[#EE1C25]/12 border-[#EE1C25]/30 text-[#EE1C25]"
                            : "bg-[#465199]/18 border-[#465199]/40 text-[#7A86D9]"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">
                        0{idx + 1}
                      </span>
                    </div>

                    <div className="font-bebas text-5xl sm:text-6xl text-white tracking-tight leading-none">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </div>
                    <h2 className="mt-2 font-bebas text-xl tracking-wider text-white uppercase">
                      {stat.label}
                    </h2>
                    <p className="mt-1 text-xs sm:text-[13px] text-neutral-400 font-light leading-relaxed">
                      {stat.sublabel}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. FOUNDER SPOTLIGHT SECTION */}
        <section className="py-16 sm:py-24 relative overflow-hidden border-b border-white/10">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(520px 300px at 26% 50%, rgba(238, 28, 37, 0.09), transparent 72%), radial-gradient(480px 280px at 80% 55%, rgba(70, 81, 153, 0.12), transparent 72%)",
            }}
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left: Founder Visual Portrait Frame */}
              <motion.div
                {...fadeUpItem(0)}
                className="lg:col-span-5 relative"
              >
                <div className="relative rounded-3xl overflow-hidden bg-[#0E111B] border border-white/12 p-3 shadow-[0_25px_70px_-20px_rgba(0,0,0,0.85)]">
                  <div className="relative aspect-[4/4.6] rounded-2xl overflow-hidden bg-[#090B11]">
                    <img
                      src="https://wallpapers.com/images/hd/professional-profile-pictures-1168-x-1164-394dus1go9limvka.jpg"
                      alt="Abhishek Vastri — Founder & Creative Director of Motion Media"
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#08090E] via-[#08090E]/20 to-transparent" />

                    {/* Top Slate Tag */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[10px] font-mono uppercase tracking-widest text-white">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#EE1C25]" />
                        FOUNDER&apos;S DESK // 01
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[10px] font-mono text-neutral-300">
                        <MapPin className="w-3 h-3 text-[#EE1C25]" />
                        INDORE
                      </span>
                    </div>

                    {/* Bottom Name Overlay */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#EE1C25]">
                        FOUNDER &amp; CREATIVE DIRECTOR
                      </p>
                      <h3 className="font-bebas text-3xl sm:text-4xl text-white tracking-wide uppercase mt-0.5 leading-none">
                        ABHISHEK VASTRI
                      </h3>
                      <p className="text-xs text-neutral-300 font-light mt-1">
                        Architecting cinema-led personal brands &amp; scalable visual growth systems.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right: Founder Story & Philosophy */}
              <motion.div
                {...fadeUpItem(1)}
                className="lg:col-span-7 space-y-6"
              >
                <div>
                  <div className="flex items-center gap-2 mb-2.5">
                    <span className="w-5 h-[2px] bg-[#EE1C25]" />
                    <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#EE1C25]">
                      MEET THE FOUNDER
                    </span>
                  </div>
                  <h2 className="font-bebas text-4xl sm:text-5xl lg:text-6xl text-white uppercase tracking-tight leading-[0.95]">
                    DIRECTING ATTENTION WITH{" "}
                    <span className="text-[#EE1C25]">PURPOSE &amp; CRAFT</span>
                  </h2>
                </div>

                {/* Editorial Pull Quote */}
                <div className="relative pl-5 border-l-2 border-[#EE1C25] py-1">
                  <Quote className="w-6 h-6 text-[#EE1C25]/40 mb-2" />
                  <p className="text-lg sm:text-xl text-white font-medium leading-snug">
                    &ldquo;Every clinic and consumer brand already carries an extraordinary story — most just lack the lens, pacing, and positioning to make people stop scrolling and start believing.&rdquo;
                  </p>
                </div>

                <div className="space-y-3.5 text-sm sm:text-base text-neutral-300 font-light leading-relaxed">
                  <p>
                    Abhishek started Motion Media after watching brilliant doctors and high-potential founders struggle with generic, agency-template reels that looked polished on the surface yet drove zero trust or inquiries.
                  </p>
                  <p>
                    By blending cinema production discipline with hands-on YouTube retention data and Meta Ads performance feedback loops, he built a studio where creative direction and business growth speak the exact same language.
                  </p>
                </div>

                {/* Focus Tags */}
                <div className="flex flex-wrap gap-2.5 pt-1">
                  {[
                    "4K Commercial Direction",
                    "Doctor Authority Playbooks",
                    "YouTube Retention Systems",
                    "High-ROAS Meta Strategy",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-neutral-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => setBriefOpen(true)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#08090E] hover:bg-[#EE1C25] hover:text-white font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <span>Pitch Your Brand</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href="https://www.instagram.com/motionmedia.indore/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/12 text-xs font-mono text-neutral-200 transition-colors"
                  >
                    <InstagramIcon className="w-3.5 h-3.5 text-[#EE1C25]" />
                    <span>@motionmedia.indore</span>
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 4. HOW IT STARTED — STUDIO ORIGIN TIMELINE */}
        <section className="py-16 sm:py-24 bg-[#070910] relative overflow-hidden border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              {...fadeUpHeader}
              className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
            >
              <div className="flex items-center justify-center gap-2 mb-2.5">
                <span className="w-5 h-[2px] bg-[#EE1C25]" />
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#EE1C25]">
                  HOW IT STARTED
                </span>
                <span className="w-5 h-[2px] bg-[#EE1C25]" />
              </div>
              <h2 className="font-bebas text-4xl sm:text-6xl text-white uppercase tracking-tight leading-[0.95]">
                FROM ONE LENS TO A{" "}
                <span className="text-[#EE1C25]">FULL-STACK STUDIO</span>
              </h2>
              <p className="mt-3 text-neutral-400 text-sm sm:text-base font-light max-w-2xl mx-auto">
                Every frame we shoot today is backed by five years of experimentation, client wins, and relentless iteration.
              </p>
            </motion.div>

            {/* 2x2 Timeline Grid with Connected Studio Styling */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {originMilestones.map((item, idx) => {
                const Icon = item.icon;
                const isRed = item.accent === "red";
                return (
                  <motion.div
                    key={item.year}
                    {...fadeUpItem(idx)}
                    className={`relative rounded-3xl p-6 sm:p-8 bg-[#0E111C]/95 border border-white/10 transition-all duration-300 overflow-hidden group ${
                      isRed
                        ? "hover:border-[#EE1C25]/50"
                        : "hover:border-[#465199]/60"
                    }`}
                  >
                    <div
                      className={`absolute -top-20 -right-20 w-44 h-44 rounded-full pointer-events-none opacity-40 ${
                        isRed ? "bg-[#EE1C25]/15 blur-3xl" : "bg-[#465199]/20 blur-3xl"
                      }`}
                    />

                    <div className="relative z-10 flex items-start justify-between gap-4 mb-5">
                      <div>
                        <span
                          className={`inline-block text-[10px] font-mono font-bold uppercase tracking-[0.2em] ${
                            isRed ? "text-[#EE1C25]" : "text-[#7A86D9]"
                          }`}
                        >
                          {item.step}
                        </span>
                        <div className="font-bebas text-4xl sm:text-5xl text-white tracking-tight leading-none mt-1">
                          {item.year}
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <div
                          className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${
                            isRed
                              ? "bg-[#EE1C25]/12 border-[#EE1C25]/35 text-[#EE1C25]"
                              : "bg-[#465199]/20 border-[#465199]/45 text-[#7A86D9]"
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/10 text-[10px] font-mono text-neutral-300">
                          {item.highlight}
                        </span>
                      </div>
                    </div>

                    <h3 className="relative z-10 font-bebas text-2xl sm:text-3xl text-white tracking-wide uppercase">
                      {item.title}
                    </h3>
                    <p className="relative z-10 text-xs font-mono uppercase tracking-wider text-neutral-400 mt-0.5 mb-3">
                      {item.subtitle}
                    </p>
                    <p className="relative z-10 text-sm text-neutral-300 font-light leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. VISION & MISSION ARCHITECTURAL SPLIT */}
        <section className="py-16 sm:py-24 relative overflow-hidden border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              {...fadeUpHeader}
              className="text-center max-w-3xl mx-auto mb-12 sm:mb-14"
            >
              <div className="flex items-center justify-center gap-2 mb-2.5">
                <span className="w-5 h-[2px] bg-[#465199]" />
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#7A86D9]">
                  PURPOSE &amp; DIRECTION
                </span>
                <span className="w-5 h-[2px] bg-[#EE1C25]" />
              </div>
              <h2 className="font-bebas text-4xl sm:text-6xl text-white uppercase tracking-tight leading-[0.95]">
                OUR VISION &amp;{" "}
                <span className="text-[#EE1C25]">MISSION</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              {/* VISION CARD */}
              <motion.div
                {...fadeUpItem(0)}
                className="relative rounded-3xl p-7 sm:p-10 bg-gradient-to-br from-[#141019] via-[#0E1019] to-[#090B12] border border-[#EE1C25]/30 overflow-hidden shadow-[0_24px_60px_-24px_rgba(238,28,37,0.35)]"
              >
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(360px 220px at 12% 10%, rgba(238, 28, 37, 0.16), transparent 72%)",
                  }}
                />
                <div className="relative z-10 flex items-center justify-between mb-6">
                  <div className="inline-flex items-center gap-2.5">
                    <div className="w-12 h-12 rounded-2xl bg-[#EE1C25] text-white flex items-center justify-center shadow-lg shadow-red-950/50">
                      <Compass className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#EE1C25]">
                        NORTH STAR // 01
                      </span>
                      <h3 className="font-bebas text-3xl sm:text-4xl text-white tracking-wide uppercase leading-none">
                        OUR VISION
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="relative z-10 text-base sm:text-lg text-white font-normal leading-relaxed mb-6">
                  To become India&apos;s most trusted visual authority studio for category-defining{" "}
                  <span className="text-[#EE1C25] font-medium">doctors, clinics, and consumer brands</span>{" "}
                  — turning authentic storytelling into lasting market leadership.
                </p>

                <ul className="relative z-10 space-y-3 text-sm text-neutral-300 font-light">
                  {[
                    "Make clinical & founder expertise impossible to ignore online.",
                    "Replace forgettable templates with signature, film-grade brand identity.",
                    "Empower 500+ Indian doctors and D2C brands to lead their category digitally.",
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#EE1C25] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* MISSION CARD */}
              <motion.div
                {...fadeUpItem(1)}
                className="relative rounded-3xl p-7 sm:p-10 bg-gradient-to-br from-[#0F1324] via-[#0D101B] to-[#090B12] border border-[#465199]/40 overflow-hidden shadow-[0_24px_60px_-24px_rgba(70,81,153,0.4)]"
              >
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(360px 220px at 88% 10%, rgba(70, 81, 153, 0.22), transparent 72%)",
                  }}
                />
                <div className="relative z-10 flex items-center justify-between mb-6">
                  <div className="inline-flex items-center gap-2.5">
                    <div className="w-12 h-12 rounded-2xl bg-[#465199] text-white flex items-center justify-center shadow-lg shadow-indigo-950/60">
                      <Target className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#7A86D9]">
                        DAILY EXECUTION // 02
                      </span>
                      <h3 className="font-bebas text-3xl sm:text-4xl text-white tracking-wide uppercase leading-none">
                        OUR MISSION
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="relative z-10 text-base sm:text-lg text-white font-normal leading-relaxed mb-6">
                  Pair director-led 4K production with{" "}
                  <span className="text-[#7A86D9] font-medium">retention scripting, GMB dominance, and precision Meta Ads</span>{" "}
                  so every rupee invested compounds into trust, reach, and booked revenue.
                </p>

                <ul className="relative z-10 space-y-3 text-sm text-neutral-300 font-light">
                  {[
                    "Deliver end-to-end execution — from hook ideation to final ad scaling.",
                    "Maintain crisp studio turnarounds without compromising cinema polish.",
                    "Measure success strictly by patient trust, watch-time & client ROAS.",
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#7A86D9] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* 3-Column Studio DNA Row */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {studioPillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.num}
                  {...fadeUpItem(idx)}
                  className="rounded-2xl p-5 sm:p-6 bg-white/[0.03] border border-white/10 hover:border-white/20 transition-colors"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Layers className={`w-4 h-4 ${pillar.accent}`} />
                    <span className={`text-xs font-mono font-bold ${pillar.accent}`}>
                      {pillar.num} // STUDIO DNA
                    </span>
                  </div>
                  <h4 className="font-bebas text-2xl text-white tracking-wide uppercase">
                    {pillar.title}
                  </h4>
                  <p className="mt-1.5 text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
                    {pillar.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. CLOSING STUDIO CTA BANNER */}
        <section className="py-16 sm:py-20 bg-[#08090E] relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              {...fadeUpHeader}
              className="relative rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-[#141728] via-[#0E101B] to-[#130B10] border border-white/15 text-center overflow-hidden shadow-[0_30px_80px_-25px_rgba(0,0,0,0.85)]"
            >
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(420px 200px at 20% 20%, rgba(238, 28, 37, 0.16), transparent 72%), radial-gradient(420px 200px at 80% 80%, rgba(70, 81, 153, 0.2), transparent 72%)",
                }}
              />

              <div className="relative z-10 max-w-2xl mx-auto">
                <span className="inline-block text-xs font-mono font-bold uppercase tracking-[0.22em] text-[#EE1C25] mb-3">
                  NEXT CHAPTER STARTS HERE
                </span>
                <h2 className="font-bebas text-4xl sm:text-6xl text-white uppercase tracking-tight leading-[0.95]">
                  READY TO BUILD YOUR{" "}
                  <span className="text-[#EE1C25]">BRAND LEGACY?</span>
                </h2>
                <p className="mt-3 text-sm sm:text-base text-neutral-300 font-light leading-relaxed">
                  Whether you&apos;re a doctor scaling patient trust or a brand ready for high-converting films &amp; Meta campaigns — let&apos;s plan your first shoot.
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
                  <button
                    onClick={() => setBriefOpen(true)}
                    className="relative group overflow-hidden rounded-full px-7 py-3.5 bg-[#EE1C25] text-white font-semibold text-xs sm:text-sm tracking-wider uppercase shadow-xl shadow-red-950/40 active:scale-95 transition-all cursor-pointer"
                  >
                    <span className="absolute inset-0 bg-[#465199] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
                    <span className="relative z-10 flex items-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      <span>Start a Project</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </button>

                  <a
                    href="https://wa.me/919131062965"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-emerald-500/12 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all active:scale-95"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                    <span>WhatsApp Studio</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />

        <ProjectBriefModal
          isOpen={briefOpen}
          onClose={() => setBriefOpen(false)}
        />
      </main>
    </SmoothScroll>
  );
};
