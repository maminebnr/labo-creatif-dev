"use client";
import Image, { StaticImageData } from "next/image";
import React, { useMemo, useRef, useState, useEffect } from "react";

interface LogosMarqueeProps {
  logos: (string | StaticImageData)[];
  height?: number; // logo height in px
  gap?: number; // gap between logos in px
  speed?: number; // seconds for one full cycle
  pauseOnHover?: boolean;
  grayscale?: boolean;
  className?: string;
}

const LogosMarquee: React.FC<LogosMarqueeProps> = ({
  logos,
  height =250,
  gap = 40,
  speed = 30,
  pauseOnHover = true,
  grayscale = true,
  className = "",
}) => {
  // duplicate logos once to make the animation seamless
  const trackLogos = useMemo(() => [...logos, ...logos], [logos]);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<HTMLDivElement[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const [scale, setScale] = useState(1);
  const [marqueeDist, setMarqueeDist] = useState(0);

  // onLoad handler for next/image
  const onImageLoad = () => setLoadedCount((c) => c + 1);

  // measure and compute scale to fit unique logos once in viewport
  useEffect(() => {
    if (!containerRef.current) return;
    if (!logos || logos.length === 0) return;
    // wait until first set of logos loaded
    if (loadedCount < logos.length) return;

    const update = () => {
      const containerWidth = containerRef.current!.clientWidth;
      // sum widths of first n items
      let total = 0;
      for (let i = 0; i < logos.length; i++) {
        const el = itemRefs.current[i];
        if (el) total += el.offsetWidth;
      }
      const gapsTotal = Math.max(0, logos.length - 1) * gap;
      const totalWidth = total + gapsTotal;
      // scale down only if needed to fit exactly
      const newScale =
        totalWidth > 0 ? Math.min(1, containerWidth / totalWidth) : 1;
      setScale(newScale);
      // store the pixel distance we need to translate for one cycle
      setMarqueeDist(Math.round(totalWidth * newScale));
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [loadedCount, logos, gap]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden select-none ${className}`}
      style={{ height: Math.ceil(height * scale) }}
    >
      <div
        className={`marquee-track flex items-center whitespace-nowrap`}
        style={{
          // dynamic gap via custom property used inside styled-jsx
          ["--gap" as any]: `${gap}px`,
          ["--duration" as any]: `${speed}s`,
          ["--scale" as any]: scale,
          ["--marquee-dist" as any]: `${marqueeDist}px`,
          height: Math.ceil(height * scale),
        }}
      >
        {trackLogos.map((logo, i) => {
          // attach refs only for the first sequence (0..logos.length-1)
          const refIdx = i < logos.length ? i : -1;
          return (
            <div
              key={i}
              ref={(el) => {
                if (refIdx >= 0)
                  itemRefs.current[refIdx] = el as HTMLDivElement;
              }}
              className="flex items-center justify-center shrink-0"
              style={{ marginRight: i === trackLogos.length - 1 ? 0 : gap }}
            >
              <Image
                src={logo as any}
                alt={`Client logo ${(i % logos.length) + 1}`}
                height={height}
                onLoadingComplete={onImageLoad}
                style={{
                  height,
                  width: "auto",
                  filter: grayscale
                    ? "grayscale(100%) opacity(0.85)"
                    : undefined,
                  transform: `scale(${scale})`,
                  transformOrigin: "left center",
                }}
                className={
                  grayscale
                    ? "transition duration-300 hover:grayscale-0 hover:opacity-100"
                    : ""
                }
              />
            </div>
          );
        })}
      </div>
      <style jsx>{`
        .marquee-track {
          --scale: 1;
          --marquee-dist: 0px;
          animation: marquee var(--duration) linear infinite;
          will-change: transform;
        }
        ${pauseOnHover
          ? `.marquee-track:hover { animation-play-state: paused; }`
          : ""}
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(calc(-1 * var(--marquee-dist)));
          }
        }
      `}</style>
    </div>
  );
};

export default LogosMarquee;
