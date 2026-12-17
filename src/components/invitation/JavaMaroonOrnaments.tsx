"use client";

import { useId } from "react";

/**
 * Soft dusty-sepia Javanese pendopo courtyard SVG texture backdrop
 * matching the bg.webp & bg-section surfaces of focalgallery.webinvit.id.
 */
export function JavaSepiaBgPattern({ className = "" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const gradId = `javaSepia-${uid}`;

  return (
    <svg
      viewBox="0 0 500 800"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none h-full w-full ${className}`}
      fill="none"
    >
      <defs>
        <radialGradient id={gradId} cx="50%" cy="42%" r="72%">
          <stop offset="0%" stopColor="#FAF3EB" />
          <stop offset="65%" stopColor="#EBDCD5" />
          <stop offset="100%" stopColor="#CDBAB3" />
        </radialGradient>
      </defs>

      <rect width="500" height="800" fill={`url(#${gradId})`} />

      {/* Subtle architectural carved pendopo pillars & concentric archways */}
      <g stroke="#8C6B62" strokeOpacity="0.16" strokeWidth="1.4">
        <path d="M55 800 L55 210 C55 95, 445 95, 445 210 L445 800" />
        <path d="M78 800 L78 220 C78 122, 422 122, 422 220 L422 800" />
        <path d="M18 0 L18 800 M482 0 L482 800" strokeOpacity="0.12" />
        <line x1="0" y1="680" x2="500" y2="680" strokeOpacity="0.1" />
      </g>

      {/* Soft carved damask medallions */}
      <g stroke="#550B18" strokeOpacity="0.06" strokeWidth="1.1">
        <circle cx="250" cy="210" r="145" />
        <circle cx="250" cy="210" r="165" strokeDasharray="4 6" />
        <circle cx="250" cy="640" r="180" />
      </g>
    </svg>
  );
}

/**
 * Upper carved Javanese pendopo cornice with floral center emblem (`tm` ornament).
 */
export function JavaPendopoTopFrame({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 96"
      className={`pointer-events-none ${className}`}
      fill="none"
    >
      <path
        d="M12 10 L408 10 C385 38, 330 46, 265 46 C235 46, 224 68, 210 78 C196 68, 185 46, 155 46 C90 46, 35 38, 12 10 Z"
        fill="#550B18"
        fillOpacity="0.92"
        stroke="#AB7222"
        strokeWidth="2"
      />
      <path
        d="M36 16 L384 16 C362 34, 315 39, 255 39 C232 39, 221 54, 210 62 C199 54, 188 39, 165 39 C105 39, 58 34, 36 16 Z"
        stroke="#FAF1E4"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      {/* Gold Javanese crown motif at center apex */}
      <circle cx="210" cy="36" r="14" fill="#AB7222" fillOpacity="0.9" />
      <circle cx="210" cy="36" r="8" fill="#FAF1E4" />
      <circle cx="210" cy="36" r="4" fill="#550B18" />
      <path d="M182 32 Q196 20 210 22 Q224 20 238 32" stroke="#FAF1E4" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Top corner floral cascade in deep maroon, rose-blush, gold buds, and sage leaves
 * (`tl-2` / `tr-2` in Java Maroon 3D).
 */
export function JavaFloralCornerGarland({
  flip = false,
  className = "",
}: {
  flip?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 180 180"
      className={`pointer-events-none ${className}`}
      fill="none"
    >
      <g transform={flip ? "translate(180 0) scale(-1 1)" : undefined}>
        {/* Sage & olive leaves */}
        <g fill="#6B7856" fillOpacity="0.92">
          <ellipse cx="42" cy="88" rx="22" ry="9" transform="rotate(-65 42 88)" />
          <ellipse cx="78" cy="54" rx="21" ry="8" transform="rotate(-25 78 54)" />
          <ellipse cx="116" cy="36" rx="18" ry="7" transform="rotate(-12 116 36)" fill="#7E8C66" />
          <ellipse cx="26" cy="124" rx="19" ry="7.5" transform="rotate(-78 26 124)" fill="#7E8C66" />
        </g>

        {/* Dusty blush & ivory side blooms */}
        <circle cx="88" cy="34" r="18" fill="#FAF1E4" stroke="#BDABA6" />
        <circle cx="88" cy="34" r="10" fill="#E9D7D2" />
        <circle cx="34" cy="96" r="17" fill="#FAF1E4" stroke="#BDABA6" />
        <circle cx="34" cy="96" r="9" fill="#E8CFCB" />

        {/* Deep royal maroon peony focal cluster */}
        <g transform="translate(46 46)">
          <circle cx="0" cy="0" r="28" fill="#550B18" />
          <circle cx="-8" cy="-6" r="16" fill="#6F1424" />
          <circle cx="9" cy="6" r="15" fill="#7D182A" />
          <circle cx="0" cy="0" r="11" fill="#460812" />
          <circle cx="0" cy="0" r="5" fill="#D4A459" />
        </g>

        {/* Soft rose buds & golden pearl droplets */}
        <circle cx="128" cy="24" r="9" fill="#9E3B49" />
        <circle cx="22" cy="136" r="9" fill="#9E3B49" />
        <circle cx="66" cy="76" r="4" fill="#AB7222" />
        <circle cx="106" cy="52" r="3.5" fill="#AB7222" />
      </g>
    </svg>
  );
}

/**
 * Bottom corner 3D Javanese Gunungan Wayang silhouette layered with burgundy/blush flowers
 * (`bl` / `br` in Java Maroon 3D).
 */
export function JavaWayangCornerOrnament({
  flip = false,
  className = "",
}: {
  flip?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 190 190"
      className={`pointer-events-none ${className}`}
      fill="none"
    >
      <g transform={flip ? "translate(190 0) scale(-1 1)" : undefined}>
        {/* Carved Gunungan Wayang silhouette */}
        <path
          d="M12 184 C14 132, 26 88, 56 32 C84 82, 102 128, 104 184 Z"
          fill="#4A0914"
          stroke="#AB7222"
          strokeWidth="2.2"
        />
        <path
          d="M28 178 C32 138, 40 100, 56 54 C72 100, 82 138, 86 178 Z"
          stroke="#D7A75E"
          strokeOpacity="0.65"
          strokeWidth="1.2"
        />
        <line x1="56" y1="54" x2="56" y2="178" stroke="#D7A75E" strokeOpacity="0.55" strokeWidth="1.4" />
        <circle cx="56" cy="126" r="10" fill="#AB7222" fillOpacity="0.85" />
        <circle cx="56" cy="126" r="4.5" fill="#FAF1E4" />

        {/* Foreground swaying foliage */}
        <g fill="#5F6D4D">
          <ellipse cx="96" cy="142" rx="22" ry="8" transform="rotate(-38 96 142)" />
          <ellipse cx="128" cy="162" rx="20" ry="7.5" transform="rotate(-18 128 162)" fill="#75845F" />
          <ellipse cx="26" cy="118" rx="18" ry="7" transform="rotate(-68 26 118)" fill="#75845F" />
        </g>

        {/* Maroon & Ivory foreground roses */}
        <circle cx="88" cy="158" r="24" fill="#6F1424" stroke="#AB7222" strokeWidth="1.2" />
        <circle cx="88" cy="158" r="13" fill="#4F0A16" />
        <circle cx="88" cy="158" r="5" fill="#E3BA72" />

        <circle cx="48" cy="164" r="20" fill="#FAF1E4" stroke="#BDABA6" />
        <circle cx="48" cy="164" r="10" fill="#E4C9C4" />

        <circle cx="124" cy="172" r="15" fill="#FAF1E4" stroke="#BDABA6" />
        <circle cx="124" cy="172" r="7" fill="#D9B1AA" />
      </g>
    </svg>
  );
}

/**
 * Mega Mendung red cloud corner accent matching the Quote slide of focalgallery.webinvit.id.
 */
export function JavaMegaMendungCorner({
  flip = false,
  className = "",
}: {
  flip?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 180 120"
      className={`pointer-events-none ${className}`}
      fill="none"
    >
      <g transform={flip ? "translate(180 0) scale(-1 1)" : undefined}>
        <path
          d="M0 0 L165 0 C162 28, 134 38, 114 36 C112 58, 86 68, 68 64 C64 86, 36 96, 0 92 Z"
          fill="#6E1220"
          fillOpacity="0.92"
        />
        <path
          d="M4 4 L144 4 C140 24, 116 30, 98 28 C96 46, 74 54, 58 50 C54 68, 28 76, 4 74 Z"
          stroke="#FAF1E4"
          strokeOpacity="0.5"
          strokeWidth="1.4"
        />
        <path
          d="M8 8 L118 8 C114 20, 94 24, 80 22 C78 36, 58 42, 44 40 C38 54, 18 58, 8 56 Z"
          stroke="#D7A75E"
          strokeOpacity="0.85"
          strokeWidth="1.3"
        />
      </g>
    </svg>
  );
}

/**
 * Traditional Javanese Joglo pavilion illustration divider between countdown & events.
 */
export function JavaJogloDivider({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 110"
      className={`pointer-events-none mx-auto ${className}`}
      fill="none"
    >
      {/* Top pendopo Tajug stepped roof */}
      <path
        d="M130 8 L168 38 L226 62 L34 62 L92 38 Z"
        fill="#FAF1E4"
        fillOpacity="0.14"
        stroke="#FAF1E4"
        strokeOpacity="0.82"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M130 8 L148 38 L112 38 Z"
        stroke="#E4BE7B"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Pillars and stairs */}
      <g stroke="#FAF1E4" strokeOpacity="0.72" strokeWidth="1.6">
        <line x1="68" y1="62" x2="68" y2="94" />
        <line x1="100" y1="62" x2="100" y2="94" />
        <line x1="160" y1="62" x2="160" y2="94" />
        <line x1="192" y1="62" x2="192" y2="94" />
        <line x1="44" y1="94" x2="216" y2="94" />
        <line x1="28" y1="102" x2="232" y2="102" strokeOpacity="0.45" />
      </g>
      <circle cx="130" cy="78" r="10" stroke="#E4BE7B" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * Circular / Oval portrait floral wreath corner ring (`guYxK8TbE7` & `vSRgodmZiF` look).
 */
export function JavaOvalPortraitFrame({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div className={`relative mx-auto ${className}`}>
      <div className="relative h-full w-full overflow-hidden rounded-full border-[3px] border-[#550B18] bg-[#FAF1E4] p-1 shadow-[0_14px_34px_rgba(85,11,24,0.22)]">
        <img
          src={src}
          alt={alt}
          className="h-full w-full rounded-full object-cover"
        />
      </div>
      {/* Diagonal top-left & bottom-right floral accents matching couple ovals */}
      <JavaFloralCornerGarland className="animate-java-wave-left absolute -left-6 -top-5 h-24 w-24" />
      <JavaWayangCornerOrnament flip className="animate-java-wave-right absolute -bottom-5 -right-6 h-24 w-24" />
    </div>
  );
}
