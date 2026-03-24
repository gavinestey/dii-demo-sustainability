"use client";

import { useEffect, useRef } from "react";
import content from "@/data/content.json";

const dots = content.dots;
const scene = content.scene;

// ─── Types ────────────────────────────────────────────────────────────────────
type Phase = "A" | "OG" | "B_REV" | "OI" | "C" | "OC";
type BezierPoints = [number, number, number, number, number, number, number, number];

interface Dot {
  id: number;
  phase: Phase;
  t: number;
  dest: "industry" | "consumer";
  x: number;
  y: number;
  size: number;
  colorT: number;
  opacity: number;
  dead: boolean;
}

// ─── Geometry from JSON ───────────────────────────────────────────────────────
const IND = scene.circles.industry;
const GRN = scene.circles.processing;
const CON = scene.circles.consumer;
const PATH_A = dots.bezierPaths.A as BezierPoints;
const PATH_B_REV = dots.bezierPaths.B_REV as BezierPoints;
const PATH_C = dots.bezierPaths.C as BezierPoints;
const DUR = dots.durations;

// ─── Math helpers ─────────────────────────────────────────────────────────────
function bezierPt(pts: BezierPoints, t: number) {
  const [x0, y0, x1, y1, x2, y2, x3, y3] = pts;
  const u = 1 - t;
  return {
    x: u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3,
    y: u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3,
  };
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function dotRGB(colorT: number): [number, number, number] {
  const [sr, sg, sb] = dots.colors.start;
  const [er, eg, eb] = dots.colors.end;
  return [
    Math.round(lerp(sr, er, colorT)),
    Math.round(lerp(sg, eg, colorT)),
    Math.round(lerp(sb, eb, colorT)),
  ];
}

// ─── Dot lifecycle ────────────────────────────────────────────────────────────
function phaseDuration(dot: Dot): number {
  if (dot.phase === "OG") return dot.dest === "industry" ? DUR.OG_IND : DUR.OG_CON;
  return (DUR as Record<string, number>)[dot.phase] ?? 3;
}

function updateVisuals(dot: Dot): void {
  const t = Math.min(Math.max(dot.t, 0), 1);
  switch (dot.phase) {
    case "A": {
      const p = bezierPt(PATH_A, t);
      dot.x = p.x; dot.y = p.y; dot.colorT = 0; dot.size = 3; dot.opacity = 1;
      break;
    }
    case "OG": {
      const span = dot.dest === "industry" ? Math.PI : 2 * Math.PI;
      const angle = Math.PI / 2 - t * span;
      dot.x = GRN.cx + GRN.r * Math.cos(angle);
      dot.y = GRN.cy + GRN.r * Math.sin(angle);
      dot.colorT = t; dot.size = lerp(3, 12, t); dot.opacity = 1;
      break;
    }
    case "B_REV": {
      const p = bezierPt(PATH_B_REV, t);
      dot.x = p.x; dot.y = p.y; dot.colorT = 1; dot.size = lerp(12, 8, t); dot.opacity = 1;
      break;
    }
    case "OI": {
      const angle = Math.PI - t * 2 * Math.PI;
      dot.x = IND.cx + IND.r * Math.cos(angle);
      dot.y = IND.cy + IND.r * Math.sin(angle);
      dot.colorT = 1 - t; dot.size = lerp(8, 3, t); dot.opacity = 1;
      break;
    }
    case "C": {
      const p = bezierPt(PATH_C, t);
      dot.x = p.x; dot.y = p.y; dot.colorT = 1; dot.size = lerp(12, 8, t); dot.opacity = 1;
      break;
    }
    case "OC": {
      const angle = (3 * Math.PI) / 2 + t * 2 * Math.PI;
      dot.x = CON.cx + CON.r * Math.cos(angle);
      dot.y = CON.cy + CON.r * Math.sin(angle);
      dot.colorT = 1; dot.size = lerp(8, 0, t);
      dot.opacity = t < 0.65 ? 1 : lerp(1, 0, (t - 0.65) / 0.35);
      break;
    }
  }
}

function transition(dot: Dot): void {
  dot.t = 0;
  switch (dot.phase) {
    case "A": dot.phase = "OG"; break;
    case "OG": dot.phase = dot.dest === "industry" ? "B_REV" : "C"; break;
    case "B_REV": dot.phase = "OI"; break;
    case "OI":
      dot.phase = "A";
      dot.dest = Math.random() < 0.5 ? "consumer" : "industry";
      break;
    case "C": dot.phase = "OC"; break;
    case "OC": dot.dead = true; break;
  }
}

function advanceDot(dot: Dot, dt: number): void {
  dot.t += dt / phaseDuration(dot);
  if (dot.t >= 1) transition(dot);
  if (!dot.dead) updateVisuals(dot);
}

function drawDot(ctx: CanvasRenderingContext2D, dot: Dot): void {
  if (dot.dead || dot.size <= 0.5 || dot.opacity <= 0.01) return;
  const [r, g, b] = dotRGB(dot.colorT);
  const a = dot.opacity;
  // Dark outline
  ctx.beginPath();
  ctx.arc(dot.x, dot.y, dot.size + 3.5, 0, 2 * Math.PI);
  ctx.fillStyle = `rgba(7,14,29,${a})`;
  ctx.fill();
  // Colored dot
  ctx.beginPath();
  ctx.arc(dot.x, dot.y, dot.size, 0, 2 * Math.PI);
  ctx.fillStyle = `rgba(${r},${g},${b},${a})`;
  ctx.fill();
}

let _idCounter = 0;
function makeDot(phase: Phase, t: number, dest: "industry" | "consumer"): Dot {
  const dot: Dot = {
    id: _idCounter++, phase, t, dest,
    x: 0, y: 0, size: 6, colorT: 1, opacity: 1, dead: false,
  };
  updateVisuals(dot);
  return dot;
}

function createInitialDots(): Dot[] {
  return [
    makeDot("A", 0.08, "consumer"), makeDot("A", 0.42, "industry"), makeDot("A", 0.78, "consumer"),
    makeDot("OG", 0.18, "consumer"), makeDot("OG", 0.52, "consumer"), makeDot("OG", 0.78, "consumer"),
    makeDot("OG", 0.30, "industry"), makeDot("OG", 0.68, "industry"),
    makeDot("B_REV", 0.22, "industry"), makeDot("B_REV", 0.65, "industry"),
    makeDot("OI", 0.35, "industry"), makeDot("OI", 0.72, "industry"),
    makeDot("C", 0.30, "consumer"), makeDot("C", 0.70, "consumer"),
    makeDot("OC", 0.20, "consumer"), makeDot("OC", 0.55, "consumer"),
  ];
}

// ─── Component ────────────────────────────────────────────────────────────────
interface DotCanvasProps {
  width: number;
  height: number;
  isPaused: boolean;
  reducedMotion: boolean;
}

export function DotCanvas({ width, height, isPaused, reducedMotion }: DotCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotsRef = useRef<Dot[]>([]);
  const lastTimeRef = useRef<number>(0);
  const spawnTimer = useRef<number>(0);
  const rafRef = useRef<number>(0);
  const pausedRef = useRef(isPaused);
  const reducedMotionRef = useRef(reducedMotion);

  // Sync refs
  useEffect(() => { pausedRef.current = isPaused; }, [isPaused]);
  useEffect(() => { reducedMotionRef.current = reducedMotion; }, [reducedMotion]);

  useEffect(() => {
    dotsRef.current = createInitialDots();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const animate = (ts: number) => {
      if (lastTimeRef.current === 0) lastTimeRef.current = ts;
      const dt = Math.min((ts - lastTimeRef.current) / 1000, 0.1);
      lastTimeRef.current = ts;

      if (!pausedRef.current && !reducedMotionRef.current) {
        spawnTimer.current += dt;
        if (spawnTimer.current >= dots.spawnInterval) {
          spawnTimer.current = 0;
          const dest: "industry" | "consumer" = Math.random() < 0.5 ? "consumer" : "industry";
          dotsRef.current.push(makeDot("A", 0, dest));
        }
        dotsRef.current.forEach((d) => advanceDot(d, dt));
        dotsRef.current = dotsRef.current.filter((d) => !d.dead);
      }

      ctx.clearRect(0, 0, width, height);

      // For reduced motion, still draw current positions (static)
      dotsRef.current.forEach((d) => drawDot(ctx, d));
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [width, height]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      aria-hidden="true"
      className="absolute top-0 left-0 pointer-events-none"
      style={{ width: `${width}px`, height: `${height}px` }}
    />
  );
}
