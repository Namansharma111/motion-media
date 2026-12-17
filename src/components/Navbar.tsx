"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "./BrandLogo";
import { Sparkles, ArrowUpRight, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollLock } from "./useScrollLock";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { InstagramIcon } from "./InstagramIcon";

interface NavbarProps {
  onOpenBrief: () => void;
  onOpenReel?: () => void;
  isMuted?: boolean;
  onToggleMute?: () => void;
}

const navLinks = [
  { num: "01", label: "Home", href: "/", targetId: "home", opensBrief: false, route: "/" },
  { num: "02", label: "About", href: "/about", targetId: "", opensBrief: false, route: "/about" },
  { num: "03", label: "Services", href: "/#services", targetId: "services", opensBrief: false, route: "/" },
  { num: "04", label: "Contact", href: "#contact", targetId: "", opensBrief: true, route: "" },
];

export const Navbar: React.FC<NavbarProps> = ({
  onOpenBrief,
}) => {
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname === "";
  const isAbout = pathname?.startsWith("/about") ?? false;

  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [activeLink, setActiveLink] = useState(isAbout ? "About" : "Home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navLockUntilRef = useRef(0);

  // Lock background page scroll while mobile full-screen menu is open
  useScrollLock(mobileMenuOpen);

  useEffect(() => {
    setActiveLink(isAbout ? "About" : "Home");
  }, [isAbout]);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    setScrolled(lastScrollY > 40);

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 40);

      // Update active nav item based on current scroll position when on Home
      if (isHome && Date.now() > navLockUntilRef.current) {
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
      } else if (isAbout) {
        setActiveLink("About");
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
  }, [mobileMenuOpen, isHome, isAbout]);

  // Close mobile drawer on Escape key or when resizing to desktop width
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: (typeof navLinks)[number]
  ) => {
    if (item.opensBrief) {
      e.preventDefault();
      setActiveLink(item.label);
      setMobileMenuOpen(false);
      navLockUntilRef.current = Date.now() + 750;
      onOpenBrief();
      return;
    }

    // Navigate via Next.js Link when targeting another route (e.g. /about or back to / from /about)
    if (!isHome || item.href.startsWith("/about")) {
      setMobileMenuOpen(false);
      return;
    }

    e.preventDefault();
    setActiveLink(item.label);
    setMobileMenuOpen(false);
    navLockUntilRef.current = Date.now() + 750;

    const target = item.targetId ? document.getElementById(item.targetId) : null;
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
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 py-3.5 sm:py-4 transition-[transform,background-color,box-shadow,backdrop-filter] duration-300 ease-out transform-gpu ${visible || mobileMenuOpen ? "translate-y-0" : "-translate-y-full"
          } ${mobileMenuOpen
            ? "bg-transparent shadow-none"
            : scrolled
              ? "bg-[#08090E]/85 backdrop-blur-xl shadow-[0_10px_35px_rgba(0,0,0,0.45)]"
              : "bg-[#08090E]/0 shadow-none"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, navLinks[0])}
          >
            <BrandLogo darkText={false} />
          </Link>

          {/* Desktop Navigation Links — iPhone Liquid Glass Segmented Pill */}
          <nav className="hidden md:flex items-center gap-1 bg-white/[0.07] backdrop-blur-2xl backdrop-saturate-150 p-1 rounded-full border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_12px_32px_rgba(0,0,0,0.45)]">
            {navLinks.map((link) => {
              const isActive = activeLink === link.label;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`relative px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-200 active:scale-[0.94] select-none ${isActive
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
                </Link>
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

          {/* Mobile Morphing Glass Hamburger Button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close Menu" : "Open Menu"}
              aria-expanded={mobileMenuOpen}
              className="relative w-10 h-10 rounded-full bg-white/[0.08] hover:bg-white/[0.14] backdrop-blur-xl border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] flex flex-col items-center justify-center gap-1.5 active:scale-90 transition-all cursor-pointer"
            >
              <motion.span
                animate={
                  mobileMenuOpen
                    ? { rotate: 45, y: 4 }
                    : { rotate: 0, y: 0 }
                }
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="block w-5 h-[2px] bg-white rounded-full origin-center"
              />
              <motion.span
                animate={
                  mobileMenuOpen
                    ? { rotate: -45, y: -4 }
                    : { rotate: 0, y: 0 }
                }
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="block w-5 h-[2px] bg-white rounded-full origin-center"
              />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Cinematic Mobile Drawer (iPhone Liquid Glass Curtain) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            data-lenis-prevent="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 md:hidden bg-[#08090E]/92 backdrop-blur-3xl backdrop-saturate-150 flex flex-col justify-between pt-24 pb-8 px-5 overflow-y-auto overscroll-contain"
          >
            {/* Subtle Ambient Studio Glows Inside Drawer */}
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-[#EE1C25]/15 blur-[110px] rounded-full pointer-events-none" />
            <div className="absolute bottom-10 -right-12 w-64 h-64 bg-[#465199]/18 blur-[110px] rounded-full pointer-events-none" />

            {/* Top Label + Main Editorial Links */}
            <div className="relative z-10 flex flex-col">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.05 }}
                className="flex items-center gap-2 mb-4 px-1"
              >
                <span className="w-4 h-[2px] bg-[#EE1C25]" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-[0.24em] text-[#EE1C25]">
                  STUDIO NAVIGATION
                </span>
              </motion.div>

              <nav className="flex flex-col gap-2.5">
                {navLinks.map((link, idx) => {
                  const isActive = activeLink === link.label;
                  return (
                    <motion.div
                      key={link.label}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{
                        duration: 0.4,
                        delay: 0.08 + idx * 0.055,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link)}
                        className={`group flex items-center justify-between px-4 py-3.5 rounded-2xl border transition-all active:scale-[0.98] ${isActive
                            ? "bg-gradient-to-r from-white/16 via-white/10 to-white/[0.04] border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_10px_30px_rgba(0,0,0,0.35)] text-white"
                            : "bg-white/[0.03] border-white/[0.07] hover:bg-white/[0.08] text-white/80 hover:text-white"
                          }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <span
                            className={`text-xs font-mono font-bold tracking-widest ${isActive ? "text-[#EE1C25]" : "text-neutral-500"
                              }`}
                          >
                            {link.num}
                          </span>
                          <span className="font-bebas text-3xl tracking-wider uppercase leading-none">
                            {link.label}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          {isActive && (
                            <span className="w-2 h-2 rounded-full bg-[#EE1C25]" />
                          )}
                          <ArrowUpRight
                            className={`w-4 h-4 transition-transform duration-200 ${isActive
                                ? "text-white"
                                : "text-neutral-500 group-hover:text-white"
                              }`}
                          />
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>
            </div>

            {/* Bottom CTA & Quick Connect Bar */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.4, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 pt-5 mt-6 border-t border-white/10 space-y-3"
            >
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBrief();
                }}
                className="relative group overflow-hidden w-full py-3.5 bg-[#EE1C25] text-white font-bebas text-xl tracking-wider rounded-2xl transition-all flex items-center justify-center gap-2 active:scale-[0.98] shadow-xl shadow-red-950/40"
              >
                <span className="absolute inset-0 bg-[#465199] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
                <span className="relative z-10 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-white" />
                  <span>START A PROJECT NOW</span>
                </span>
              </button>

              {/* Direct Call, WhatsApp & Instagram Quick Links */}
              <div className="grid grid-cols-3 gap-2">
                <a
                  href="tel:+919131062965"
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-white text-xs font-medium active:scale-95 transition-all"
                >
                  <Phone className="w-3.5 h-3.5 text-[#EE1C25]" />
                  <span>Call</span>
                </a>
                <a
                  href="https://wa.me/919131062965"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-medium active:scale-95 transition-all"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href="https://www.instagram.com/motionmedia.indore/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-white text-xs font-medium active:scale-95 transition-all"
                >
                  <InstagramIcon className="w-3.5 h-3.5 text-[#EE1C25]" />
                  <span>Insta</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
