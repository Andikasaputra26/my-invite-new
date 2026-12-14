"use client";

import { useId } from "react";

export function ToileForestBackdrop({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none h-full w-full ${className}`}
      fill="none"
    >
      {/* Soft toile etching woodland background matching bg.png */}
      <g stroke="#B4C6D2" strokeOpacity="0.48" strokeLinecap="round">
        {/* Left & Right Engraved Trunks */}
        <path d="M95 500 C102 360, 96 220, 114 55" strokeWidth="10" />
        <path d="M114 195 Q165 140 220 95" strokeWidth="4" />
        <path d="M104 260 Q55 210 18 165" strokeWidth="3.5" />
        <path d="M235 500 C242 390, 238 265, 250 110" strokeWidth="6" />
        <path d="M245 240 Q295 190 345 155" strokeWidth="2.8" />

        <path d="M705 500 C698 355, 704 215, 686 55" strokeWidth="10" />
        <path d="M688 205 Q635 150 585 110" strokeWidth="4" />
        <path d="M698 270 Q745 220 785 175" strokeWidth="3.5" />
        <path d="M565 500 C560 390, 562 270, 550 120" strokeWidth="5.5" />
        <path d="M556 235 Q505 185 455 150" strokeWidth="2.6" />

        {/* Center faint woodland sprigs */}
        <path d="M405 500 C402 400, 408 310, 398 180" strokeWidth="3.2" strokeOpacity="0.32" />
        <path d="M402 290 Q445 250 485 230" strokeWidth="1.8" strokeOpacity="0.32" />
        <path d="M400 330 Q355 295 318 275" strokeWidth="1.8" strokeOpacity="0.32" />
      </g>

      {/* Distant rolling meadow & pastoral cottage */}
      <path
        d="M0 445 Q190 405 410 435 Q620 462 800 420 L800 500 L0 500 Z"
        fill="#CBD8E1"
        fillOpacity="0.4"
      />
      <g fill="#B6C8D4" fillOpacity="0.35">
        <polygon points="292,438 315,418 338,438" />
        <rect x="298" y="438" width="34" height="22" />
      </g>
    </svg>
  );
}

/**
 * Full-height vertical brocade/toile curtain strip (curtain-2 in Viding #159).
 * Uses preserveAspectRatio="none" so it spans 100% from top to bottom on any viewport.
 */
export function ToileVerticalCurtain({
  flip = false,
  className = "",
}: {
  flip?: boolean;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const gradId = `toileVert-${uid}`;
  const foldId = `toileVertFold-${uid}`;

  return (
    <svg
      viewBox="0 0 120 800"
      preserveAspectRatio="none"
      className={`pointer-events-none ${flip ? "-scale-x-100" : ""} ${className}`}
      fill="none"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8AA8BA" stopOpacity="0.95" />
          <stop offset="48%" stopColor="#AFC5D3" stopOpacity="0.88" />
          <stop offset="85%" stopColor="#C4D7E2" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#DAE3E9" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={foldId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#6D8CA0" stopOpacity="0.52" />
          <stop offset="50%" stopColor="#E6EEF3" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#7290A3" stopOpacity="0.48" />
        </linearGradient>
      </defs>

      {/* Main vertical curtain body with subtle tie-back pinch toward lower third */}
      <path
        d="M0 0 L108 0 C96 220, 92 430, 82 595 C88 670, 96 740, 102 800 L0 800 Z"
        fill={`url(#${gradId})`}
      />

      {/* Pleated brocade vertical ribs */}
      <path d="M18 0 C15 260, 14 520, 18 800" stroke={`url(#${foldId})`} strokeWidth="8" />
      <path d="M42 0 C37 260, 34 520, 42 800" stroke={`url(#${foldId})`} strokeWidth="7" />
      <path d="M68 0 C61 255, 56 500, 66 800" stroke="#7696A8" strokeOpacity="0.42" strokeWidth="4" />
      <path d="M90 0 C82 240, 74 470, 78 595 C84 670, 90 735, 94 800" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="2" />

      {/* Delicate tie-back cord accent */}
      <path
        d="M0 578 Q44 606 83 594"
        stroke="#7896A8"
        strokeOpacity="0.55"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Scalloped lace trim edge */}
      <path
        d="M96 60 Q105 90 95 120 Q104 150 93 180 Q102 210 92 240 Q100 270 90 300 Q98 330 89 360 Q97 390 88 420 Q96 450 86 480"
        stroke="#86A4B5"
        strokeOpacity="0.45"
        strokeWidth="1.8"
        strokeDasharray="3 4"
      />
    </svg>
  );
}

