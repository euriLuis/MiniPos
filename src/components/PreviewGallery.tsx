import PhoneMockup from './PhoneMockup';

const screens = [
  { label: 'Venta', title: 'Registra ventas', note: 'Añade productos y confirma el total.' },
  { label: 'Resumen', title: 'Consulta el resumen', note: 'Revisa ingresos y productos vendidos.' },
  { label: 'IPV', title: 'Revisa tu IPV', note: 'Consulta inicio, entradas, ventas, mermas y final.' },
  { label: 'Inventario', title: 'Busca productos', note: 'Encuéntralos por nombre o código de barras.' },
  { label: 'Historial', title: 'Consulta el historial', note: 'Revisa ventas y movimientos por fecha.' },
] as const;

export default function PreviewGallery() {
  return <div data-gallery>
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-semibold uppercase tracking-[.1em] text-violet">Capturas de la app</p>
      <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-5xl">Ve cómo se registran ventas y existencias.</h2>
      <p className="mt-5 text-base leading-7 text-muted">Explora las vistas de Venta, Resumen, IPV, Inventario e Historial.</p>
    </div>
    <div className="gallery-stage">
      <div className="gallery-phones">
        {screens.map((screen, index) => <div key={screen.label} data-slot={index === 0 ? 2 : [0, 1, 3, 4][index - 1]} aria-hidden={index !== 0} className={`gallery-phone ${index === 0 ? 'is-active' : ''}`}>
          <PhoneMockup id={`mockup-galeria-${screen.label.toLowerCase()}`} screen={screen.label} />
        </div>)}
      </div>
      <button type="button" className="gallery-arrow gallery-arrow-prev" aria-label="Ver captura anterior" data-gallery-prev><span aria-hidden="true">‹</span></button>
      <button type="button" className="gallery-arrow gallery-arrow-next" aria-label="Ver captura siguiente" data-gallery-next><span aria-hidden="true">›</span></button>
    </div>
    <div className="mt-8 flex flex-wrap justify-center gap-2" role="group" aria-label="Elegir vista de MiniPOS">
      {screens.map((screen, index) => <button key={screen.label} type="button" data-gallery-tab={index} data-title={screen.title} data-note={screen.note} aria-pressed={index === 0} className={`min-h-12 cursor-pointer rounded-full border px-5 text-sm font-semibold transition-colors ${index === 0 ? 'border-violet bg-violet text-white' : 'border-[#ddd4f2] bg-white hover:border-violet'}`}>{screen.label}</button>)}
    </div>
    <p className="mt-5 text-center text-sm text-muted" aria-live="polite" data-gallery-note><strong className="text-ink">{screens[0].title}.</strong> {screens[0].note}</p>
  </div>;
}
