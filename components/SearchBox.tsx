export function SearchBox({ defaultValue = "" }: { defaultValue?: string }) {
  return (
    <form className="search" action="/destinos" method="get" role="search">
      <svg className="search-icon" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="10.5" cy="10.5" r="7" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <path d="M16 16l5 5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      <label htmlFor="q" className="sr-only">Buscar país o región</label>
      <input id="q" name="q" type="search" placeholder="Buscar país o región" defaultValue={defaultValue} autoComplete="off" />
      <button type="submit" className="btn-primary">Buscar</button>
    </form>
  );
}
