interface BrandMarkProps {
  size?: number;
  className?: string;
}

export function BrandMark({ size = 34, className = '' }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect width="40" height="40" rx="10" fill="#14141A" />
      <rect
        x="0.75"
        y="0.75"
        width="38.5"
        height="38.5"
        rx="9.25"
        stroke="#FF6B1A"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      <path
        d="M11 11H20.5C25.7467 11 30 15.2533 30 20.5C30 25.7467 25.7467 30 20.5 30H11V11Z"
        stroke="#FF6B1A"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <rect x="16.5" y="16.5" width="7" height="7" rx="1.75" fill="#FF6B1A" />
      <rect x="26.5" y="9" width="4.5" height="4.5" rx="1.2" fill="#FF8A47" />
    </svg>
  );
}
