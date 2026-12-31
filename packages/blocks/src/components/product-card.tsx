import type { ReactNode } from "react"
import { cn } from "@aetherstack/utils"

export interface ProductCardProps {
  name: string
  href: string
  price: ReactNode
  media?: ReactNode
  description?: string
  availability?: string
  actions?: ReactNode
  className?: string
}

/** Actions sit outside the product link so buttons and form controls stay independent. */
export function ProductCard({
  name,
  href,
  price,
  media,
  description,
  availability,
  actions,
  className,
}: ProductCardProps) {
  return (
    <article
      className={cn(
        "bg-card text-card-foreground border-border flex min-w-0 flex-col overflow-hidden rounded-xl border [overflow-wrap:anywhere]",
        className,
      )}
    >
      {media && (
        <div className="bg-muted overflow-hidden [&>img]:aspect-[4/3] [&>img]:w-full [&>img]:object-cover">
          {media}
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-semibold">
            <a
              href={href}
              className="focus-visible:ring-ring rounded-sm underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
            >
              {name}
            </a>
          </h3>
          <div className="font-medium tabular-nums">{price}</div>
        </div>
        {description && (
          <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
        )}
        {availability && <p className="text-muted-foreground text-xs">{availability}</p>}
        {actions && <div className="mt-auto pt-1">{actions}</div>}
      </div>
    </article>
  )
}
