type LogoProps = {
  className?: string;
  variant?: "default" | "footer";
  showTagline?: boolean;
};

export function Logo({
  className = "h-12 w-auto",
  variant = "default",
  showTagline = false,
}: LogoProps) {
  const gradientId = variant === "footer" ? "goldGradFooter" : "goldGradNav";

  return (
    <div className="flex flex-col">
      <svg
        className={className}
        viewBox="0 0 220 76"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Logo DentalGi"
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1="65"
            y1="8"
            x2="195"
            y2="68"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F3DC7A" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#B88E2D" />
          </linearGradient>
        </defs>
        <path
          d="M84 30 C83 18, 92 12, 108 13 C121 14, 130 19, 138 22 C148 16, 163 11, 177 15 C189 19, 194 31, 189 45 C184 59, 177 70, 166 71 C156 72, 151 57, 143 57 C135 57, 130 72, 120 71 C109 70, 102 58, 96 47"
          stroke={`url(#${gradientId})`}
          strokeWidth="5.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M188 9 L191 18 L200 21 L191 24 L188 33 L185 24 L176 21 L185 18 Z"
          fill={`url(#${gradientId})`}
        />
        <path
          d="M204 4 L206 10 L212 12 L206 14 L204 20 L202 14 L196 12 L202 10 Z"
          fill={`url(#${gradientId})`}
        />
        <path
          d="M172 6 L173.5 10 L177.5 11.5 L173.5 13 L172 17 L170.5 13 L166.5 11.5 L170.5 10 Z"
          fill={`url(#${gradientId})`}
        />
        <text
          x="8"
          y="47"
          fill="#000000"
          fontSize="31"
          fontWeight="400"
          letterSpacing="-0.5"
          style={{ fontFamily: "var(--font-sans), sans-serif" }}
        >
          Dental
        </text>
        <text
          x="114"
          y="47"
          fill="#000000"
          fontSize="31"
          fontWeight="800"
          letterSpacing="-0.5"
          style={{ fontFamily: "var(--font-sans), sans-serif" }}
        >
          Gi
        </text>
      </svg>
      {showTagline ? (
        <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Consultorio de Especialidades Dentales
        </span>
      ) : null}
    </div>
  );
}
