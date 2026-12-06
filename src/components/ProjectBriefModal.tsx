"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useScrollLock } from "./useScrollLock";
import { ProjectBriefFormContent } from "./ProjectBriefFormContent";

interface ProjectBriefModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialDetails?: string;
  bgImage?: string | null;
}

export const ProjectBriefModal: React.FC<ProjectBriefModalProps> = ({
  isOpen,
  onClose,
  initialDetails = "",
  bgImage = null,
}) => {
  // Lock background scrolling on the website while the modal is open
  useScrollLock(isOpen);

  // Close modal on Escape key press
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        data-lenis-prevent="true"
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl touch-none"
      >
        <motion.div
          onClick={(e) => e.stopPropagation()}
          data-lenis-prevent="true"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-neutral-950 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl max-h-[92vh] flex flex-col"
        >
          {/* Optional Card Background Image (shown only when opened from ServicesGrid cards) */}
          {bgImage && (
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
              <img
                src={bgImage}
                alt=""
                aria-hidden="true"
                className="w-full h-full object-cover object-top opacity-[0.52] scale-105 filter brightness-[0.95] contrast-[1.08]"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/35 via-neutral-950/65 to-neutral-950/92" />
              <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/70 via-neutral-950/25 to-transparent" />
            </div>
          )}

          <div
            data-lenis-prevent="true"
            className="relative z-10 p-6 sm:p-8 overflow-y-auto overscroll-contain touch-pan-y"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-6 right-6 p-2 rounded-full bg-neutral-900/90 border border-neutral-800 text-neutral-300 hover:text-white hover:bg-[#EE1C25] transition-colors cursor-pointer z-20"
            >
              <X className="w-5 h-5" />
            </button>

            <ProjectBriefFormContent
              variant="modal"
              initialDetails={initialDetails}
              hasBgImage={Boolean(bgImage)}
              onClose={onClose}
            />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
