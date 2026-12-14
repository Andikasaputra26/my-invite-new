"use client";

export const SCALLOP_CREST_PATH =
  "M50 3 C61 3 68 9 74 14 C82 14 89 20 90 29 C96 36 97 45 96 55 L96 90 C96 94 93 97 89 97 L11 97 C7 97 4 94 4 90 L4 55 C3 45 4 36 10 29 C11 20 18 14 26 14 C32 9 39 3 50 3 Z";

export function ValleyWatercolorBackdrop({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 320"
      preserveAspectRatio="none"
      className={`pointer-events-none w-full ${className}`}
      fill="none"
    >
      {/* Distant pale sage mountain */}
      <path
        d="M0 190 Q120 110 250 168 Q390 220 510 135 Q560 110 600 138 L600 320 L0 320 Z"
        fill="#CFE0D5"
        fillOpacity="0.65"
      />
      {/* Mid valley rolling hill */}
      <path
        d="M0 235 Q160 175 310 220 Q460 260 600 195 L600 320 L0 320 Z"
        fill="#B5CBB9"
        fillOpacity="0.65"
      />
      {/* Foreground sage meadow */}
      <path
        d="M0 265 Q180 230 350 268 Q490 295 600 255 L600 320 L0 320 Z"
        fill="#9CB29E"
        fillOpacity="0.55"
      />
    </svg>
  );
}

export function MountainSilhouette({
  dark = false,
  className = "",
}: {
  dark?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 500 180"
      preserveAspectRatio="none"
      className={`pointer-events-none w-full ${className}`}
      fill="none"
    >
      <path
        d="M0 160 L85 95 L165 135 L260 48 L360 120 L435 76 L500 138 L500 180 L0 180 Z"
        fill={dark ? "#7F9781" : "#D3E4DC"}
        fillOpacity={dark ? "0.35" : "0.5"}
      />
    </svg>
  );
}

export function BotanicalBranchCorner({
  flip = false,
  className = "",
}: {
  flip?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 140 130"
      className={`pointer-events-none ${flip ? "-scale-x-100" : ""} ${className}`}
      fill="none"
    >
      <path
        d="M6 12 C34 28, 66 54, 108 98"
        stroke="#4B5B40"
        strokeOpacity="0.7"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <ellipse cx="38" cy="36" rx="14" ry="5.5" transform="rotate(-25 38 36)" fill="#89A18B" fillOpacity="0.85" />
      <ellipse cx="62" cy="54" rx="15" ry="5.5" transform="rotate(-15 62 54)" fill="#6D8468" fillOpacity="0.85" />
      <ellipse cx="86" cy="76" rx="13" ry="5" transform="rotate(-30 86 76)" fill="#9CB29E" fillOpacity="0.9" />
      <ellipse cx="52" cy="70" rx="12" ry="5" transform="rotate(-60 52 70)" fill="#89A18B" fillOpacity="0.8" />
      {/* Blush pink & burgundy watercolor flowers */}
      <circle cx="28" cy="48" r="13" fill="#F2D7DC" stroke="#DFB4BD" />
      <circle cx="28" cy="48" r="5" fill="#9D4A59" fillOpacity="0.7" />
      <circle cx="68" cy="34" r="10" fill="#FAF7F5" stroke="#E0D8D4" />
      <circle cx="68" cy="34" r="4" fill="#D4A4AC" />
      <circle cx="44" cy="24" r="9" fill="#8C3B4B" fillOpacity="0.82" />
      <circle cx="96" cy="90" r="8" fill="#F2D7DC" />
    </svg>
  );
}

export function PineAndPalmCorner({
  flip = false,
  className = "",
}: {
  flip?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 130 140"
      className={`pointer-events-none ${flip ? "-scale-x-100" : ""} ${className}`}
      fill="none"
    >
      {/* Pine Tree */}
      <path d="M26 135 L26 44" stroke="#4B5B40" strokeWidth="2" />
      <path d="M6 120 L26 78 L46 120 Z" fill="#5F7356" fillOpacity="0.75" />
      <path d="M9 95 L26 56 L43 95 Z" fill="#788E70" fillOpacity="0.8" />
      <path d="M13 72 L26 38 L39 72 Z" fill="#9CB29E" fillOpacity="0.85" />
      {/* Palm / Fern Fronds */}
      <path d="M44 138 Q62 96 92 78" stroke="#4B5B40" strokeWidth="1.4" strokeLinecap="round" />
      <ellipse cx="64" cy="108" rx="14" ry="4" transform="rotate(-35 64 108)" fill="#849B86" fillOpacity="0.8" />
      <ellipse cx="78" cy="94" rx="13" ry="4" transform="rotate(-25 78 94)" fill="#9CB29E" fillOpacity="0.85" />
      {/* Foreground Floral Accent */}
      <circle cx="52" cy="122" r="12" fill="#F2D7DC" stroke="#DFB4BD" />
      <circle cx="52" cy="122" r="5" fill="#8C3B4B" fillOpacity="0.75" />
      <circle cx="72" cy="126" r="10" fill="#FFFFFF" stroke="#DCE6E2" />
      <circle cx="32" cy="126" r="9" fill="#8C3B4B" fillOpacity="0.82" />
    </svg>
  );
}

export function ScallopedCrestPortrait({
  src,
  alt,
  uid,
  className = "",
}: {
  src: string;
  alt: string;
  uid: string;
  className?: string;
}) {
  const clipId = `scallop-clip-${uid}`;
  return (
    <div className={`relative mx-auto ${className}`}>
      <svg
        viewBox="0 0 100 100"
        aria-label={alt}
        className="h-full w-full overflow-visible"
      >
        <defs>
          <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
            <path d={SCALLOP_CREST_PATH} />
          </clipPath>
        </defs>
        <image
          href={src}
          x="0"
          y="0"
          width="100"
          height="100"
          preserveAspectRatio="xMidYMid slice"
          clipPath={`url(#${clipId})`}
        />
        {/* Double white outline matching union.png */}
        <path
          d={SCALLOP_CREST_PATH}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.6"
        />
        <path
          d={SCALLOP_CREST_PATH}
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.65"
          strokeWidth="0.7"
          transform="translate(50 50) scale(0.94) translate(-50 -50)"
        />
      </svg>
    </div>
  );
}

export function CanopyTentIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 120" className={`pointer-events-none ${className}`} fill="none">
      {/* Canopy tent matching tenda.png */}
      <path d="M34 52 L90 22 L146 52 Z" fill="#FAF7F2" stroke="#4B5B40" strokeOpacity="0.45" strokeWidth="1.3" />
      <path d="M34 52 Q62 60 90 52 Q118 60 146 52" stroke="#4B5B40" strokeOpacity="0.45" strokeWidth="1.2" fill="#EFEAE2" />
      <line x1="42" y1="54" x2="42" y2="108" stroke="#4B5B40" strokeOpacity="0.5" strokeWidth="1.5" />
      <line x1="90" y1="52" x2="90" y2="108" stroke="#4B5B40" strokeOpacity="0.35" strokeWidth="1.2" />
      <line x1="138" y1="54" x2="138" y2="108" stroke="#4B5B40" strokeOpacity="0.5" strokeWidth="1.5" />
      {/* Draping curtains */}
      <path d="M42 54 Q52 80 42 108" stroke="#FFFFFF" strokeWidth="4" strokeOpacity="0.7" />
      <path d="M138 54 Q128 80 138 108" stroke="#FFFFFF" strokeWidth="4" strokeOpacity="0.7" />
      <line x1="22" y1="108" x2="158" y2="108" stroke="#89A18B" strokeWidth="2" />
    </svg>
  );
}
