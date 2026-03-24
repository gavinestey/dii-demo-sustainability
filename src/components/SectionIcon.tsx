"use client";

import content from "@/data/content.json";

interface SectionIconProps {
  name: string;
  size?: number;
}

type IconData = {
  viewBox: string;
  paths: Array<{
    d: string;
    stroke: string;
    strokeWidth: number;
    strokeLinejoin?: string;
    fill?: string;
  }>;
  extras?: {
    leaf?: {
      viewBox: string;
      paths: Array<{
        d: string;
        stroke: string;
        strokeWidth: number;
      }>;
    };
  };
};

export function SectionIcon({ name, size = 80 }: SectionIconProps) {
  const icons = content.icons as Record<string, IconData>;
  const icon = icons[name];
  if (!icon) return null;

  // Special handling for anaerobic icon (has leaf extra)
  if (name === "anaerobic" && icon.extras?.leaf) {
    return (
      <div className="relative shrink-0" style={{ width: size, height: size }} role="img" aria-hidden="true">
        {/* Main teardrop */}
        <svg
          className="absolute"
          style={{
            left: "20.31%",
            top: "25%",
            width: "39%",
            height: "50%",
          }}
          fill="none"
          viewBox={icon.viewBox}
        >
          {icon.paths.map((path, i) => (
            <path
              key={i}
              d={path.d}
              stroke={path.stroke}
              strokeWidth={path.strokeWidth}
              fill={path.fill || "none"}
            />
          ))}
        </svg>
        {/* Leaf accent */}
        <svg
          className="absolute"
          style={{
            left: "15.63%",
            top: "15.63%",
            width: "16.69%",
            height: "20.87%",
          }}
          fill="none"
          viewBox={icon.extras.leaf.viewBox}
        >
          {icon.extras.leaf.paths.map((path, i) => (
            <path
              key={i}
              d={path.d}
              stroke={path.stroke}
              strokeWidth={path.strokeWidth}
            />
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }} role="img" aria-hidden="true">
      <svg
        className="block w-full h-full"
        fill="none"
        viewBox={icon.viewBox}
        style={{ padding: name === "arrow" ? 0 : "10%" }}
      >
        {icon.paths.map((path, i) => (
          <path
            key={i}
            d={path.d}
            stroke={path.stroke}
            strokeWidth={path.strokeWidth}
            strokeLinejoin={path.strokeLinejoin as CanvasLineJoin | undefined}
            fill="none"
          />
        ))}
      </svg>
    </div>
  );
}
