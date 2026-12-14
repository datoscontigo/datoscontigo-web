// Banderas circulares (flag-icons, MIT). Destinos regionales sin ISO usan la bandera de la UE.
export function Flag({ iso2, size = 36 }: { iso2: string | null; size?: number }) {
  const code = (iso2 ?? "eu").toLowerCase();
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/flags/${code}.svg`} alt="" width={size} height={size} className="flag" loading="lazy" />
  );
}
