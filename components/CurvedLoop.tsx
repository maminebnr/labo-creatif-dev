"use client";
import {
  useRef,
  useEffect,
  useState,
  useMemo,
  useId,
  FC,
  PointerEvent,
} from "react";

interface CurvedLoopProps {
  marqueeText?: string;
  speed?: number;
  className?: string;
  curveAmount?: number;
  direction?: "left" | "right";
  interactive?: boolean;
  logoSrcs?: string[]; // if provided, show logos instead of text
  logoSize?: number; // px square size for each logo
  logoSpacing?: number; // distance along path between logos
  distribution?: "wrap" | "fit"; // wrap: fixed spacing; fit: distribute evenly once
  logoGap?: number;
}

const CurvedLoop: FC<CurvedLoopProps> = ({
  marqueeText = "",
  speed = 2,
  className,
  curveAmount = 0,
  direction = "left",
  interactive = true,
  logoSrcs,
  logoSize = 200,
  logoSpacing = 400,
  distribution = "wrap",
  logoGap = 40, // for example
}) => {
  const isLogoMode = !!(logoSrcs && logoSrcs.length);
  const text = useMemo(() => {
    if (isLogoMode) return "";
    const hasTrailing = /\s|\u00A0$/.test(marqueeText);
    return (
      (hasTrailing ? marqueeText.replace(/\s+$/, "") : marqueeText) + "\u00A0"
    );
  }, [marqueeText, isLogoMode]);

  const measureRef = useRef<SVGTextElement | null>(null);
  const textPathRef = useRef<SVGTextPathElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const [spacing, setSpacing] = useState(0);
  const [pathLength, setPathLength] = useState(0); // only needed for logos
  const [offset, setOffset] = useState(0);
  const uid = useId();
  const pathId = `curve-${uid}`;
  const pathD =
    curveAmount === 0
      ? `M-100,60 L1540,60` // Straight line when no curve - centered at 60
      : `M-100,60 Q500,${60 + curveAmount} 1540,60`; // Curved line - centered at 60

  const dragRef = useRef(false);
  const lastXRef = useRef(0);
  const dirRef = useRef<"left" | "right">(direction);
  const velRef = useRef(0);

  const textLength = spacing;
  const totalText = !isLogoMode
    ? textLength
      ? Array(Math.ceil(1800 / textLength) + 2)
          .fill(text)
          .join("")
      : text
    : "";
  const ready = spacing > 0 && (isLogoMode ? pathLength > 0 : true);

  useEffect(() => {
    if (isLogoMode) {
      if (distribution === "wrap") {
        setSpacing(logoSpacing);
      } else if (
        distribution === "fit" &&
        pathRef.current &&
        logoSrcs?.length
      ) {
        const len = pathRef.current.getTotalLength();
        setPathLength(len);
        setSpacing(len / logoSrcs.length);
      }
    } else if (measureRef.current) {
      setSpacing(measureRef.current.getComputedTextLength());
    }
  }, [text, className, isLogoMode, logoSpacing, distribution, logoSrcs]);

  // capture path length for logos
  useEffect(() => {
    if (!isLogoMode) return;
    const update = () => {
      if (!pathRef.current) return;
      const len = pathRef.current.getTotalLength();
      setPathLength(len);
      if (distribution === "fit" && logoSrcs?.length) {
        setSpacing(len / logoSrcs.length);
      }
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [isLogoMode, curveAmount, distribution, logoSrcs]);

  useEffect(() => {
    if (!spacing || !ready) return;
    let frame = 0;
    const step = () => {
      if (!dragRef.current) {
        const delta = dirRef.current === "right" ? speed : -speed;
        if (!isLogoMode && textPathRef.current) {
          const currentOffset = parseFloat(
            textPathRef.current.getAttribute("startOffset") || "0"
          );
          let newOffset = currentOffset + delta;
          const wrapPoint = spacing;
          if (newOffset <= -wrapPoint) newOffset += wrapPoint;
          if (newOffset >= wrapPoint) newOffset -= wrapPoint;
          textPathRef.current.setAttribute("startOffset", newOffset + "px");
          setOffset(newOffset);
        } else if (isLogoMode) {
          setOffset((prev) => {
            const n = prev + delta;
            return ((n % pathLength) + pathLength) % pathLength; // keeps it looping smoothly
          });
        }
      }
      frame = requestAnimationFrame(step);
    };
    step();
    return () => cancelAnimationFrame(frame);
  }, [spacing, speed, ready, isLogoMode]);

  const onPointerDown = (e: PointerEvent) => {
    if (!interactive) return;
    dragRef.current = true;
    lastXRef.current = e.clientX;
    velRef.current = 0;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent) => {
    if (!interactive || !dragRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    velRef.current = dx;
    const wrapPoint = spacing;
    if (!isLogoMode && textPathRef.current) {
      const currentOffset = parseFloat(
        textPathRef.current.getAttribute("startOffset") || "0"
      );
      let newOffset = currentOffset + dx;
      if (newOffset <= -wrapPoint) newOffset += wrapPoint;
      if (newOffset >= wrapPoint) newOffset -= wrapPoint;
      textPathRef.current.setAttribute("startOffset", newOffset + "px");
      setOffset(newOffset);
    } else if (isLogoMode) {
      setOffset((prev) => {
        let n = prev + dx;
        if (n <= -wrapPoint) n += wrapPoint;
        if (n >= wrapPoint) n -= wrapPoint;
        return n;
      });
    }
  };

  const endDrag = () => {
    if (!interactive) return;
    dragRef.current = false;
    dirRef.current = velRef.current > 0 ? "right" : "left";
  };

  const cursorStyle = interactive
    ? dragRef.current
      ? "grabbing"
      : "grab"
    : "auto";

  return (
    <div
      className=" flex items-center justify-center w-full"
      style={{ visibility: ready ? "visible" : "hidden", cursor: cursorStyle }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerLeave={endDrag}
    >
      <svg
        className="select-none w-full overflow-visible block aspect-[100/12] text-[6rem] font-bold uppercase leading-none"
        viewBox="0 0 1440 120"
      >
        <text
          ref={measureRef}
          xmlSpace="preserve"
          style={{ visibility: "hidden", opacity: 0, pointerEvents: "none" }}
        >
          {text}
        </text>
        <defs>
          <path
            ref={pathRef}
            id={pathId}
            d={pathD}
            fill="none"
            stroke="transparent"
          />
        </defs>
        {ready && !isLogoMode && (
          <text
            xmlSpace="preserve"
            className={`fill-white ${className ?? ""}`}
            dominantBaseline="middle"
            textAnchor="start"
          >
            <textPath
              ref={textPathRef}
              href={`#${pathId}`}
              startOffset={offset + "px"}
              xmlSpace="preserve"
            >
              {totalText}
            </textPath>
          </text>
        )}
        {ready && isLogoMode && pathRef.current && (
          <g>
            {(() => {
              if (!pathLength || !logoSrcs) return null;
              const count = logoSrcs.length; // exact list
              const spacingForRender =
                distribution === "fit" ? spacing : logoSpacing;
              return logoSrcs.map((src, i) => {
                let dist =
                  i * spacingForRender +
                  (direction === "right" ? -offset : offset);
                dist = ((dist % pathLength) + pathLength) % pathLength;
                const pt = pathRef.current!.getPointAtLength(dist);
                return (
                  <image
                    key={i}
                    href={src}
                    x={pt.x - logoSize / 2}
                    y={pt.y - logoSize / 2}
                    width={logoSize}
                    height={logoSize}
                    preserveAspectRatio="xMidYMid meet"
                    style={{ pointerEvents: "none" }}
                    aria-hidden="true"
                  />
                );
              });
            })()}
          </g>
        )}
      </svg>
    </div>
  );
};

export default CurvedLoop;
