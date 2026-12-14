"use client";

export function MaroonTripleChevron() {
  return (
    <div className="mx-auto flex flex-col items-center -space-y-2 py-2 text-[#7A3B42]">
      <svg viewBox="0 0 24 14" className="h-3.5 w-6 animate-bounce" fill="none">
        <path d="M4 3L12 10L20 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <svg viewBox="0 0 24 14" className="h-3.5 w-6 opacity-80" fill="none">
        <path d="M4 3L12 10L20 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <svg viewBox="0 0 24 14" className="h-3.5 w-6 opacity-55" fill="none">
        <path d="M4 3L12 10L20 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function MaroonPinIcon() {
  return (
    <span className="relative mx-auto my-2 inline-flex h-8 w-8 items-center justify-center">
      <span className="absolute h-6 w-6 animate-ping rounded-full bg-[#7A3B42]/25" />
      <svg viewBox="0 0 24 28" className="relative h-7 w-6 text-[#7A3B42]" fill="currentColor">
        <path d="M12 1C6.5 1 2 5.5 2 11c0 7.2 10 16 10 16s10-8.8 10-16c0-5.5-4.5-10-10-10zm0 13.5a3.5 3.5 0 110-7 3.5 3.5 0 010 7z" />
      </svg>
    </span>
  );
}

export function SheerTulleSwagDivider() {
  return (
    <div className="relative mx-auto my-4 w-full max-w-md overflow-hidden py-3">
      <svg viewBox="0 0 420 76" className="w-full" fill="none">
        <path
          d="M0 4 Q105 68 210 26 Q315 68 420 4 L420 0 L0 0 Z"
          fill="#FFFFFF"
          fillOpacity="0.65"
        />
        <path
          d="M0 10 Q105 74 210 30 Q315 74 420 10"
          stroke="#3C5548"
          strokeOpacity="0.18"
          strokeWidth="1.2"
        />
        <circle cx="210" cy="28" r="8" fill="#FAF8F3" stroke="#3C5548" strokeOpacity="0.2" />
        <circle cx="198" cy="24" r="5" fill="#EBE9E2" />
        <circle cx="222" cy="24" r="5" fill="#EBE9E2" />
      </svg>
    </div>
  );
}

export function RoseCornerCluster({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 120 100"
      className={`pointer-events-none h-20 w-24 opacity-90 ${flip ? "-scale-x-100" : ""}`}
      fill="none"
    >
      {/* Olive sage foliage */}
      <path d="M10 80 C24 55, 50 40, 86 24" stroke="#536E5E" strokeWidth="1.5" strokeLinecap="round" />
      <ellipse cx="42" cy="52" rx="14" ry="6" transform="rotate(-35 42 52)" fill="#7A9483" fillOpacity="0.7" />
      <ellipse cx="66" cy="36" rx="13" ry="5.5" transform="rotate(-20 66 36)" fill="#5E7B6A" fillOpacity="0.75" />
      <ellipse cx="26" cy="64" rx="12" ry="5" transform="rotate(-55 26 64)" fill="#8FA897" fillOpacity="0.65" />
      {/* Ivory/White Watercolor Roses */}
      <circle cx="30" cy="40" r="15" fill="#FFFFFF" stroke="#D7D5CE" />
      <circle cx="30" cy="40" r="9" fill="#F2F0E9" />
      <circle cx="54" cy="24" r="12" fill="#FFFFFF" stroke="#D7D5CE" />
      <circle cx="54" cy="24" r="7" fill="#EAE8E0" />
      <circle cx="18" cy="64" r="10" fill="#FAF9F5" stroke="#D7D5CE" />
    </svg>
  );
}

export function WatercolorChapelSvg() {
  return (
    <svg viewBox="0 0 220 110" className="mx-auto h-24 w-48 drop-shadow-sm" fill="none">
      {/* Pines behind */}
      <path d="M25 96 L38 45 L51 96 Z" fill="#5D7868" fillOpacity="0.7" />
      <path d="M168 96 L181 42 L194 96 Z" fill="#5D7868" fillOpacity="0.7" />
      {/* Left & Right Wings */}
      <rect x="48" y="56" width="38" height="40" fill="#EFECE4" stroke="#8C9C93" strokeWidth="1" />
      <rect x="134" y="56" width="38" height="40" fill="#EFECE4" stroke="#8C9C93" strokeWidth="1" />
      {/* Center Chapel */}
      <rect x="82" y="38" width="56" height="58" fill="#FAF8F3" stroke="#6E8276" strokeWidth="1.2" />
      <path d="M78 40 L110 14 L142 40 Z" fill="#9BB1BF" stroke="#6E8276" strokeWidth="1.2" />
      {/* Spire */}
      <path d="M103 18 L110 2 L117 18 Z" fill="#7D96A6" />
      {/* Arched Doorway */}
      <path d="M98 96 V66 A12 12 0 0 1 122 66 V96 Z" fill="#D4D2CA" stroke="#3C5548" strokeOpacity="0.45" />
      {/* Floral Garland */}
      <circle cx="94" cy="56" r="4" fill="#FFFFFF" />
      <circle cx="126" cy="56" r="4" fill="#FFFFFF" />
      <rect x="20" y="96" width="180" height="4" rx="2" fill="#C7C5BD" />
    </svg>
  );
}

export function WatercolorSeasidePavilionSvg() {
  return (
    <svg viewBox="0 0 220 105" className="mx-auto h-24 w-48 drop-shadow-sm" fill="none">
      {/* Ocean horizon */}
      <path d="M16 84 Q110 78 204 84 L204 96 L16 96 Z" fill="#B8D0DC" fillOpacity="0.55" />
      {/* Terrace deck */}
      <rect x="34" y="76" width="152" height="10" rx="2" fill="#E6E3DA" stroke="#8F9E95" />
      {/* Left & Right Parasols */}
      <line x1="60" y1="76" x2="60" y2="38" stroke="#6D5E4F" strokeWidth="1.5" />
      <path d="M32 42 Q60 20 88 42 Z" fill="#FAF8F3" stroke="#B7B4AA" />
      <line x1="160" y1="76" x2="160" y2="38" stroke="#6D5E4F" strokeWidth="1.5" />
      <path d="M132 42 Q160 20 188 42 Z" fill="#FAF8F3" stroke="#B7B4AA" />
      {/* Center Daybed Canopy */}
      <rect x="92" y="42" width="36" height="34" stroke="#7A8D82" strokeWidth="1.4" fill="#FFFFFF" fillOpacity="0.65" />
      <path d="M92 42 Q110 50 128 42" stroke="#3C5548" strokeOpacity="0.35" strokeWidth="1.4" />
      <rect x="95" y="64" width="30" height="8" rx="3" fill="#DFDFDD" />
    </svg>
  );
}

export function FloralStoneUrnSvg() {
  return (
    <svg viewBox="0 0 72 86" className="h-20 w-16 drop-shadow-sm" fill="none">
      {/* Roses spilling out */}
      <ellipse cx="22" cy="24" rx="9" ry="4" transform="rotate(-30 22 24)" fill="#6D8777" />
      <ellipse cx="50" cy="24" rx="9" ry="4" transform="rotate(30 50 24)" fill="#6D8777" />
      <circle cx="26" cy="24" r="9" fill="#FFFFFF" stroke="#D1CFC7" />
      <circle cx="46" cy="24" r="9" fill="#FFFFFF" stroke="#D1CFC7" />
      <circle cx="36" cy="18" r="11" fill="#FAF8F3" stroke="#D1CFC7" />
      {/* Classical stone urn */}
      <path d="M18 32 H54 L47 52 H25 Z" fill="#DFDDD5" stroke="#9B9A92" />
      <rect x="28" y="52" width="16" height="12" fill="#D5D3CB" stroke="#9B9A92" />
      <rect x="20" y="64" width="32" height="10" rx="2" fill="#C9C7BF" stroke="#9B9A92" />
    </svg>
  );
}

export function FlutedColumnSvg() {
  return (
    <svg viewBox="0 0 40 240" className="h-full w-7 opacity-65 sm:w-9" preserveAspectRatio="none" fill="none">
      <rect x="2" y="0" width="36" height="14" rx="2" fill="#DFDDD5" stroke="#9E9B92" />
      <rect x="6" y="14" width="28" height="212" fill="#ECEAE2" stroke="#B4B2AA" />
      <line x1="13" y1="16" x2="13" y2="224" stroke="#C8C5BC" strokeWidth="1.2" />
      <line x1="20" y1="16" x2="20" y2="224" stroke="#C8C5BC" strokeWidth="1.2" />
      <line x1="27" y1="16" x2="27" y2="224" stroke="#C8C5BC" strokeWidth="1.2" />
      <rect x="2" y="226" width="36" height="14" rx="2" fill="#DFDDD5" stroke="#9E9B92" />
    </svg>
  );
}
