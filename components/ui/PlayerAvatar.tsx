import { photoUrl } from '@/lib/photos'
import type { Player } from '@/lib/types'

interface PlayerAvatarProps {
  player: Pick<Player, 'name' | 'alias' | 'number' | 'photo_path'> | null | undefined
  /** Clases de tamaño/forma del círculo (p. ej. "w-9 h-9") */
  className?: string
  /** Qué mostrar si no hay foto: el dorsal o la inicial */
  fallback?: 'number' | 'initial'
  /** Clases del círculo sin foto (fondo, color y tamaño del texto) */
  fallbackClassName?: string
  /** Dorsal a mostrar si difiere del actual (dorsal del split) */
  number?: number | null
  /** Con foto, superponer el dorsal sobre la foto atenuada (por defecto sí) */
  showNumber?: boolean
}

/**
 * Foto de perfil redonda con el dorsal encima (la foto queda de fondo, atenuada);
 * sin foto, dorsal o inicial como hasta ahora.
 */
export default function PlayerAvatar({
  player,
  className = 'w-9 h-9',
  fallback = 'number',
  fallbackClassName = 'bg-[#2a2a2a] text-white text-sm font-black',
  number,
  showNumber = true,
}: PlayerAvatarProps) {
  const url = photoUrl(player?.photo_path)
  const dorsal = number ?? player?.number
  if (url && showNumber && dorsal != null) {
    return (
      <span
        className={`${className} relative block rounded-full overflow-hidden shrink-0 bg-[#1f1f1f]`}
        style={{ containerType: 'inline-size' }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- foto ya comprimida a 512 px en el bucket público */}
        <img
          src={url}
          alt={player ? `Foto de ${player.alias ?? player.name}` : ''}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Velo oscuro: la foto queda de fondo y el dorsal manda */}
        <span aria-hidden className="absolute inset-0 bg-black/50" />
        <span
          className="absolute inset-0 flex items-center justify-center text-white font-black tabular-nums leading-none"
          style={{ fontSize: String(dorsal).length > 2 ? '34cqw' : '42cqw', textShadow: '0 1px 2px rgba(0,0,0,0.9)' }}
        >
          {dorsal}
        </span>
      </span>
    )
  }
  if (url) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- foto ya comprimida a 512 px en el bucket público
      <img
        src={url}
        alt={player ? `Foto de ${player.alias ?? player.name}` : ''}
        loading="lazy"
        decoding="async"
        className={`${className} rounded-full object-cover shrink-0 bg-[#1f1f1f]`}
      />
    )
  }
  const label =
    fallback === 'initial'
      ? (player?.alias ?? player?.name ?? '?').trim().charAt(0).toUpperCase()
      : String(number ?? player?.number ?? '')
  return (
    <span className={`${className} ${fallbackClassName} rounded-full flex items-center justify-center shrink-0 tabular-nums`}>
      {label}
    </span>
  )
}
