import React from "react";

interface BrandLogoProps {
  inverted?: boolean;
  compact?: boolean;
}

export function BrandLogo({ inverted = false, compact = false }: BrandLogoProps) {
  const strokeColor = inverted ? "#FAF8F5" : "#141E2B";
  const accentColor = inverted ? "#D49B6A" : "#8C5832";
  const textColor = inverted ? "text-primary-contrast" : "text-ink";
  const subTextColor = inverted ? "text-primary-contrast/75" : "text-muted";

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="3"
          y="9"
          width="34"
          height="28"
          rx="4"
          stroke={strokeColor}
          strokeWidth="2"
        />
        <path
          d="M13 9V7.5C13 4.46243 15.4624 2 18.5 2H21.5C24.5376 2 27 4.46243 27 7.5V9"
          stroke={accentColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M12 29V17L19 29V17"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M23.5 17V29M23.5 23L29.5 17M25.5 21L30 29"
          stroke={accentColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-xl sm:text-2xl font-semibold tracking-[0.06em] uppercase ${textColor}`}
        >
          NK Bag House
        </span>
        {!compact && (
          <span
            className={`text-[10px] tracking-[0.22em] uppercase mt-1 ${subTextColor}`}
          >
            Bags &amp; Leather Supply
          </span>
        )}
      </span>
    </span>
  );
}
