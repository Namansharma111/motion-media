"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  MotionValue,
} from "framer-motion";
import { fadeUpHeader } from "./revealMotion";

interface CrewMember {
  id: string;
  num: string;
  name: string;
  role: string;
  image: string;
  accentColor: string;
}

const crewMembers: CrewMember[] = [
  {
    id: "abhishek",
    num: "01",
    name: "ABHISHEK",
    role: "Founder",
    image:
      "https://wallpapers.com/images/hd/professional-profile-pictures-1168-x-1164-394dus1go9limvka.jpg",
    accentColor: "#EE1C25",
  },
  {
    id: "muskan",
    num: "02",
    name: "MUSKAN",
    role: "Social Media Manager",
    image:
      "https://t3.ftcdn.net/jpg/03/35/96/54/360_F_335965460_jFVoz8cEmx6G9GvpxOsrW4dgaYI858he.jpg",
    accentColor: "#465199",
  },
  {
    id: "sourabh",
    num: "03",
    name: "SOURABH",
    role: "Editor",
    image:
      "https://img.magnific.com/free-photo/portrait-fashionable-boy-against-yellow-background_23-2148184835.jpg?semt=ais_hybrid&w=740&q=80",
    accentColor: "#EE1C25",
  },
  {
    id: "jaspreet",
    num: "04",
    name: "JASPREET",
    role: "Performance Marketer",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUwTt9VA3VxqX7KikNKEIGmHWumL41XGyCJvYezOk2zUVU_jx7kSfCOCQI&s=10",
    accentColor: "#465199",
  },
  {
    id: "amit",
    num: "05",
    name: "AMIT",
    role: "Videographer",
    image:
      "https://cdn-useast1.kapwing.com/static/templates/clubhouse-colored-background-profile-picture-maker-regular-c5d60273.webp",
    accentColor: "#EE1C25",
  },
];

const TOTAL_CREW = crewMembers.length;
const STEP_DEG = 360 / TOTAL_CREW;

interface OrbitMemberNodeProps {
  member: CrewMember;
  index: number;
  rotation: MotionValue<number>;
  rx: number;
  ry: number;
  isActive: boolean;
  onSelect: () => void;
}

