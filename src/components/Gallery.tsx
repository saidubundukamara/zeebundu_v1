import type { Media as MediaDoc } from '@/payload-types'
import { cn } from '@/lib/utils'

import { Media } from './Media'

/**
 * Simple responsive image grid; the first image spans two columns and two rows. With an even
 * number of images the last one is left alone on its row, so it runs two columns wide.
 */
export function Gallery({ images }: { images?: (number | MediaDoc)[] | null }) {
  const docs = (images ?? []).filter((img): img is MediaDoc => typeof img === 'object')
  if (!docs.length) return null
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-4 md:grid-cols-4">
      {docs.map((img, i) => {
        // Two photos sit side by side as equals; from three up, the first one leads
        const pair = docs.length === 2
        const lead = i === 0 && !pair
        const wide = pair || (!lead && i === docs.length - 1 && docs.length % 2 === 0)
        return (
          <li key={img.id} className={cn(lead && 'col-span-2 row-span-2', wide && 'col-span-2')}>
            {/* The photo takes whatever the caption leaves, so tiles in a row stay aligned */}
            <figure className="flex h-full flex-col">
              <Media
                resource={img}
                className={cn(
                  'min-h-0 flex-1 rounded-md',
                  lead ? 'aspect-square md:aspect-auto' : wide ? 'aspect-[2/1]' : 'aspect-square',
                )}
                sizes={
                  lead || wide ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 25vw, 50vw'
                }
              />
              {img.caption && (
                <figcaption className="mt-2 text-xs text-map-ink-soft">{img.caption}</figcaption>
              )}
            </figure>
          </li>
        )
      })}
    </ul>
  )
}
