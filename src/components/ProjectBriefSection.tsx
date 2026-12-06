"use client";

import React from "react";
import { motion } from "framer-motion";
import { ProjectBriefFormContent } from "./ProjectBriefFormContent";
import { fadeUpHeader } from "./revealMotion";

export const ProjectBriefSection: React.FC = () => {
  return (
    <section
      id="start-project"
      className="py-16 sm:py-24 bg-[#08090E] relative overflow-hidden border-t border-white/10"
    >
      {/* Subtle Studio Ambient Glows */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(520px 260px at 25% 20%, rgba(238, 28, 37, 0.12), transparent 72%), radial-gradient(520px 260px at 78% 85%, rgba(70, 81, 153, 0.14), transparent 72%)",
        }}
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          {...fadeUpHeader}
          className="relative w-full bg-neutral-950 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-8 md:p-10"
        >
          <ProjectBriefFormContent variant="section" />
        </motion.div>
      </div>
    </section>
  );
};
