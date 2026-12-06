"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { ArrowUp, Mail, MapPin, Clock, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUpHeader } from "./revealMotion";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { InstagramIcon } from "./InstagramIcon";

export const Footer: React.FC = () => {
  const [timeStr, setTimeStr] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString("en-US", {
          hour12: true,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="bg-[#05060A] text-slate-400 border-t border-slate-800/80 pt-14 sm:pt-16 pb-10 sm:pb-12 relative overflow-hidden font-sans">
      <motion.div
        {...fadeUpHeader}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >

        {/* Top Footer Grid (2 columns on mobile for Nav & Connect, 12-col grid on desktop) */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-x-5 gap-y-8 md:gap-10 pb-10 sm:pb-12 border-b border-slate-800/80">

          {/* Brand Info */}
          <div className="col-span-2 md:col-span-5 space-y-4">
            <BrandLogo size={52} />
            <p className="text-slate-400 text-sm max-w-sm font-light leading-relaxed">
              MOTION MEDIA is a premier visual agency specializing in Video Production, Doctors Personal Branding, Commercial Shoots, YouTube Management, and Meta Ads.
            </p>

            <div className="flex items-center gap-2 text-xs font-mono text-slate-300 pt-1">
              <Clock className="w-4 h-4 text-[#EE1C25] shrink-0" />
              <span>STUDIO LOCAL TIME: {timeStr || "11:30:00 PM"} IST (UTC+5:30)</span>
            </div>
          </div>

          {/* Navigation Links (Left column on phone) */}
          <div className="col-span-1 md:col-span-3 min-w-0">
            <h4 className="font-bebas text-lg sm:text-xl text-white tracking-wider mb-3.5 sm:mb-4 uppercase">
              STUDIO NAVIGATION
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li><Link href="/" className="hover:text-[#EE1C25] transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#EE1C25] transition-colors">About Studio</Link></li>
              <li><Link href="/#services" className="hover:text-[#EE1C25] transition-colors">Our Services</Link></li>
              <li><Link href="/#featured-showcase" className="hover:text-[#EE1C25] transition-colors">Crafted Productions</Link></li>
              <li><Link href="/#team" className="hover:text-[#EE1C25] transition-colors">Our Team</Link></li>
              <li><Link href="/#reviews" className="hover:text-[#EE1C25] transition-colors">Client Reviews</Link></li>
              <li><Link href="/#faq" className="hover:text-[#EE1C25] transition-colors">FAQs</Link></li>
            </ul>
          </div>

          {/* Contact & Socials (Right column on phone) */}
          <div className="col-span-1 md:col-span-4 min-w-0">
            <h4 className="font-bebas text-lg sm:text-xl text-white tracking-wider mb-3.5 sm:mb-4 uppercase">
              CONNECT & INQUIRE
            </h4>
            <div className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm">
              <div className="flex items-center gap-2 min-w-0">
                <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#EE1C25] shrink-0" />
                <a href="tel:+919131062965" className="hover:text-white transition-colors font-medium truncate">
                  +91 91310 62965
                </a>
              </div>
              <div className="flex items-center gap-2 min-w-0">
                <WhatsAppIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#25D366] shrink-0" />
                <a
                  href="https://wa.me/919131062965"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#25D366] transition-colors font-medium truncate"
                >
                  WhatsApp Chat
                </a>
              </div>
              <div className="flex items-center gap-2 min-w-0">
                <InstagramIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#EE1C25] shrink-0" />
                <a
                  href="https://www.instagram.com/motionmedia.indore/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors font-medium truncate"
                >
                  @motionmedia.indore
                </a>
              </div>
              <div className="flex items-center gap-2 min-w-0">
                <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#465199] shrink-0" />
                <a href="mailto:hello@motionmedia.studio" className="hover:text-white transition-colors truncate">
                  hello@motionmedia.studio
                </a>
              </div>
              <div className="flex items-center gap-2 min-w-0">
                <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-neutral-400 shrink-0" />
                <span className="truncate">Motion Media • India</span>
              </div>
            </div>

            {/* Social Action Pills */}
            <div className="flex flex-wrap items-center gap-2.5 mt-5">
              <a
                href="https://www.instagram.com/motionmedia.indore/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Motion Media Instagram"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:text-[#EE1C25] hover:border-[#EE1C25] transition-all"
              >
                <InstagramIcon className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a
                href="https://wa.me/919131062965"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Motion Media WhatsApp"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:text-[#25D366] hover:border-[#25D366] transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a
                href="tel:+919131062965"
                aria-label="Call Motion Media"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:text-[#EE1C25] hover:border-[#EE1C25] transition-all"
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a
                href="mailto:hello@motionmedia.studio"
                aria-label="Email Motion Media"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:text-[#465199] hover:border-[#465199] transition-all"
              >
                <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <div>
            © {new Date().getFullYear()} MOTION MEDIA STUDIO. ALL RIGHTS RESERVED. CRAFTED WITH KINETIC MOTION VIBE.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 bg-neutral-900 border border-neutral-800 rounded-full text-neutral-300 hover:text-white hover:border-[#EE1C25] transition-all"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-4 h-4 text-[#EE1C25]" />
          </button>
        </div>

      </motion.div>
    </footer>
  );
};
