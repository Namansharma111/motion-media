"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Send, CheckCircle2, ShieldCheck, Phone } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { useScrollLock } from "./useScrollLock";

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

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    brand: "",
    service: "video",
    notes: "",
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialDetails) {
      setFormData((prev) => ({ ...prev, notes: initialDetails }));
    }
  }, [initialDetails]);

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

  const fieldClass = `w-full px-4 py-3 border rounded-xl text-white text-sm focus:border-[#EE1C25] outline-none ${
    bgImage
      ? "bg-black/80 backdrop-blur-md border-white/20"
      : "bg-black border-neutral-800"
  }`;

  const labelClass = `block text-xs font-mono uppercase mb-1 ${
    bgImage ? "text-slate-200 font-semibold drop-shadow-xs" : "text-slate-400"
  }`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const serviceLabels: Record<string, string> = {
      video: "Video Production",
      doctors: "Doctors Personal Branding",
      photoshoot: "Product Photography",
      podcast: "Podcast Production",
      corporate: "Commercial & Corporate Shoots",
      youtube: "YouTube Management",
      social_media: "Social Media Management",
      meta_ads: "Meta Ads",
      creative: "Meta Ads",
      website_seo: "Website & SEO",
    };

    const selectedService = serviceLabels[formData.service] || formData.service;
    const msg =
      `*NEW PROJECT BRIEF — MOTION MEDIA*%0A%0A` +
      `👤 *Name:* ${encodeURIComponent(formData.name)}%0A` +
      `📧 *Email:* ${encodeURIComponent(formData.email)}%0A` +
      `📱 *Phone:* ${encodeURIComponent(formData.phone || "Not provided")}%0A` +
      `🎬 *Service:* ${encodeURIComponent(selectedService)}%0A` +
      `📝 *Project Details:* ${encodeURIComponent(formData.notes || "Discuss on call")}`;

    const waUrl = `https://wa.me/919131062965?text=${msg}`;
    if (typeof window !== "undefined") {
      window.open(waUrl, "_blank");
    }
  };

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
              className="absolute top-6 right-6 p-2 rounded-full bg-neutral-900/90 border border-neutral-800 text-neutral-300 hover:text-white hover:bg-[#EE1C25] transition-colors cursor-pointer z-20"
            >
              <X className="w-5 h-5" />
            </button>

          {submitted ? (
            <div className="py-10 text-center space-y-5">
              <div className="w-20 h-20 bg-[#EE1C25] rounded-full flex items-center justify-center mx-auto shadow-2xl animate-bounce">
                <CheckCircle2 className="w-12 h-12 text-white" />
              </div>
              <h3 className="font-bebas text-4xl sm:text-5xl text-white tracking-wide">
                PROJECT BRIEF SUBMITTED!
              </h3>
              <p className="text-neutral-300 text-sm max-w-md mx-auto leading-relaxed">
                WhatsApp chat has been opened with your details. Our director will also review your brief and call or message you back directly.
              </p>

              {/* Direct Quick Action Buttons */}
              <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href="https://wa.me/919131062965"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bebas text-xl tracking-wider uppercase flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer"
                >
                  <WhatsAppIcon className="w-5 h-5 text-white" />
                  <span>Chat on WhatsApp</span>
                </a>

                <a
                  href="tel:+919131062965"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white font-bebas text-xl tracking-wider uppercase flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer"
                >
                  <Phone className="w-4 h-4 text-[#EE1C25]" />
                  <span>Call Now</span>
                </a>
              </div>

              <div className="pt-2">
                <button
                  onClick={onClose}
                  className="text-xs text-neutral-400 hover:text-white underline uppercase tracking-wider cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="mb-6">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-[#EE1C25] text-xs font-semibold uppercase tracking-wider mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  START YOUR MOTION PROJECT
                </div>
                <h3 className="font-bebas text-3xl sm:text-4xl text-white tracking-wide uppercase">
                  TELL US ABOUT YOUR <span className="text-[#EE1C25]">VISION</span>
                </h3>
                <p className={`text-xs ${bgImage ? "text-neutral-200" : "text-neutral-400"}`}>
                  Fill in your project brief details below. We reply directly on WhatsApp & Call.
                </p>

                {/* Direct Action Buttons: Call Now & WhatsApp (Without "Helpline:" label) */}
                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3">
                  <a
                    href="tel:+919131062965"
                    className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-white text-xs sm:text-sm font-semibold transition-all active:scale-95 cursor-pointer shadow-xs"
                  >
                    <Phone className="w-4 h-4 text-[#EE1C25]" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href="https://wa.me/919131062965"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 hover:border-emerald-500/50 text-emerald-400 text-xs sm:text-sm font-semibold transition-all active:scale-95 cursor-pointer shadow-xs"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>
                      YOUR NAME *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Dr. Aryan Mehta / Rahul Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={fieldClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      PHONE / WHATSAPP NUMBER *
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="e.g. +91 91310 62965"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>
                      WORK EMAIL *
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="alex@brand.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={fieldClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      PRIMARY SERVICE
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className={fieldClass}
                    >
                      <option value="video">Video Production</option>
                      <option value="doctors">Doctors Personal Branding</option>
                      <option value="photoshoot">Product Photography</option>
                      <option value="podcast">Podcast Production</option>
                      <option value="corporate">Commercial & Corporate Shoots</option>
                      <option value="youtube">YouTube Management</option>
                      <option value="social_media">Social Media Management</option>
                      <option value="meta_ads">Meta Ads</option>
                      <option value="website_seo">Website & SEO</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={labelClass}>
                    PROJECT DETAILS / REFERENCE LINKS
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Describe your goals, doctor specialization, style preferences or paste reference video links..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className={fieldClass}
                  />
                </div>

                <button
                  type="submit"
                  className="relative group overflow-hidden w-full py-4 bg-[#EE1C25] text-white font-bebas text-2xl uppercase tracking-wider rounded-xl transition-all shadow-xl flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
                >
                  <span className="absolute inset-0 bg-[#465199] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
                  <span className="relative z-10 flex items-center gap-2">
                    <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                    <span>SUBMIT BRIEF & CONNECT ON WHATSAPP</span>
                  </span>
                </button>

                <div className="text-[11px] text-center text-slate-400 flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#EE1C25]" />
                  <span>Direct Hotline: +91 91310 62965 • Fast 15-Min Response</span>
                </div>
              </form>
            </div>
          )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
