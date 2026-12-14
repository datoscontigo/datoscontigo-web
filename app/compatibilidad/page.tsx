import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compatibilidad",
  description: "Verifica si tu teléfono es compatible con eSIM antes de comprar."
};

const brands = [
  { brand: "iPhone", models: "XR, XS y posteriores, incluidos SE (2.ª y 3.ª generación). Los equipos vendidos en China continental no admiten eSIM." },
  { brand: "Samsung Galaxy", models: "Serie S20 y posteriores, Note 20, Z Fold y Z Flip. Algunos modelos de serie A recientes." },
  { brand: "Google Pixel", models: "Pixel 3 y posteriores (en Pixel 3 y 3a depende del país de compra)." },
  { brand: "Otros", models: "Motorola, Xiaomi, Oppo y Huawei tienen modelos compatibles; varía según versión y región." }
];

export default function Compatibilidad() {
  return (
    <section className="container section page-top narrow">
      <h1 className="page-title">Compatibilidad</h1>
      <p className="lead">
        Tu teléfono debe admitir eSIM y estar liberado. La forma más rápida de comprobarlo: marca <strong>*#06#</strong>.
        Si aparece un número <strong>EID</strong>, tu equipo admite eSIM.
      </p>
      <div className="compat">
        {brands.map((b) => (
          <div key={b.brand} className="compat-row">
            <h2>{b.brand}</h2>
            <p>{b.models}</p>
          </div>
        ))}
      </div>
      <div className="note">
        <strong>Equipo bloqueado por operador.</strong> Si tu teléfono fue financiado o comprado con plan, pide a tu operador
        que lo libere antes de viajar. Sin eso la eSIM no se activará.
      </div>
    </section>
  );
}
