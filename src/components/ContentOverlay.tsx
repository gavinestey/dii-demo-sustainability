"use client";

import content from "@/data/content.json";
import { SectionIcon } from "./SectionIcon";

interface ContentOverlayProps {
  activeSection: number;
  reducedMotion: boolean;
}

export function ContentOverlay({ activeSection, reducedMotion }: ContentOverlayProps) {
  const sections = content.sections;

  return (
    <div className="absolute inset-0 pointer-events-none" role="region" aria-label="Process descriptions">
      {sections.map((section, i) => {
        const isActive = i === activeSection;
        const yOffset = isActive ? 0 : activeSection > i ? -18 : 18;

        return (
          <section
            key={section.id}
            id={`section-${section.id}`}
            aria-hidden={!isActive}
            className="absolute left-1/2 top-1/2 w-[314px] flex flex-col gap-4 items-center"
            style={{
              transform: `translate(-50%, -50%) translateY(${reducedMotion ? 0 : yOffset}px)`,
              opacity: isActive ? 1 : 0,
              transition: reducedMotion ? "none" : "opacity 0.55s ease, transform 0.55s ease",
              pointerEvents: isActive ? "auto" : "none",
            }}
          >
            {/* Icon + Title */}
            <div className="flex flex-col gap-2 items-center w-full">
              <SectionIcon name={section.icon} />
              <h2
                className="text-[40px] leading-none text-center text-white m-0"
                style={{
                  fontFamily: "'Fellix', sans-serif",
                  letterSpacing: "-0.44px",
                }}
              >
                {section.title}
              </h2>
            </div>

            {/* Body */}
            <p
              className="text-[16px] leading-[1.2] text-center text-white m-0"
              style={{
                fontFamily: "'Fellix', sans-serif",
                letterSpacing: "-0.32px",
              }}
            >
              {section.body}
            </p>

            {/* CTA */}
            <a
              href={section.cta.href}
              className="flex items-center gap-4 py-2 text-white no-underline group"
              style={{
                fontFamily: "'Fellix', sans-serif",
                fontSize: "16px",
                letterSpacing: "-0.16px",
                lineHeight: 1.36,
              }}
              tabIndex={isActive ? 0 : -1}
            >
              <span>{section.cta.label}</span>
              <SectionIcon name="arrow" size={24} />
            </a>
          </section>
        );
      })}
    </div>
  );
}
