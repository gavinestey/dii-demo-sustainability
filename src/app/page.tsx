"use client";

import { useRef, useState, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import content from "@/data/content.json";
import { BackgroundScene } from "@/components/BackgroundScene";
import { DotCanvas } from "@/components/DotCanvas";
import { ContentOverlay } from "@/components/ContentOverlay";
import { ProgressDots } from "@/components/ProgressDots";
import { PausePlayButton } from "@/components/PausePlayButton";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const SECTIONS = content.sections.length;
const W = content.scene.designWidth;
const H = content.scene.designHeight;

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [scale, setScale] = useState(1);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Check reduced motion preference
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Responsive scale
  useEffect(() => {
    const update = () =>
      setScale(Math.min(window.innerWidth / W, window.innerHeight / H));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // GSAP ScrollTrigger snap — the core scrolljacking mechanism
  useEffect(() => {
    if (!containerRef.current) return;

    // ScrollTrigger.snap gives us section-snapping that:
    // 1. Preserves native scroll (keyboard, trackpad, touch all work)
    // 2. Allows screen readers to traverse the scroll track
    // 3. Snaps to nearest section boundary after scroll ends
    // 4. Respects prefers-reduced-motion (instant snap vs animated)
    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: `+=${(SECTIONS - 1) * 100}vh`,
      snap: {
        snapTo: 1 / (SECTIONS - 1),
        duration: prefersReducedMotion ? 0 : { min: 0.2, max: 0.6 },
        ease: "power2.inOut",
        delay: 0,
      },
      onUpdate: (self) => {
        const progress = self.progress;
        const section = Math.round(progress * (SECTIONS - 1));
        setActiveSection(section);
      },
    });

    return () => trigger.kill();
  }, [prefersReducedMotion]);

  const goToSection = (index: number) => {
    const scrollTarget = (index / (SECTIONS - 1)) * (SECTIONS - 1) * window.innerHeight;
    gsap.to(window, {
      scrollTo: { y: scrollTarget },
      duration: prefersReducedMotion ? 0 : 0.6,
      ease: "power2.inOut",
    });
  };

  return (
    <main id="main-content" role="main" aria-label="DII Sustainability circular economy visualization">
      {/* Scroll track */}
      <div
        ref={containerRef}
        style={{ height: `${SECTIONS * 100}vh`, background: content.scene.backgroundColor }}
      >
        {/* Sticky viewport */}
        <div
          ref={stickyRef}
          className="sticky top-0 h-screen overflow-hidden flex items-center justify-center"
          style={{ background: content.scene.backgroundColor }}
        >
          {/* Scaled design canvas */}
          <div
            style={{
              width: `${W}px`,
              height: `${H}px`,
              transform: `scale(${scale})`,
              transformOrigin: "center center",
              position: "relative",
              flexShrink: 0,
            }}
          >
            <BackgroundScene />
            <DotCanvas
              width={W}
              height={H}
              isPaused={isPaused}
              reducedMotion={prefersReducedMotion}
            />
            <ContentOverlay
              activeSection={activeSection}
              reducedMotion={prefersReducedMotion}
            />
          </div>
        </div>

        {/* Live region for screen readers to announce section changes */}
        <div
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="sr-only"
        >
          {`Section ${activeSection + 1} of ${SECTIONS}: ${content.sections[activeSection].title}`}
        </div>
      </div>

      <ProgressDots
        total={SECTIONS}
        active={activeSection}
        onSelect={goToSection}
        sectionNames={content.sections.map((s) => s.title)}
      />

      <PausePlayButton isPaused={isPaused} onToggle={() => setIsPaused(!isPaused)} />
    </main>
  );
}
