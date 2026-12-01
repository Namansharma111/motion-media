"use client";

import React, { useState, useEffect, useRef } from "react";
import { BrandLogo } from "./BrandLogo";
import { Sparkles, ArrowUpRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  onOpenBrief: () => void;
  onOpenReel?: () => void;
  isMuted?: boolean;
  onToggleMute?: () => void;
}

const navLinks = [
  { label: "Home", href: "#home", targetId: "home", opensBrief: false },
  { label: "About", href: "#team", targetId: "team", opensBrief: false },
  { label: "Services", href: "#services", targetId: "services", opensBrief: false },
  { label: "Contact", href: "#contact", targetId: "", opensBrief: true },
];

export const Navbar: React.FC<NavbarProps> = ({
  onOpenBrief,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [activeLink, setActiveLink] = useState("Home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navLockUntilRef = useRef(0);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    setScrolled(lastScrollY > 40);

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 40);

      // Update active nav item based on current scroll position (unless locked briefly after click)
      if (Date.now() > navLockUntilRef.current) {
        let currentSection = "Home";
        let closestTop = -Infinity;
        const threshold = window.innerHeight * 0.35;

        for (const item of navLinks) {
          if (!item.targetId) continue;
          const el = document.getElementById(item.targetId);
          if (el) {
            const top = el.getBoundingClientRect().top;
            if (top <= threshold && top > closestTop) {
              closestTop = top;
              currentSection = item.label;
            }
          }
        }
        setActiveLink(currentSection);
      }

      if (mobileMenuOpen) {
        setVisible(true);
        return;
      }

      // Keep navbar visible briefly right after clicking a nav pill so the glass transition stays visible
      if (Date.now() < navLockUntilRef.current) {
        setVisible(true);
        lastScrollY = currentScrollY;
        return;
      }

      // Always show smoothly when near the very top of the page
      if (currentScrollY <= 60) {
        setVisible(true);
        lastScrollY = currentScrollY;
        return;
      }

      const diff = currentScrollY - lastScrollY;
      // Threshold to prevent micro-jitter
      if (Math.abs(diff) > 10) {
        if (diff > 0) {
          // Scrolling down -> hide navbar
          setVisible(false);
        } else {
          // Scrolling up -> show navbar
          setVisible(true);
        }
        lastScrollY = currentScrollY;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileMenuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: (typeof navLinks)[number]
  ) => {
    e.preventDefault();
    setActiveLink(item.label);
    setMobileMenuOpen(false);
    navLockUntilRef.current = Date.now() + 750;

    if (item.opensBrief) {
      onOpenBrief();
      return;
    }

    const target = document.getElementById(item.targetId);
    if (target) {
      const lenis = (
        window as unknown as {
          __lenis?: { scrollTo: (el: HTMLElement | number, opts?: { duration?: number }) => void };
        }
      ).__lenis;

      if (lenis) {
        lenis.scrollTo(target, { duration: 1.1 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 py-3.5 sm:py-4 transition-[transform,background-color,box-shadow,backdrop-filter] duration-300 ease-out transform-gpu ${
        visible ? "translate-y-0" : "-translate-y-full"
      } ${
        scrolled
          ? "bg-[#08090E]/85 backdrop-blur-xl shadow-[0_10px_35px_rgba(0,0,0,0.45)]"
          : "bg-[#08090E]/0 shadow-none"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, navLinks[0])}
        >
          <BrandLogo darkText={false} />
        </a>

        {/* Desktop Navigation Links — iPhone Liquid Glass Segmented Pill */}
        <nav className="hidden md:flex items-center gap-1 bg-white/[0.07] backdrop-blur-2xl backdrop-saturate-150 p-1 rounded-full border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_12px_32px_rgba(0,0,0,0.45)]">
          {navLinks.map((link) => {
            const isActive = activeLink === link.label;
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link)}
                className={`relative px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-200 active:scale-[0.94] select-none ${
                  isActive
                    ? "text-white font-semibold"
                    : "text-white/75 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="iphoneGlassPill"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 32,
                      mass: 0.75,
                    }}
                    className="absolute inset-0 rounded-full bg-gradient-to-b from-white/25 via-white/15 to-white/[0.08] backdrop-blur-md border border-white/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_4px_14px_rgba(0,0,0,0.35)] -z-0"
                  >
                    <span className="absolute inset-x-3 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/65 to-transparent rounded-full" />
                  </motion.span>
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Action CTA Button */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={onOpenBrief}
            className="relative group overflow-hidden rounded-full px-6 py-2.5 bg-[#EE1C25] text-white font-semibold text-xs tracking-wider uppercase shadow-md active:scale-95 transition-all"
          >
            {/* Smooth Left-to-Right Single Color Fill on Hover */}
            <span className="absolute inset-0 bg-[#465199] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
            <span className="relative z-10 flex items-center gap-1.5 font-medium">
              <Sparkles className="w-3.5 h-3.5 text-white" />
              <span>Start Project</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </span>
          </button>
        </div>

        {/* Mobile Hamburger Menu button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="p-2 text-white/90 hover:text-white bg-white/[0.08] backdrop-blur-xl border border-white/15 rounded-xl active:scale-95 transition-all"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer — iOS Frosted Glass */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mx-4 mt-2 rounded-2xl bg-[#08090E]/90 backdrop-blur-2xl backdrop-saturate-150 border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.65)] px-4 py-5"
          >
            <nav className="flex flex-col gap-1.5">
              {navLinks.map((link) => {
                const isActive = activeLink === link.label;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link)}
                    className={`px-4 py-2.5 rounded-xl text-base font-medium transition-all active:scale-[0.98] ${
                      isActive
                        ? "bg-gradient-to-b from-white/20 to-white/10 border border-white/25 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]"
                        : "text-white/75 hover:text-white hover:bg-white/[0.06]"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <div className="pt-3 mt-2 border-t border-white/10 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBrief();
                  }}
                  className="relative group overflow-hidden w-full py-3 bg-[#EE1C25] text-white font-bebas text-lg tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 active:scale-95"
                >
                  <span className="absolute inset-0 bg-[#465199] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
                  <span className="relative z-10 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-white" />
                    <span>START A PROJECT NOW</span>
                  </span>
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
