"use client"

import * as React from "react"
import useEmblaCarousel, { type UseEmblaCarouselType } from "embla-carousel-react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@aetherstack/utils"
import { Button } from "./button"

type CarouselApi = UseEmblaCarouselType[1]
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>
type CarouselOptions = UseCarouselParameters[0]
type CarouselPlugin = UseCarouselParameters[1]

type EmblaApi = NonNullable<CarouselApi>

interface CarouselProps {
  opts?: CarouselOptions
  plugins?: CarouselPlugin
  orientation?: "horizontal" | "vertical"
  setApi?: (api: CarouselApi) => void
}

type CarouselContextProps = {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0]
  api: CarouselApi
  scrollPrev: () => void
  scrollNext: () => void
  canScrollPrev: boolean
  canScrollNext: boolean
  selectedIndex: number
  snapCount: number
} & CarouselProps

const CarouselContext = React.createContext<CarouselContextProps | null>(null)

function useCarousel() {
  const context = React.useContext(CarouselContext)
  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />")
  }
  return context
}

function isArrowKeyTarget(target: EventTarget): boolean {
  return (
    target instanceof HTMLElement &&
    target.closest(
      "input, textarea, select, [contenteditable=true], [role=slider], [role=listbox], [role=menu], [role=radiogroup], [role=tablist]",
    ) !== null
  )
}

const Carousel = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & CarouselProps
>(
  (
    { orientation = "horizontal", opts, setApi, plugins, className, children, onKeyDown, ...props },
    ref,
  ) => {
    const [carouselRef, api] = useEmblaCarousel(
      { ...opts, axis: orientation === "horizontal" ? "x" : "y" },
      plugins,
    )
    const [canScrollPrev, setCanScrollPrev] = React.useState(false)
    const [canScrollNext, setCanScrollNext] = React.useState(false)
    const [selectedIndex, setSelectedIndex] = React.useState(0)
    const [snapCount, setSnapCount] = React.useState(0)

    const onSelect = React.useCallback((emblaApi: EmblaApi) => {
      setCanScrollPrev(emblaApi.canScrollPrev())
      setCanScrollNext(emblaApi.canScrollNext())
      setSelectedIndex(emblaApi.selectedScrollSnap())
      setSnapCount(emblaApi.scrollSnapList().length)
    }, [])

    const scrollPrev = React.useCallback(() => api?.scrollPrev(), [api])
    const scrollNext = React.useCallback(() => api?.scrollNext(), [api])

    const handleKeyDown = React.useCallback(
      (event: React.KeyboardEvent<HTMLDivElement>) => {
        onKeyDown?.(event)
        // Fields, sliders and menus inside a slide need the arrow keys themselves.
        if (event.defaultPrevented || isArrowKeyTarget(event.target)) return
        const [previousKey, nextKey] =
          orientation === "horizontal" ? ["ArrowLeft", "ArrowRight"] : ["ArrowUp", "ArrowDown"]
        if (event.key === previousKey) {
          event.preventDefault()
          scrollPrev()
        } else if (event.key === nextKey) {
          event.preventDefault()
          scrollNext()
        }
      },
      [onKeyDown, orientation, scrollPrev, scrollNext],
    )

    React.useEffect(() => {
      if (!api || !setApi) return
      setApi(api)
    }, [api, setApi])

    React.useEffect(() => {
      if (!api) return
      onSelect(api)
      api.on("reInit", onSelect)
      api.on("select", onSelect)
      return () => {
        api.off("select", onSelect)
        api.off("reInit", onSelect)
      }
    }, [api, onSelect])

    return (
      <CarouselContext.Provider
        value={{
          carouselRef,
          api,
          opts,
          orientation,
          scrollPrev,
          scrollNext,
          canScrollPrev,
          canScrollNext,
          selectedIndex,
          snapCount,
        }}
      >
        <div
          ref={ref}
          onKeyDown={handleKeyDown}
          className={cn("relative", className)}
          role="region"
          aria-roledescription="carousel"
          {...props}
        >
          {children}
        </div>
      </CarouselContext.Provider>
    )
  },
)
Carousel.displayName = "Carousel"

const CarouselContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const { carouselRef, orientation } = useCarousel()
    return (
      <div ref={carouselRef} className="overflow-hidden">
        <div
          ref={ref}
          className={cn(
            "flex",
            orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col",
            className,
          )}
          {...props}
        />
      </div>
    )
  },
)
CarouselContent.displayName = "CarouselContent"

