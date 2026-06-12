interface HeadphonesIllustrationProps {
  className?: string;
  color?: string;
}

export function HeadphonesIllustration({ className, color = "#fff" }: HeadphonesIllustrationProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity: 0.85 }}
    >
      <defs>
        <linearGradient id="bandGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0.8" />
        </linearGradient>
      </defs>
      {/* Headband */}
      <path
        d="M50 90 Q100 30 150 90"
        stroke="url(#bandGrad)"
        strokeWidth="10"
        strokeLinecap="round"
      />
      {/* Headband padding underside */}
      <path
        d="M60 80 Q100 40 140 80"
        stroke={color}
        strokeWidth="14"
        strokeLinecap="round"
        opacity="0.15"
      />
      {/* Left ear cup */}
      <rect x="18" y="80" rx="16" ry="16" width="44" height="68" fill={color} opacity="0.12" />
      <rect x="22" y="84" rx="12" ry="12" width="36" height="60" fill={color} opacity="0.25" />
      <rect x="22" y="84" rx="12" ry="12" width="36" height="60" stroke={color} strokeWidth="1.5" opacity="0.4" />
      {/* Left ear cup accent ring */}
      <circle cx="40" cy="114" r="12" stroke={color} strokeWidth="1" opacity="0.2" />
      {/* Right ear cup */}
      <rect x="138" y="80" rx="16" ry="16" width="44" height="68" fill={color} opacity="0.12" />
      <rect x="142" y="84" rx="12" ry="12" width="36" height="60" fill={color} opacity="0.25" />
      <rect x="142" y="84" rx="12" ry="12" width="36" height="60" stroke={color} strokeWidth="1.5" opacity="0.4" />
      {/* Right ear cup accent ring */}
      <circle cx="160" cy="114" r="12" stroke={color} strokeWidth="1" opacity="0.2" />
      {/* Hinge left */}
      <rect x="50" y="74" rx="3" ry="3" width="8" height="14" fill={color} opacity="0.5" />
      {/* Hinge right */}
      <rect x="142" y="74" rx="3" ry="3" width="8" height="14" fill={color} opacity="0.5" />
      {/* Glow dot left */}
      <circle cx="34" cy="108" r="3" fill={color} opacity="0.5" />
      <circle cx="34" cy="108" r="6" fill={color} opacity="0.15" />
      {/* Glow dot right */}
      <circle cx="166" cy="108" r="3" fill={color} opacity="0.5" />
      <circle cx="166" cy="108" r="6" fill={color} opacity="0.15" />
    </svg>
  );
}
