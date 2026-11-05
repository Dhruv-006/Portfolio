"use client";

import { useState } from "react";
import Image from "next/image";

interface ProjectMediaProps {
  src: string | null;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function ProjectMedia({ src, alt, className = "", priority = false }: ProjectMediaProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative bg-[var(--color-ink)]/5 border border-[var(--color-border)] overflow-hidden flex items-center justify-center ${className}`}>
      {src && !hasError ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          className="object-contain transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 60vw"
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[var(--color-bg-alt)] to-[var(--color-bg)]">
          <span className="font-mono text-xs md:text-sm tracking-widest uppercase text-[var(--color-ink)] font-medium">
            {alt.replace(" — product screenshot", "").replace(" preview", "")}
          </span>
          <span className="font-mono text-[11px] text-[var(--color-ink-muted)] mt-2">
            Project Screenshot Preview
          </span>
        </div>
      )}
    </div>
  );
}
