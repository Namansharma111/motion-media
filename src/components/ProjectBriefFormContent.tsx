"use client";

import React, { useEffect, useState } from "react";
import { Sparkles, Send, CheckCircle2, ShieldCheck, Phone } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";

export const SERVICE_OPTIONS = [
  { value: "video", label: "Video Production" },
  { value: "doctors", label: "Doctors Personal Branding" },
  { value: "photoshoot", label: "Product Photography" },
  { value: "podcast", label: "Podcast Production" },
  { value: "corporate", label: "Commercial & Corporate Shoots" },
  { value: "youtube", label: "YouTube Management" },
  { value: "social_media", label: "Social Media Management" },
  { value: "meta_ads", label: "Meta Ads" },
  { value: "website_seo", label: "Website & SEO" },
] as const;

const SERVICE_LABELS: Record<string, string> = {
  ...Object.fromEntries(SERVICE_OPTIONS.map((o) => [o.value, o.label])),
  creative: "Meta Ads",
};

interface ProjectBriefFormContentProps {
  variant?: "modal" | "section";
  initialDetails?: string;
  hasBgImage?: boolean;
  onClose?: () => void;
}

export const ProjectBriefFormContent: React.FC<ProjectBriefFormContentProps> = ({
  variant = "modal",
  initialDetails = "",
  hasBgImage = false,
  onClose,
}) => {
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

  const fieldClass = `w-full px-4 py-3 border rounded-xl text-white text-sm focus:border-[#EE1C25] outline-none ${
    hasBgImage
      ? "bg-black/80 backdrop-blur-md border-white/20"
      : "bg-black border-neutral-800"
  }`;

  const labelClass = `block text-xs font-mono uppercase mb-1 ${
    hasBgImage ? "text-slate-200 font-semibold drop-shadow-xs" : "text-slate-400"
  }`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const selectedService = SERVICE_LABELS[formData.service] || formData.service;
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

  if (submitted) {
    return (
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
          {variant === "modal" && onClose ? (
            <button
              onClick={onClose}
              className="text-xs text-neutral-400 hover:text-white underline uppercase tracking-wider cursor-pointer"
            >
              Close Window
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="text-xs text-neutral-400 hover:text-white underline uppercase tracking-wider cursor-pointer"
            >
              Send Another Brief
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-[#EE1C25] text-xs font-semibold uppercase tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          START YOUR MOTION PROJECT
        </div>
        <h3 className="font-bebas text-3xl sm:text-4xl text-white tracking-wide uppercase">
          TELL US ABOUT YOUR <span className="text-[#EE1C25]">VISION</span>
        </h3>
        <p className={`text-xs ${hasBgImage ? "text-neutral-200" : "text-neutral-400"}`}>
          Fill in your project brief details below. We reply directly on WhatsApp &amp; Call.
        </p>

        {/* Direct Action Buttons: Call Now & WhatsApp */}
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
            <label className={labelClass}>YOUR NAME *</label>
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
            <label className={labelClass}>PHONE / WHATSAPP NUMBER *</label>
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
            <label className={labelClass}>WORK EMAIL *</label>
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
            <label className={labelClass}>PRIMARY SERVICE</label>
            <select
              value={formData.service}
              onChange={(e) => setFormData({ ...formData, service: e.target.value })}
              className={fieldClass}
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass}>PROJECT DETAILS / REFERENCE LINKS</label>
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
            <span>SUBMIT BRIEF &amp; CONNECT ON WHATSAPP</span>
          </span>
        </button>

        <div className="text-[11px] text-center text-slate-400 flex items-center justify-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-[#EE1C25]" />
          <span>Direct Hotline: +91 91310 62965 • Fast 15-Min Response</span>
        </div>
      </form>
    </div>
  );
};
