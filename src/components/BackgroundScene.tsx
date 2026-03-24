"use client";

import content from "@/data/content.json";

const scene = content.scene;

export function BackgroundScene() {
  return (
    <div
      className="absolute inset-0"
      style={{ background: scene.backgroundColor }}
      aria-hidden="true"
    >
      {/* Lower dashed arc — Industry left → Green bottom */}
      <svg
        className="absolute"
        style={{ left: 127, top: 389.81, width: 592.705, height: 268.298 }}
        fill="none"
        viewBox="0 0 592.705 268.298"
        preserveAspectRatio="none"
      >
        <path
          d={scene.paths.lowerArc}
          stroke="#D9D9D9"
          strokeDasharray="3 7"
          strokeLinecap="round"
          transform="scale(1,-1) translate(0,-268.298)"
        />
      </svg>

      {/* Upper gradient arc — Industry left → Green top */}
      <svg
        className="absolute"
        style={{ left: 127, top: 130, width: 594, height: 261.817 }}
        fill="none"
        viewBox="0 0 594 261.817"
        preserveAspectRatio="none"
      >
        <path
          d={scene.paths.upperArc}
          stroke="url(#grad-upper)"
          strokeLinecap="round"
          strokeWidth="2"
          transform="scale(1,-1) translate(0,-261.817)"
        />
        <defs>
          <linearGradient
            id="grad-upper"
            gradientUnits="userSpaceOnUse"
            x1="596.498"
            x2="335.331"
            y1="163.165"
            y2="163.165"
          >
            {scene.gradients.upperArc.stops.map((stop, i) => (
              <stop key={i} offset={stop.offset} stopColor={stop.color} />
            ))}
          </linearGradient>
        </defs>
      </svg>

      {/* Central green circle */}
      <svg
        className="absolute"
        style={{
          left: scene.circles.processing.cx - scene.circles.processing.r - 3,
          top: scene.circles.processing.cy - scene.circles.processing.r - 1,
          width: 535,
          height: 529,
        }}
        fill="none"
        viewBox="0 0 535 529"
      >
        <path
          d={scene.paths.centralCircle}
          stroke={scene.circles.processing.strokeColor}
          strokeWidth="2"
        />
      </svg>

      {/* Industry circle */}
      <svg
        className="absolute"
        style={{
          left: scene.circles.industry.cx - scene.circles.industry.r,
          top: scene.circles.industry.cy - scene.circles.industry.r,
          width: scene.circles.industry.r * 2,
          height: scene.circles.industry.r * 2,
        }}
        fill="none"
        viewBox={`0 0 ${scene.circles.industry.r * 2} ${scene.circles.industry.r * 2}`}
      >
        <circle
          cx={scene.circles.industry.r}
          cy={scene.circles.industry.r}
          r={scene.circles.industry.r - 1}
          stroke={scene.circles.industry.strokeColor}
          strokeWidth="2"
        />
      </svg>

      {/* Consumer circle */}
      <svg
        className="absolute"
        style={{
          left: scene.circles.consumer.cx - scene.circles.consumer.r,
          top: scene.circles.consumer.cy - scene.circles.consumer.r,
          width: scene.circles.consumer.r * 2,
          height: scene.circles.consumer.r * 2,
        }}
        fill="none"
        viewBox={`0 0 ${scene.circles.consumer.r * 2} ${scene.circles.consumer.r * 2}`}
      >
        <circle
          cx={scene.circles.consumer.r}
          cy={scene.circles.consumer.r}
          r={scene.circles.consumer.r - 1}
          stroke={scene.circles.consumer.strokeColor}
          strokeWidth="2"
        />
      </svg>

      {/* Right side gradient path — Green bottom → Consumer */}
      <svg
        className="absolute"
        style={{ left: 720, top: 307, width: 509.5, height: 352 }}
        fill="none"
        viewBox="0 0 509.5 352"
      >
        <path
          d={scene.paths.rightPath}
          stroke="url(#grad-right)"
          strokeLinecap="round"
          strokeWidth="2"
        />
        <defs>
          <linearGradient
            id="grad-right"
            gradientUnits="userSpaceOnUse"
            x1="511.5"
            x2="287.5"
            y1="219"
            y2="219"
          >
            {scene.gradients.rightPath.stops.map((stop, i) => (
              <stop key={i} offset={stop.offset} stopColor={stop.color} />
            ))}
          </linearGradient>
        </defs>
      </svg>

      {/* Labels */}
      <p
        className="absolute text-center text-white text-[13.758px] leading-none"
        style={{
          fontFamily: "'Fellix', sans-serif",
          letterSpacing: "-0.15px",
          left: scene.circles.industry.cx,
          top: scene.circles.industry.cy - 5,
          transform: "translateX(-50%)",
          width: 108,
        }}
      >
        {scene.circles.industry.label}
      </p>
      <p
        className="absolute text-center text-white text-[13.758px] leading-none"
        style={{
          fontFamily: "'Fellix', sans-serif",
          letterSpacing: "-0.15px",
          left: scene.circles.consumer.cx,
          top: scene.circles.consumer.cy - 5,
          transform: "translateX(-50%)",
          width: 108,
        }}
      >
        {scene.circles.consumer.label}
      </p>
    </div>
  );
}
