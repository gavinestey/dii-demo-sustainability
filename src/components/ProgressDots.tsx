"use client";

interface ProgressDotsProps {
  total: number;
  active: number;
  onSelect: (index: number) => void;
  sectionNames: string[];
}

export function ProgressDots({ total, active, onSelect, sectionNames }: ProgressDotsProps) {
  return (
    <nav
      aria-label="Section navigation"
      className="fixed right-8 top-1/2 -translate-y-1/2 flex flex-col gap-3 items-center z-[200]"
    >
      {Array.from({ length: total }).map((_, i) => {
        const isActive = i === active;
        return (
          <button
            key={i}
            onClick={() => onSelect(i)}
            aria-label={`Go to section ${i + 1}: ${sectionNames[i]}`}
            aria-current={isActive ? "step" : undefined}
            className="p-0 border-0 cursor-pointer outline-none transition-all duration-300 shrink-0"
            style={{
              width: isActive ? 8 : 6,
              height: isActive ? 8 : 6,
              borderRadius: "50%",
              background: isActive ? "#00FFA3" : "transparent",
              border: `1.5px solid ${isActive ? "#00FFA3" : "rgba(255,255,255,0.35)"}`,
              boxShadow: isActive ? "0 0 6px rgba(0,255,163,0.45)" : "none",
            }}
          />
        );
      })}
    </nav>
  );
}