const CarouselItem = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const { orientation } = useCarousel()
    return (
      <div
        ref={ref}
        role="group"
        aria-roledescription="slide"
        className={cn(
          "min-w-0 shrink-0 grow-0 basis-full",
          orientation === "horizontal" ? "pl-4" : "pt-4",
          className,
        )}
        {...props}
      />
    )
  },
)
CarouselItem.displayName = "CarouselItem"

export type CarouselPreviousProps = React.ComponentProps<typeof Button> & {
  /** Name of the button for screen readers. */
  label?: string
}

const CarouselPrevious = React.forwardRef<HTMLButtonElement, CarouselPreviousProps>(
  (
    { className, variant = "outline", size = "icon", label = "Previous slide", onClick, ...props },
    ref,
  ) => {
    const { orientation, scrollPrev, canScrollPrev } = useCarousel()
    return (
      <Button
        ref={ref}
        variant={variant}
        size={size}
        className={cn(
          "absolute h-8 w-8 rounded-full",
          orientation === "horizontal"
            ? "-left-12 top-1/2 -translate-y-1/2"
            : "-top-12 left-1/2 -translate-x-1/2 rotate-90",
          className,
        )}
        disabled={!canScrollPrev}
        onClick={(event) => {
          onClick?.(event)
          if (!event.defaultPrevented) scrollPrev()
        }}
        {...props}
      >
        <ChevronLeft className="h-4 w-4" />
        <span className="sr-only">{label}</span>
      </Button>
    )
  },
)
CarouselPrevious.displayName = "CarouselPrevious"

export type CarouselNextProps = React.ComponentProps<typeof Button> & {
  /** Name of the button for screen readers. */
  label?: string
}

const CarouselNext = React.forwardRef<HTMLButtonElement, CarouselNextProps>(
  (
    { className, variant = "outline", size = "icon", label = "Next slide", onClick, ...props },
    ref,
  ) => {
    const { orientation, scrollNext, canScrollNext } = useCarousel()
    return (
      <Button
        ref={ref}
        variant={variant}
        size={size}
        className={cn(
          "absolute h-8 w-8 rounded-full",
          orientation === "horizontal"
            ? "-right-12 top-1/2 -translate-y-1/2"
            : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90",
          className,
        )}
        disabled={!canScrollNext}
        onClick={(event) => {
          onClick?.(event)
          if (!event.defaultPrevented) scrollNext()
        }}
        {...props}
      >
        <ChevronRight className="h-4 w-4" />
        <span className="sr-only">{label}</span>
      </Button>
    )
  },
)
CarouselNext.displayName = "CarouselNext"

export interface CarouselDotsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Name of each dot for screen readers. The index starts at 0. */
  getLabel?: (index: number, count: number) => string
}

/** One dot for each stop. Nothing is drawn when every slide already fits. */
const CarouselDots = React.forwardRef<HTMLDivElement, CarouselDotsProps>(
  (
    { className, getLabel = (index, count) => `Go to slide ${index + 1} of ${count}`, ...props },
    ref,
  ) => {
    const { api, selectedIndex, snapCount } = useCarousel()
    if (snapCount < 2) return null
    return (
      <div
        ref={ref}
        role="group"
        aria-label="Slides"
        className={cn("mt-3 flex items-center justify-center", className)}
        {...props}
      >
        {Array.from({ length: snapCount }, (_, index) => (
          <button
            key={index}
            type="button"
            aria-label={getLabel(index, snapCount)}
            aria-current={index === selectedIndex ? "true" : undefined}
            onClick={() => api?.scrollTo(index)}
            className="focus-visible:ring-ring group/dot flex h-6 min-w-6 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2"
          >
            <span
              aria-hidden="true"
              className="bg-input group-hover/dot:bg-muted-foreground group-aria-[current=true]/dot:bg-primary h-2 w-2 rounded-full transition-[width,background-color] duration-200 group-aria-[current=true]/dot:w-5 motion-reduce:transition-none"
            />
          </button>
        ))}
      </div>
    )
  },
)
CarouselDots.displayName = "CarouselDots"

export {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  CarouselDots,
  useCarousel,
}
export type { CarouselApi }
