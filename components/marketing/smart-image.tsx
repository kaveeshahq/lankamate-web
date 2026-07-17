"use client";

import { useState } from "react";
import Image from "next/image";

export function SmartImage({
  src,
  alt,
  label,
  sizes,
}: {
  src: string;
  alt: string;
  label?: string;
  sizes?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className="from-primary/80 to-accent/70 absolute inset-0 flex items-center justify-center bg-gradient-to-br">
        <span className="px-4 text-center text-lg font-semibold text-white/90">
          {label ?? alt}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className="object-cover transition-transform duration-700 group-hover:scale-110"
      onError={() => setFailed(true)}
    />
  );
}