const OrbitMemberNode: React.FC<OrbitMemberNodeProps> = ({
  member,
  index,
  rotation,
  rx,
  ry,
  isActive,
  onSelect,
}) => {
  // Evenly space all crew members around the 360° orbit starting with 01 at Bottom (180°)
  const baseAngle = 180 - index * STEP_DEG;

  const x = useTransform(rotation, (r) => {
    const rad = ((baseAngle + r) * Math.PI) / 180;
    return Math.sin(rad) * rx;
  });

  const y = useTransform(rotation, (r) => {
    const rad = ((baseAngle + r) * Math.PI) / 180;
    return -Math.cos(rad) * ry;
  });

  // Perspective scale & depth based on vertical orbit position (bottom/front = largest)
  const scale = useTransform(rotation, (r) => {
    const rad = ((baseAngle + r) * Math.PI) / 180;
    const depth = (1 - Math.cos(rad)) / 2; // 0 at top, 1 at bottom
    return 0.72 + depth * 0.36;
  });

  const opacity = useTransform(rotation, (r) => {
    const rad = ((baseAngle + r) * Math.PI) / 180;
    const depth = (1 - Math.cos(rad)) / 2;
    return 0.65 + depth * 0.35;
  });

  const zIndex = useTransform(rotation, (r) => {
    const rad = ((baseAngle + r) * Math.PI) / 180;
    const depth = (1 - Math.cos(rad)) / 2;
    return Math.round(10 + depth * 20);
  });

  return (
    <motion.div
      style={{ x, y, scale, opacity, zIndex }}
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer select-none group"
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      {/* Circular Studio Profile Picture */}
      <div className="relative flex flex-col items-center">
        <div
          className={`relative w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-2 bg-[#0E1018] transition-colors duration-300 ${isActive
            ? "ring-4 ring-white/[0.06]"
            : "border-white/20 group-hover:border-white/45"
            }`}
          style={{
            borderColor: isActive ? member.accentColor : undefined,
          }}
        >
          <img
            src={member.image}
            alt={`${member.name} — ${member.role}`}
            draggable={false}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300 pointer-events-none"
          />
        </div>

        {/* Subtle Ground Contact Shadow */}
        <div className="w-10 sm:w-16 h-1.5 mt-1.5 rounded-full bg-black/50 blur-[3px] pointer-events-none" />

        {/* Clean Editorial Label */}
        <div className="mt-1 text-center whitespace-nowrap">
          <div className="inline-flex items-center gap-1">
            <span
              className="text-[9px] sm:text-[10px] font-mono font-bold tracking-wider sm:tracking-widest"
              style={{ color: isActive ? member.accentColor : "#9CA3AF" }}
            >
              {member.num}.
            </span>
            <span
              className={`font-bebas text-sm sm:text-lg tracking-wide sm:tracking-wider uppercase transition-colors ${isActive ? "text-white" : "text-neutral-300 group-hover:text-white"
                }`}
            >
              {member.name}
            </span>
          </div>
          <p
            className={`text-[8px] sm:text-[10px] font-mono uppercase tracking-tight sm:tracking-wider transition-colors ${isActive ? "text-neutral-300" : "text-neutral-500"
              }`}
          >
            {member.role}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export const TeamOrbitSection: React.FC = () => {
  const rotation = useMotionValue(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [radii, setRadii] = useState({ rx: 320, ry: 210 });
  const [isDragging, setIsDragging] = useState(false);

  const animRef = useRef<ReturnType<typeof animate> | null>(null);
  const dragRef = useRef({
    pointerDown: false,
    draggingHorizontal: false,
    moved: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    velocityX: 0,
    startRotation: 0,
  });

  // Generous responsive radii so mobile & desktop stay wide, balanced, and overlap-free
  useEffect(() => {
    const updateRadii = () => {
      if (window.innerWidth < 640) {
        const mobileRx = Math.min(
          168,
          Math.max(126, Math.round(window.innerWidth * 0.35))
        );
        const mobileRy = Math.round(mobileRx * 0.96);
        setRadii({ rx: mobileRx, ry: mobileRy });
      } else if (window.innerWidth < 1024) {
        setRadii({ rx: 240, ry: 195 });
      } else {
        setRadii({ rx: 335, ry: 222 });
      }
    };
    updateRadii();
    window.addEventListener("resize", updateRadii);
    return () => window.removeEventListener("resize", updateRadii);
  }, []);

  const syncActiveMember = (rotDeg: number) => {
    const normalized =
      ((Math.round(rotDeg / STEP_DEG) % TOTAL_CREW) + TOTAL_CREW) % TOTAL_CREW;
    setActiveIndex(normalized);
  };

  // Smooth spring rotation along shortest path to bring clicked member to front
  const rotateToMember = (targetIdx: number) => {
    animRef.current?.stop();
    const current = rotation.get();
    const currentMod =
      ((Math.round(current / STEP_DEG) % TOTAL_CREW) + TOTAL_CREW) % TOTAL_CREW;
    let deltaSlots = targetIdx - currentMod;
    if (deltaSlots > TOTAL_CREW / 2) deltaSlots -= TOTAL_CREW;
    if (deltaSlots < -TOTAL_CREW / 2) deltaSlots += TOTAL_CREW;

    const targetAngle =
      Math.round(current / STEP_DEG) * STEP_DEG + deltaSlots * STEP_DEG;
    setActiveIndex(targetIdx);
    animRef.current = animate(rotation, targetAngle, {
      type: "spring",
      stiffness: 160,
      damping: 22,
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    animRef.current?.stop();
    const now = performance.now();
    dragRef.current = {
      pointerDown: true,
      draggingHorizontal: false,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastTime: now,
      velocityX: 0,
      startRotation: rotation.get(),
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d.pointerDown) return;

    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;

    // Only engage horizontal rotation if horizontal movement beats vertical scroll intent
    if (!d.draggingHorizontal) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        // User is scrolling vertically on mobile -> abort orbit drag cleanly
        d.pointerDown = false;
        return;
      }
      d.draggingHorizontal = true;
      d.moved = true;
      setIsDragging(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unsupported
      }
    }

    const now = performance.now();
    const dt = Math.max(1, now - d.lastTime);
    d.velocityX = (e.clientX - d.lastX) / dt; // px/ms
    d.lastX = e.clientX;
    d.lastTime = now;

    const sensitivity = window.innerWidth < 640 ? 0.55 : 0.36;
    const newAngle = d.startRotation + dx * sensitivity;
    rotation.set(newAngle);
    syncActiveMember(newAngle);
  };

  const handlePointerUp = () => {
    const d = dragRef.current;
    if (!d.pointerDown && !d.draggingHorizontal) return;

    const wasDragging = d.draggingHorizontal;
    d.pointerDown = false;
    d.draggingHorizontal = false;
    setIsDragging(false);

    if (!wasDragging) return;

    // Add gentle momentum projection from release velocity before snapping to nearest slot
    const projected = rotation.get() + d.velocityX * 70;
    const snapped = Math.round(projected / STEP_DEG) * STEP_DEG;
    syncActiveMember(snapped);
    animRef.current = animate(rotation, snapped, {
      type: "spring",
      stiffness: 155,
      damping: 22,
    });
  };

  return (
    <section
      id="team"
      className="py-12 sm:py-24 bg-[#08090E] relative overflow-hidden select-none border-t border-white/10"
    >
      <motion.div
        {...fadeUpHeader}
        className="max-w-6xl mx-auto px-2 sm:px-6 lg:px-8 relative z-10"
      >
        {/* Interactive Circular Orbit Stage */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`relative mx-auto w-full max-w-4xl h-[420px] sm:h-[610px] lg:h-[700px] flex items-center justify-center touch-pan-y ${isDragging ? "cursor-grabbing" : "cursor-grab"
            }`}
        >
          {/* Minimal Subtle Orbital Ring */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/12 pointer-events-none"
            style={{
              width: radii.rx * 2,
              height: radii.ry * 2,
            }}
          />

          {/* Center Editorial Title (matching old TeamSection heading & safe phone clearance) */}
          <div className="relative z-10 text-center max-w-[142px] sm:max-w-[270px] pointer-events-none px-1 sm:px-2 -translate-y-2 sm:-translate-y-3">

            <h2 className="font-bebas text-[27px] sm:text-5xl lg:text-6xl text-white uppercase tracking-tight leading-[0.88]">
              TEAM BEHIND <br />
              <span className="text-[#EE1C25]">MOTION MEDIA</span>
            </h2>
            <p className="mt-1 sm:mt-2 text-[9.5px] sm:text-xs text-neutral-400 font-sans font-light leading-tight">
              <span className="sm:hidden">Crew of five</span>
              <span className="hidden sm:inline">Directors, marketers &amp; visual storytellers</span>
            </p>
          </div>

          {/* 5 Orbiting Crew PNG Characters */}
          {crewMembers.map((member, idx) => (
            <OrbitMemberNode
              key={member.id}
              member={member}
              index={idx}
              rotation={rotation}
              rx={radii.rx}
              ry={radii.ry}
              isActive={activeIndex === idx}
              onSelect={() => {
                if (!dragRef.current.moved) {
                  rotateToMember(idx);
                }
              }}
            />
          ))}
        </div>

        {/* Minimal Interaction Hint */}
        <p className="mt-4 sm:mt-6 text-center text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.22em] text-neutral-500">
          Swipe or drag to rotate crew • Tap any member
        </p>
      </motion.div>
    </section>
  );
};