/**
 * Angled upper-corner draped valence (curtain-1 in Viding #159).
 */
export function ToileSwagValence({
  flip = false,
  className = "",
}: {
  flip?: boolean;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const swagId = `toileSwag-${uid}`;

  return (
    <svg
      viewBox="0 0 260 280"
      preserveAspectRatio="xMinYMin meet"
      className={`pointer-events-none ${flip ? "-scale-x-100" : ""} ${className}`}
      fill="none"
    >
      <defs>
        <linearGradient id={swagId} x1="0" y1="0" x2="0.85" y2="0.85">
          <stop offset="0%" stopColor="#92B0C2" stopOpacity="0.92" />
          <stop offset="60%" stopColor="#B8CDD9" stopOpacity="0.84" />
          <stop offset="100%" stopColor="#D3E0E8" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      <path
        d="M0 0 L248 0 C205 98, 138 182, 34 248 L0 265 Z"
        fill={`url(#${swagId})`}
      />
      <path
        d="M12 222 C98 168, 168 96, 214 0"
        stroke="#FFFFFF"
        strokeOpacity="0.58"
        strokeWidth="2.2"
      />
      <path
        d="M8 184 C84 136, 142 74, 180 0"
        stroke="#7896A8"
        strokeOpacity="0.42"
        strokeWidth="1.8"
      />
      <path
        d="M6 142 C68 102, 114 52, 144 0"
        stroke="#FFFFFF"
        strokeOpacity="0.42"
        strokeWidth="1.6"
      />
    </svg>
  );
}

export function ToileDrapedCurtain({
  flip = false,
  className = "",
}: {
  flip?: boolean;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const gradId = `toileCurtainGrad-${uid}`;
  const foldId = `toileFoldGrad-${uid}`;

  return (
    <svg
      viewBox="0 0 220 420"
      preserveAspectRatio="none"
      className={`pointer-events-none ${flip ? "-scale-x-100" : ""} ${className}`}
      fill="none"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#93AFBF" stopOpacity="0.88" />
          <stop offset="55%" stopColor="#B8CDD9" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#D7E3EA" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id={foldId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7C9CAE" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#AEC4D2" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#7C9CAE" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      {/* Upper draped valance / swag curve */}
      <path
        d="M0 0 L215 0 C180 78, 128 145, 58 195 L0 225 Z"
        fill={`url(#${gradId})`}
      />
      {/* Vertical pleated side curtain */}
      <path
        d="M0 0 L78 0 C68 125, 62 270, 74 420 L0 420 Z"
        fill={`url(#${gradId})`}
      />
      {/* Soft toile pleat ribs */}
      <path d="M18 0 C16 140, 14 280, 18 420" stroke={`url(#${foldId})`} strokeWidth="6" />
      <path d="M40 0 C37 140, 34 280, 40 420" stroke={`url(#${foldId})`} strokeWidth="5" />
      <path d="M62 0 C54 135, 50 265, 60 420" stroke="#7594A6" strokeOpacity="0.45" strokeWidth="2.5" />

      {/* Swag drape highlight curves */}
      <path
        d="M12 185 C82 145, 142 82, 182 0"
        stroke="#FFFFFF"
        strokeOpacity="0.55"
        strokeWidth="2"
      />
      <path
        d="M10 155 C72 118, 122 65, 154 0"
        stroke="#7896A8"
        strokeOpacity="0.4"
        strokeWidth="1.6"
      />

      {/* Scalloped inner fringe */}
      <path
        d="M62 205 Q70 218 65 232 Q72 246 65 260 Q72 274 66 288 Q73 302 66 316"
        stroke="#86A4B5"
        strokeOpacity="0.55"
        strokeWidth="2"
        strokeDasharray="3 3"
      />
    </svg>
  );
}

export function BotanicalRoseLilyCluster({
  flip = false,
  className = "",
}: {
  flip?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 220 180"
      className={`pointer-events-none ${className}`}
      fill="none"
    >
      <g transform={flip ? "translate(220 0) scale(-1 1)" : undefined}>
        {/* Olive-sage foliage leaves */}
        <g fill="#869267" fillOpacity="0.88">
          <ellipse cx="44" cy="96" rx="22" ry="9" transform="rotate(-55 44 96)" />
          <ellipse cx="76" cy="112" rx="20" ry="8" transform="rotate(-35 76 112)" fill="#738056" />
          <ellipse cx="114" cy="136" rx="22" ry="8.5" transform="rotate(-22 114 136)" />
          <ellipse cx="145" cy="154" rx="18" ry="7" transform="rotate(-12 145 154)" fill="#9AA77C" />
          <ellipse cx="26" cy="132" rx="19" ry="7.5" transform="rotate(-70 26 132)" fill="#9AA77C" />
        </g>

        {/* Pale Slate-Blue Textured Lily Bloom (foreground matching rose.png) */}
        <g transform="translate(88 128)">
          <ellipse cx="0" cy="-28" rx="14" ry="26" fill="#C7D7DF" stroke="#8FA9B8" strokeWidth="1" />
          <ellipse cx="-24" cy="-10" rx="26" ry="13" transform="rotate(-24 -24 -10)" fill="#BBD0DA" stroke="#8FA9B8" strokeWidth="1" />
          <ellipse cx="24" cy="-10" rx="26" ry="13" transform="rotate(24 24 -10)" fill="#D2E0E6" stroke="#8FA9B8" strokeWidth="1" />
          <ellipse cx="-16" cy="18" rx="14" ry="22" transform="rotate(35 -16 18)" fill="#C0D3DD" stroke="#8FA9B8" strokeWidth="1" />
          <ellipse cx="16" cy="18" rx="14" ry="22" transform="rotate(-35 16 18)" fill="#CEDEE5" stroke="#8FA9B8" strokeWidth="1" />
          <circle cx="0" cy="0" r="6" fill="#E3EAE1" />
          <circle cx="-4" cy="-5" r="1.4" fill="#6F8662" />
          <circle cx="4" cy="-4" r="1.4" fill="#6F8662" />
          <circle cx="0" cy="5" r="1.4" fill="#6F8662" />
        </g>

        {/* Cream-White Hydrangeas & Garden Roses */}
        <g>
          <circle cx="46" cy="138" r="24" fill="#F9F8F3" stroke="#E0DDD1" />
          <circle cx="46" cy="138" r="15" fill="#F1EFE6" />
          <circle cx="46" cy="138" r="7" fill="#E4E0D2" />

          <circle cx="72" cy="96" r="17" fill="#FFFFFF" stroke="#E2DFD5" />
          <circle cx="72" cy="96" r="9" fill="#EFECE2" />

          <circle cx="24" cy="158" r="15" fill="#FAF9F5" stroke="#E2DFD5" />
          <circle cx="132" cy="156" r="16" fill="#FFFFFF" stroke="#DFDCD2" />
          <circle cx="132" cy="156" r="8" fill="#EFECE2" />
        </g>
      </g>
    </svg>
  );
}

export function OvalCurtainPortrait({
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
      <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-white/90 bg-[#DAE3E9] shadow-lg">
        <img src={src} alt={alt} className="h-full w-full object-cover" />
        <ToileDrapedCurtain className="absolute -left-2 top-0 h-56 w-28 opacity-90" />
        <ToileDrapedCurtain flip className="absolute -right-2 top-0 h-56 w-28 opacity-90" />
      </div>
      <BotanicalRoseLilyCluster className="absolute -bottom-3 -left-4 z-10 h-24 w-28" />
      <BotanicalRoseLilyCluster flip className="absolute -bottom-3 -right-4 z-10 h-24 w-28" />
    </div>
  );
}
