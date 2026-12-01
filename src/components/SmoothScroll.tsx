"use client";

import React, { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionConfig } from "framer-motion";

interface SmoothScrollProps {
  children: React.ReactNode;
}

export const SmoothScroll: React.FC<SmoothScrollProps> = ({ children }) => {
  useEffect(() => {
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger);

    // Initialize Lenis smooth scrolling with ultra-responsive physics
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Smooth exponential ease-out
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    // Synchronize Lenis scroll updates with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    // Expose Lenis instance on window so modals/popups can pause and resume it
    if (typeof window !== "undefined") {
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    }

    // Synchronize GSAP ticker with Lenis raf frame loop
    const onGSAPUpdate = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onGSAPUpdate);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger when page loads completely
    const onWindowLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onWindowLoad);

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);

    return () => {
      window.removeEventListener("load", onWindowLoad);
      clearTimeout(refreshTimer);
      gsap.ticker.remove(onGSAPUpdate);
      if (typeof window !== "undefined") {
        (window as unknown as { __lenis?: Lenis }).__lenis = undefined;
      }
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="smooth-scroll-wrapper">{children}</div>
    </MotionConfig>
  );
};

export default SmoothScroll;
