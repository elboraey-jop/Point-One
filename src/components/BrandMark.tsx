import React from "react";
import { CAFE } from "@/data/menu";

export function BrandMark({
  compact = false,
  tone = "pine",
  className = "",
}: {
  compact?: boolean;
  tone?: "pine" | "cream";
  className?: string;
}) {
  const titleColor = tone === "cream" ? "text-cream" : "text-pine";
  const subColor = tone === "cream" ? "text-cream/75" : "text-pine/75";

  return (
    <div dir="ltr" className={`inline-flex flex-col leading-none select-none ${className}`}>
      <span
        className={`font-[family-name:var(--font-cormorant)] font-medium tracking-[0.14em] ${titleColor} ${
          compact ? "text-lg sm:text-xl" : "text-2xl sm:text-3xl"
        }`}
      >
        {CAFE.brand}
      </span>
      <span
        className={`font-[family-name:var(--font-jakarta)] tracking-[0.22em] ${subColor} uppercase ${
          compact ? "text-[7px] sm:text-[8px] mt-0.5" : "text-[8px] sm:text-[9px] mt-1"
        }`}
      >
        {CAFE.tagline}
      </span>
    </div>
  );
}

/**
 * 4-layer rolling sage-to-pine waves + warm sun inspired directly by Point One's paper cups.
 */
export function CupWaveDivider({
  className = "",
  flip = false,
  sunPosition = "center",
  tone = "light",
}: {
  className?: string;
  flip?: boolean;
  sunPosition?: "left" | "center" | "right";
  tone?: "light" | "dark";
}) {
  const sunCx = sunPosition === "left" ? 260 : sunPosition === "right" ? 1180 : 720;

  return (
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-auto block pointer-events-none select-none ${
        flip ? "scale-y-[-1]" : ""
      } ${className}`}
      aria-hidden="true"
    >
      {/* Warm rising sun */}
      <circle
        cx={sunCx}
        cy="46"
        r="24"
        fill="#C4894A"
        fillOpacity={tone === "dark" ? "0.35" : "0.22"}
      />

      {/* Layer 1 */}
      <path
        d="M0 56 C240 24, 480 78, 760 44 C1020 14, 1240 68, 1440 42 L1440 120 L0 120 Z"
        fill={tone === "dark" ? "#A8C2BC" : "#A8C2BC"}
        fillOpacity={tone === "dark" ? "0.14" : "0.2"}
      />
      {/* Layer 2 */}
      <path
        d="M0 70 C280 42, 540 94, 840 60 C1080 34, 1280 82, 1440 60 L1440 120 L0 120 Z"
        fill={tone === "dark" ? "#6F948E" : "#6F948E"}
        fillOpacity={tone === "dark" ? "0.18" : "0.16"}
      />
      {/* Layer 3 */}
      <path
        d="M0 84 C320 62, 620 104, 920 76 C1160 54, 1320 94, 1440 78 L1440 120 L0 120 Z"
        fill={tone === "dark" ? "#093534" : "#356662"}
        fillOpacity={tone === "dark" ? "0.36" : "0.13"}
      />
      {/* Layer 4 */}
      <path
        d="M0 98 C360 80, 700 112, 1020 92 C1220 80, 1350 102, 1440 94 L1440 120 L0 120 Z"
        fill={tone === "dark" ? "#FAF3EB" : "#0F4C4A"}
        fillOpacity={tone === "dark" ? "0.12" : "0.11"}
      />
    </svg>
  );
}

/**
 * Whisper-quiet layered wave backdrop for behind sections (hero, space, menu).
 */
export function CupWaveBackdrop({
  className = "",
  variant = "hero",
}: {
  className?: string;
  variant?: "hero" | "section";
}) {
  return (
    <div
      className={`pointer-events-none select-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {variant === "hero" ? (
        <>
          {/* Soft ambient sun glow behind right/top */}
          <div className="absolute -top-16 end-[-8%] h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-caramel/[0.06] blur-3xl" />

          {/* Sweeping layered cup waves along bottom of Hero */}
          <svg
            viewBox="0 0 1440 240"
            preserveAspectRatio="none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute bottom-0 inset-x-0 w-full h-36 sm:h-52"
          >
            <circle cx="1110" cy="86" r="46" fill="#C4894A" fillOpacity="0.14" />
            <path
              d="M0 112 C280 56, 560 156, 860 98 C1100 52, 1280 124, 1440 84 L1440 240 L0 240 Z"
              fill="#A8C2BC"
              fillOpacity="0.18"
            />
            <path
              d="M0 138 C320 92, 600 182, 920 126 C1140 88, 1310 152, 1440 118 L1440 240 L0 240 Z"
              fill="#6F948E"
              fillOpacity="0.13"
            />
            <path
              d="M0 168 C360 132, 660 202, 980 156 C1180 128, 1340 176, 1440 154 L1440 240 L0 240 Z"
              fill="#356662"
              fillOpacity="0.09"
            />
            <path
              d="M0 198 C400 172, 740 222, 1080 188 C1260 170, 1370 198, 1440 186 L1440 240 L0 240 Z"
              fill="#0F4C4A"
              fillOpacity="0.07"
            />
          </svg>
        </>
      ) : (
        <svg
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute bottom-0 inset-x-0 w-full h-28 sm:h-40"
        >
          <circle cx="240" cy="96" r="32" fill="#C4894A" fillOpacity="0.12" />
          <path
            d="M0 120 C300 72, 620 160, 960 104 C1180 68, 1330 126, 1440 98 L1440 220 L0 220 Z"
            fill="#A8C2BC"
            fillOpacity="0.14"
          />
          <path
            d="M0 148 C340 108, 680 182, 1020 134 C1220 106, 1350 152, 1440 132 L1440 220 L0 220 Z"
            fill="#6F948E"
            fillOpacity="0.1"
          />
          <path
            d="M0 178 C380 150, 740 202, 1080 166 C1260 148, 1360 180, 1440 168 L1440 220 L0 220 Z"
            fill="#0F4C4A"
            fillOpacity="0.07"
          />
        </svg>
      )}
    </div>
  );
}
