import React from "react";

interface SectionDividerProps {
  variant?: "line" | "organic-wave";
  className?: string;
}

export function SectionDivider({
  variant = "line",
  className = "",
}: SectionDividerProps) {
  if (variant === "organic-wave") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none relative w-full overflow-hidden leading-none ${className}`}
      >
        <svg
          viewBox="0 0 1440 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block h-[36px] w-full sm:h-[48px] lg:h-[64px]"
        >
          <path
            d="M0 44C180 18 340 8 540 28C740 48 920 56 1120 34C1260 19 1360 16 1440 24V72H0V44Z"
            fill="#FAF7F2"
          />
          <path
            d="M0 54C210 30 390 22 610 40C830 58 1020 62 1230 42C1330 33 1395 30 1440 34V72H0V54Z"
            fill="#FAF7F2"
            fillOpacity="0.65"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`na-section !py-0 ${className}`}
    >
      <div className="h-px w-full bg-[var(--color-border-subtle)]" />
    </div>
  );
}
