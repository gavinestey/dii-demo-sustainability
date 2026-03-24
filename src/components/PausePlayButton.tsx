"use client";

interface PausePlayButtonProps {
  isPaused: boolean;
  onToggle: () => void;
}

function PauseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <rect x="2" y="1" width="3" height="12" rx="1" fill="currentColor" />
      <rect x="9" y="1" width="3" height="12" rx="1" fill="currentColor" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M3 1.5L12 7L3 12.5V1.5Z" fill="currentColor" />
    </svg>
  );
}

export function PausePlayButton({ isPaused, onToggle }: PausePlayButtonProps) {
  return (
    <button
      onClick={onToggle}
      aria-label={isPaused ? "Play animation" : "Pause animation"}
      className="fixed bottom-8 left-8 flex items-center gap-2 px-5 py-2.5 rounded-full text-white cursor-pointer uppercase text-[13px] tracking-[0.08em] z-[200] transition-colors duration-200 border border-white/[0.18] bg-white/[0.06] backdrop-blur-sm hover:bg-white/[0.12] hover:border-white/[0.35]"
      style={{ fontFamily: "'Fellix', sans-serif" }}
    >
      {isPaused ? <PlayIcon /> : <PauseIcon />}
      {isPaused ? "Play" : "Pause"}
    </button>
  );
}
