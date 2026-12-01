"use client";

import React from "react";
import { Clapperboard, TrendingUp, Share2, Check } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUpHeader, fadeUpItem } from "./revealMotion";

const teamMembers = [
  {
    id: "abhishek-vastri",
    index: "01",
    name: "ABHISHEK VASTRI",
    role: "Founder & Creative Director",
    department: "FOUNDER",
    bio: "Architecting Motion Media's visual identity — leading 4K commercial production, doctor authority films, and brand storytelling.",
    image:
      "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=900&q=85",
    tags: ["Creative Direction", "Brand Cinema"],
    icon: Clapperboard,
    accentColor: "#EE1C25",
    hoverBorder:
      "hover:border-[#EE1C25]/70 hover:shadow-[0_18px_50px_-15px_rgba(238,28,37,0.3)]",
    roleTextClass: "text-[#EE1C25]",
  },
  {
    id: "jassy-mutreja",
    index: "02",
    name: "JASSY MUTREJA",
    role: "Meta Ads Expert",
    department: "PERFORMANCE & PAID ADS",
    bio: "Engineering high-ROAS Meta Ads funnels, scroll-stopping ad hooks, and scalable paid acquisition systems for high-growth brands.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=85",
    tags: ["Meta Ads", "ROAS Scaling"],
    icon: TrendingUp,
    accentColor: "#465199",
    hoverBorder:
      "hover:border-[#465199]/80 hover:shadow-[0_18px_50px_-15px_rgba(70,81,153,0.35)]",
    roleTextClass: "text-[#7A86D9]",
  },
  {
    id: "muskan-nagar",
    index: "03",
    name: "MUSKAN NAGAR",
    role: "Social Media Strategist",
    department: "SOCIAL MEDIA",
    bio: "Building magnetic brand voices through viral short-form reel strategy, daily content calendars, and multi-platform audience growth.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=85",
    tags: ["Social Strategy", "Viral Reels"],
    icon: Share2,
    accentColor: "#EE1C25",
    hoverBorder:
      "hover:border-[#EE1C25]/70 hover:shadow-[0_18px_50px_-15px_rgba(238,28,37,0.3)]",
    roleTextClass: "text-[#EE1C25]",
  },
];

export const TeamSection: React.FC = () => {
  return (
    <section
      id="team"
      className="py-20 sm:py-24 bg-[#08090E] relative overflow-hidden select-none border-t border-white/10"
    >
      {/* Subtle Studio Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-[420px] h-[420px] bg-[#EE1C25]/8 blur-[135px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[420px] h-[420px] bg-[#465199]/12 blur-[135px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          {...fadeUpHeader}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-14"
        >
          <div className="flex items-center justify-center gap-2 mb-2.5">
            <span className="w-5 h-[2px] bg-[#EE1C25]" />
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#EE1C25]">
              THE MINDS BEHIND THE LENS
            </span>
            <span className="w-5 h-[2px] bg-[#EE1C25]" />
          </div>

          <h2 className="font-bebas text-4xl sm:text-6xl lg:text-7xl text-white uppercase tracking-tight leading-[0.95]">
            TEAM BEHIND <span className="text-[#EE1C25]">MOTION MEDIA</span>
          </h2>

          <p className="mt-3 text-neutral-400 font-sans text-sm sm:text-base font-light leading-relaxed max-w-2xl mx-auto">
            Directors, performance marketers, and social strategists working in sync to turn bold brand ideas into measurable market dominance.
          </p>
        </motion.div>

        {/* 3-Column Team Profile Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {teamMembers.map((member, mIdx) => {
            const Icon = member.icon;
            return (
              <motion.article
                key={member.id}
                {...fadeUpItem(mIdx)}
                className={`group relative rounded-3xl overflow-hidden border border-neutral-800 bg-[#0C0E16] ${member.hoverBorder} transition-[border-color,box-shadow] duration-500 shadow-2xl min-h-[450px] sm:min-h-[480px] flex flex-col justify-end`}
              >
                {/* Member Portrait (Clean & Uncluttered Top Frame) */}
                <img
                  src={member.image}
                  alt={`${member.name} — ${member.role}`}
                  className="absolute inset-0 w-full h-full object-cover object-top filter contrast-[1.04] brightness-[0.95] group-hover:scale-105 group-hover:brightness-100 transition-transform duration-700 ease-out z-0"
                />

                {/* Bottom Studio Gradient Scrim for Sharp Text Readability */}
                <div
                  className="absolute inset-0 z-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(to top, #08090E 0%, rgba(8, 9, 14, 0.92) 28%, rgba(8, 9, 14, 0.45) 52%, transparent 78%)",
                  }}
                />

                {/* Subtle Editorial Index Mark */}
                <div className="absolute top-5 right-5 z-10 text-xs font-mono font-bold tracking-widest text-white/45 group-hover:text-white/80 transition-colors">
                  {member.index}
                </div>

                {/* Bottom Content Block */}
                <div className="relative z-10 p-6 sm:p-7 pt-4">
                  {/* Department / Role Eyebrow */}
                  <div className="flex items-center gap-2 mb-1.5">
                    <span
                      className="w-6 h-6 rounded-lg flex items-center justify-center text-white shrink-0 shadow-md"
                      style={{ backgroundColor: member.accentColor }}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    <span
                      className={`text-[11px] font-mono font-bold uppercase tracking-[0.16em] ${member.roleTextClass}`}
                    >
                      {member.role}
                    </span>
                  </div>

                  {/* Member Name */}
                  <h3 className="font-bebas text-3xl sm:text-4xl text-white uppercase tracking-tight leading-none">
                    {member.name}
                  </h3>

                  {/* Animated Accent Hairline */}
                  <div
                    className="h-[2px] w-10 group-hover:w-full transition-all duration-500 mt-2.5 mb-3 rounded-full"
                    style={{ backgroundColor: member.accentColor }}
                  />

                  {/* Concise Bio */}
                  <p className="text-xs sm:text-sm text-neutral-300 font-sans font-light leading-relaxed line-clamp-3">
                    {member.bio}
                  </p>

                  {/* Expertise Tags */}
                  <div className="flex flex-wrap items-center gap-2 mt-4">
                    {member.tags.map((tag) => (
                      <div
                        key={tag}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white shadow-xs"
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full flex items-center justify-center shrink-0 text-white"
                          style={{ backgroundColor: member.accentColor }}
                        >
                          <Check className="w-2 h-2 stroke-[3]" />
                        </span>
                        <span>{tag}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
