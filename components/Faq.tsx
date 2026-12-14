const items = [
  { q: "¿Qué es una eSIM y cómo funciona?", a: "Es una SIM digital integrada en tu teléfono. En lugar de un chip físico, la instalas escaneando un código QR que te enviamos por correo. Tu línea local sigue funcionando." },
  { q: "¿Cómo sé si mi teléfono es compatible?", a: "La mayoría de los iPhone desde XS/XR, Samsung Galaxy S20 en adelante, Google Pixel 3 en adelante y Huawei P40 en adelante. El equipo debe estar liberado. Marca *#06#: si aparece un EID, es compatible." },
  { q: "¿Puedo compartir datos por hotspot?", a: "Sí. Todos los planes incluyen hotspot sin costo adicional." },
  { q: "¿Cuándo se activan los datos?", a: "Cuando enciendes la conexión de la eSIM en el país de destino. Puedes instalarla antes de viajar." },
  { q: "¿Qué métodos de pago aceptan?", a: "Tarjetas de crédito y débito internacionales (Visa, Mastercard, Amex) y criptomonedas." },
  { q: "¿Puedo recargar si se me acaban los datos?", a: "Sí. Compras un plan adicional para la misma eSIM, sin instalar una nueva." }
];

export function Faq() {
  return (
    <section id="preguntas" className="container faq">
      <h2 className="faq-title">Preguntas frecuentes</h2>
      <div className="faq-list">
        {items.map((it) => (
          <details key={it.q}>
            <summary>{it.q}</summary>
            <p>{it.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
