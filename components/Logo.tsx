export function LogoMark({ size = 50 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.86} viewBox="0 0 64 55" aria-hidden="true">
      <path d="M10 3h24c16 0 27 10.8 27 24.5S50 52 34 52H2L10 3z" fill="var(--coral)" />
      <path d="M5 47C17 44 29 37 38 26" stroke="#fff" strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <g transform="translate(36 6) rotate(45 12 12) scale(1.05)">
        <path
          d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"
          fill="var(--teal)"
        />
      </g>
    </svg>
  );
}

export function Logo() {
  return (
    <span className="logo">
      <LogoMark />
      <span className="logo-word">
        <span className="logo-datos">Datos</span>
        <span className="logo-contigo">Contigo</span>
      </span>
    </span>
  );
}
