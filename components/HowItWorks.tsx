const steps = [
  {
    label: "Elige tu destino",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">
        <path d="M24 44s14-13.2 14-24a14 14 0 1 0-28 0c0 10.8 14 24 14 24z" fill="none" stroke="var(--coral)" strokeWidth="3.5" strokeLinejoin="round" />
        <circle cx="24" cy="20" r="5.5" fill="none" stroke="var(--coral)" strokeWidth="3.5" />
      </svg>
    )
  },
  {
    label: "Selecciona datos y duración",
    icon: (
      <svg width="64" height="48" viewBox="0 0 64 48" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={4 + i * 15} y={34 - i * 9} width="10" height={12 + i * 9} rx="3" fill="var(--coral)" />
        ))}
      </svg>
    )
  },
  {
    label: "Instala tu eSIM",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="var(--coral)" strokeWidth="3.5">
        <rect x="5" y="5" width="15" height="15" rx="3" />
        <rect x="28" y="5" width="15" height="15" rx="3" />
        <rect x="5" y="28" width="15" height="15" rx="3" />
        <path d="M28 28h6v6h-6zM37 37h6v6h-6zM37 28h6M28 40v3" strokeLinejoin="round" />
      </svg>
    )
  }
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="container">
      <div className="how">
        <h2 className="how-title">Cómo funciona</h2>
        <ol className="how-steps">
          {steps.map((s, i) => (
            <li key={s.label} className="how-step">
              <span className="how-icon">{s.icon}</span>
              <span>
                <span className="sr-only">Paso {i + 1}: </span>
                {s.label}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
