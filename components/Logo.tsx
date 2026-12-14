export function LogoMark({ size = 54 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.9} viewBox="0 0 100 90" aria-hidden="true">
      <path d="M17 3H54C78 3 97 21.5 97 45S78 87 54 87H2Z" fill="var(--coral)" />
      <path d="M1 88C22 84 42 72 56 56C48 74 28 86 8 89Z" fill="#fff" />
      <g transform="translate(50 15) scale(1.3) rotate(45 12 12)">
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
