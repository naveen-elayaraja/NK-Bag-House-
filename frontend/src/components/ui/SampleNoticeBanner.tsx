import React from "react";
import { Info } from "lucide-react";

interface SampleNoticeBannerProps {
  compact?: boolean;
}

export function SampleNoticeBanner({ compact = false }: SampleNoticeBannerProps) {
  return (
    <div
      role="note"
      className={`rounded-lg border border-accent/25 bg-accent-soft/60 text-ink ${
        compact ? "px-4 py-2.5 text-xs" : "px-5 py-3.5 text-sm"
      }`}
    >
      <div className="flex items-start gap-3">
        <Info
          className="h-4 w-4 shrink-0 mt-0.5 text-accent"
          aria-hidden="true"
        />
        <p className="leading-relaxed">
          <span className="font-semibold">Development Sample Catalogue:</span>{" "}
          Items marked <span className="font-medium">(Sample)</span> use
          illustrative preview imagery and placeholder specifications until NK
          Bag House approves final product photographs, verified specs, and
          in-house vs. partner sourcing details.
        </p>
      </div>
    </div>
  );
}
