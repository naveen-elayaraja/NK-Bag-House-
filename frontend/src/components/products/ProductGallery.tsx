"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ProductImage } from "@/types/catalogue";

interface ProductGalleryProps {
  images: ProductImage[];
  productName: string;
  isSample: boolean;
}

export function ProductGallery({
  images,
  productName,
  isSample,
}: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeImage = images[selectedIndex] || images[0];

  if (!activeImage) return null;

  return (
    <div className="space-y-4">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-border bg-surface-alt">
        <Image
          src={activeImage.src}
          alt={activeImage.alt || productName}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
        {isSample && (
          <span className="absolute left-4 top-4 rounded-sm bg-primary/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary-contrast">
            Sample Preview Image
          </span>
        )}
      </div>

      {activeImage.caption && (
        <p className="text-xs text-muted">{activeImage.caption}</p>
      )}

      {images.length > 1 && (
        <div
          className="grid grid-cols-4 gap-3"
          role="list"
          aria-label="Product gallery thumbnails"
        >
          {images.map((img, index) => {
            const isSelected = index === selectedIndex;
            return (
              <button
                key={`${img.src}-${index}`}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View image ${index + 1} of ${productName}`}
                aria-current={isSelected ? "true" : undefined}
                className={`relative aspect-[4/3] overflow-hidden rounded-md border transition-all ${
                  isSelected
                    ? "border-accent ring-2 ring-accent/30"
                    : "border-border opacity-75 hover:opacity-100"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="150px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
