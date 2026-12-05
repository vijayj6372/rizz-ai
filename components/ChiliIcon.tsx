import React, { useId } from "react";

interface ChiliIconProps {
  size?: number;
  className?: string;
}

export function ChiliIcon({ size = 20, className = "" }: ChiliIconProps) {
  const uid = useId().replace(/:/g, "");
  const bodyGradId = `chiliBody-${uid}`;
  const highlightGradId = `chiliHighlight-${uid}`;
  const stemGradId = `chiliStem-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      width={size}
      height={size}
      aria-hidden="true"
      className={`inline-block shrink-0 select-none ${className}`}
    >
      <defs>
        <linearGradient
          id={bodyGradId}
          x1="12"
          y1="22"
          x2="48"
          y2="54"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FF3B30" />
          <stop offset="52%" stopColor="#E5191F" />
          <stop offset="100%" stopColor="#AE0B13" />
        </linearGradient>
        <linearGradient
          id={highlightGradId}
          x1="16"
          y1="30"
          x2="44"
          y2="48"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.06" />
        </linearGradient>
        <linearGradient
          id={stemGradId}
          x1="44"
          y1="5"
          x2="54"
          y2="24"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#87D93A" />
          <stop offset="60%" stopColor="#4AA72B" />
          <stop offset="100%" stopColor="#2D7819" />
        </linearGradient>
      </defs>

      <path
        d="M52 21c3.5 11.5-2 25.5-14 33-12 7.5-26 3.5-32.5-7-1.6-2.6-2.5-5-2.1-6.2.4-1.1 1.7-.7 3.6.7 5.6 4.1 14 4.8 20.6.4 6.7-4.5 9.6-12.1 10.6-19.7.3-1.8 1.5-2.7 3.3-2.9l10.5 1.7z"
        fill="#7C070C"
        opacity="0.22"
        transform="translate(0 1.4)"
      />

      <path
        d="M52.4 20.4c3.4 11.2-1.8 25.3-13.9 32.9-12.2 7.6-26.2 3.8-32.8-6.6-1.7-2.7-2.6-5.2-2.2-6.3.4-1.1 1.8-.6 3.7.8 5.7 4.2 14.1 4.7 20.7.3 6.8-4.5 9.8-12.3 10.7-20.1.3-1.7 1.4-2.6 3.2-2.8l10.6 1.8z"
        fill={`url(#${bodyGradId})`}
      />

      <path
        d="M41.5 23.6c-.8 7.5-3.8 14.7-9.8 19.3-5.6 4.3-12.5 5.2-18.8 3.2 4.8 4.4 12.1 5.6 18.7 2.2 7.8-4 12.1-13.2 11.9-23.3l-2-1.4z"
        fill={`url(#${highlightGradId})`}
      />

      <ellipse
        cx="47.2"
        cy="29.5"
        rx="2.3"
        ry="5.2"
        transform="rotate(14 47.2 29.5)"
        fill="#FFFFFF"
        opacity="0.28"
      />

      <path
        d="M45.8 16.5c.3-4.6 1.4-8.8 4.2-11.2 1.1-.9 2.7-1.1 3.3-.4.6.7-.1 2-.9 2.8-1.9 1.9-2.5 5.2-2.6 9.3l-4-.5z"
        fill={`url(#${stemGradId})`}
      />

      <path
        d="M36.5 20.2c.6-2.5 2.5-4.3 5-5.1 2.7-.9 6.6-.7 9.8.8 2.4 1.1 4.1 3.3 4.1 5.8 0 1.4-.9 2.2-1.9 1.6-1.3-.8-2.3-.7-3.4.3-1.2 1.1-2.5 1-3.6-.3-1-1.1-2.2-1.2-3.6-.1-1.4 1.1-2.7 1.1-3.9-.2-1-1.1-2.8-1.4-2.5-2.8z"
        fill={`url(#${stemGradId})`}
      />

      <path
        d="M41.2 17.1c2.4-.9 5.5-.8 8.3.4.9.4 1.4-.4.7-1-2.8-1.6-6.2-1.7-9-.6-.8.3-.8 1.4 0 1.2z"
        fill="#B7F072"
        opacity="0.65"
      />
    </svg>
  );
}
