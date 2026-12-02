import { Link } from 'react-router-dom'
import { businessPath } from '../../features/catalog'
import { DEFAULT_CITY_CODE } from '../../features/city'
import { useActiveCity } from '../../hooks/useActiveCity'
import { useCatalogStore } from '../../store/catalogStore'
import { Icon } from '../ui/Icon'

/** La rifa es solo para Güira de Melena (la ciudad por defecto). */
const RAFFLE_CITY_CODE = DEFAULT_CITY_CODE
/** Sorteo: 31 de diciembre de 2026, 4:30 p.m. hora de Cuba (UTC-4) = 20:30 UTC. Pasada la hora, la sección desaparece. */
const DRAW_AT_UTC = Date.UTC(2026, 11, 31, 20, 30)
const MIN_BREAD_PRICE = 900

/**
 * Rifa de Los Macus en el Home: una bicimoto eléctrica de premio; cada pan de al menos $900 da un ticket.
 * Lleva a la tienda de Los Macus. Se oculta sola cuando pasa la hora del sorteo.
 */
export function MacuRaffleBanner({ className = '' }: { className?: string }) {
  const businesses = useCatalogStore((state) => state.businesses)
  const { cityCode } = useActiveCity()

  if (cityCode !== RAFFLE_CITY_CODE || Date.now() >= DRAW_AT_UTC) return null

  const macu = businesses.find((business) => /macus/i.test(business.name))
  const content = (
    <>
      <span aria-hidden="true" className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-amber-300/20" />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-10 left-1/3 h-20 w-20 rounded-full bg-white/10" />

      <span aria-hidden="true" className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-[34px] lg:h-20 lg:w-20 lg:text-[44px]">
        🛵
      </span>

      <span className="relative min-w-0 flex-1">
        <span className="inline-block rounded-full bg-amber-300 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-red-800">
          Rifa de Los Macus
        </span>
        <span className="mt-1 block text-[18px] font-extrabold leading-5 lg:text-h2">¡Gana una bicimoto eléctrica!</span>
        <span className="mt-1 block text-caption text-white/90">
          🎟️ Obtén un ticket por cada pan de ${MIN_BREAD_PRICE} o más. Sorteo el 31 de diciembre a las 4:30 p.m.
        </span>
      </span>

      {macu && (
        <span className="relative hidden h-10 shrink-0 items-center gap-1 rounded-full bg-amber-300 px-4 text-[13px] font-bold text-red-800 transition group-hover:translate-x-0.5 sm:flex">
          Participar
          <Icon name="chevron-right" size={16} />
        </span>
      )}
    </>
  )

  const classes = `group relative flex items-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-br from-red-700 via-red-600 to-red-500 p-4 text-white shadow-[0_10px_24px_-14px_rgb(185_28_28/0.9)] ${className}`

  if (!macu) return <section aria-label="Rifa de Los Macus" className={classes}>{content}</section>

  return (
    <Link
      to={businessPath(macu!.id, businesses)}
      aria-label="Rifa de Los Macus: gana una bicimoto eléctrica. Ver la tienda"
      className={`${classes} transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-400/50`}
    >
      {content}
    </Link>
  )
}
