"use client";

import React from "react";
import GlowCursor from "./GlowCursor";

export const CustomCursor: React.FC = () => {
  return (
    <div
      className="fixed inset-0 z-[9990] pointer-events-none"
      aria-hidden="true"
    >
      <GlowCursor
        color="#f43f5e"
        intensity={1.3}
        trailWidth={3}
        linger={1.4}
        glow={1.2}
        clickBurst
        theme="dark"
      />
    </div>
  );
};
