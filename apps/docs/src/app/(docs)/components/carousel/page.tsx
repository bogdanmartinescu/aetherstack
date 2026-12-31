import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  CarouselDots,
} from "@aetherstack/ui"
import { ComponentPage } from "@/components/component-page"
import { CAROUSEL_SOURCE } from "@/lib/registry-source"

const MANUAL_SOURCE = CAROUSEL_SOURCE

export default function CarouselPage() {
  return (
    <ComponentPage
      name="Carousel"
      description="A touch-friendly slider built on Embla Carousel with prev/next navigation and full keyboard accessibility. Supports horizontal and vertical orientations and an optional external API handle."
      features={[
        "Horizontal and vertical orientations",
        "Keyboard accessible",
        "Prev/Next button controls",
        "Built on embla-carousel-react",
      ]}
      preview={
        <div className="w-full max-w-xs px-12">
          <Carousel>
            <CarouselContent>
              {[1, 2, 3].map((n) => (
                <CarouselItem key={n}>
                  <div className="border-border bg-muted text-muted-foreground flex h-32 items-center justify-center rounded-lg border text-2xl font-bold">
                    {n}
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      }
      previewCode={`import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel"

export function CarouselDemo() {
  return (
    <div className="w-full max-w-xs px-12">
      <Carousel>
        <CarouselContent>
          {[1, 2, 3].map((n) => (
            <CarouselItem key={n}>
              <div className="flex h-32 items-center justify-center rounded-lg border bg-muted text-2xl font-bold">
                {n}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  )
}`}
      cliInstall={`npx @aetherstack/cli add carousel`}
      manualInstallCode={MANUAL_SOURCE}
      manualSteps={[
        {
          title: "Install dependencies",
          code: `npm install embla-carousel-react lucide-react`,
          filename: "terminal",
        },
      ]}
      examples={[
        {
          title: "Multi-item per view",
          description: "Show multiple slides at once using basis classes on CarouselItem.",
          preview: (
            <div className="w-full max-w-sm px-12">
              <Carousel>
                <CarouselContent>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <CarouselItem key={n} className="basis-1/3">
                      <div className="border-border bg-muted text-muted-foreground flex h-24 items-center justify-center rounded-lg border text-lg font-bold">
                        {n}
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            </div>
          ),
          code: `<Carousel>
  <CarouselContent>
    {items.map((item) => (
      <CarouselItem key={item.id} className="basis-1/3">
        <Card>{item.content}</Card>
      </CarouselItem>
    ))}
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>`,
        },
        {
          title: "Loop mode",
          description: "Pass opts to Embla to enable infinite loop scrolling.",
          preview: (
            <div className="w-full max-w-xs px-12">
              <Carousel opts={{ loop: true }}>
                <CarouselContent>
                  {["A", "B", "C"].map((s) => (
                    <CarouselItem key={s}>
                      <div className="border-border bg-muted text-muted-foreground flex h-28 items-center justify-center rounded-lg border text-2xl font-bold">
                        {s}
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            </div>
          ),
          code: `<Carousel opts={{ loop: true }}>
  <CarouselContent>
    {slides.map((slide) => (
      <CarouselItem key={slide.id}>{slide.content}</CarouselItem>
    ))}
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>`,
        },
        {
          title: "With dots",
          description: "CarouselDots draws one dot for each stop, and none when every slide fits.",
          preview: (
            <div className="w-full max-w-sm">
              <Carousel>
                <CarouselContent>
                  {["Plan", "Build", "Ship"].map((step) => (
                    <CarouselItem key={step}>
                      <div className="border-border bg-muted flex h-28 items-center justify-center rounded-lg border text-lg font-semibold">
                        {step}
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselDots />
              </Carousel>
            </div>
          ),
          code: `<Carousel>
  <CarouselContent>
    {["Plan", "Build", "Ship"].map((step) => (
      <CarouselItem key={step}>
        <div className="border-border bg-muted flex h-28 items-center justify-center rounded-lg border text-lg font-semibold">
          {step}
        </div>
      </CarouselItem>
    ))}
  </CarouselContent>
  <CarouselDots />
</Carousel>`,
        },
      ]}
      props={[]}
      propGroups={[
        {
          title: "Carousel",
          props: [
            {
              name: "opts",
              type: "EmblaOptionsType",
              description:
                "Options passed directly to Embla Carousel (e.g. loop, align, skipSnaps).",
            },
            {
              name: "orientation",
              type: '"horizontal" | "vertical"',
              default: '"horizontal"',
              description: "Scroll axis of the carousel.",
            },
            {
              name: "setApi",
              type: "(api: CarouselApi) => void",
              description: "Callback to receive the Embla API instance for programmatic control.",
            },
            {
              name: "plugins",
              type: "EmblaPluginType[]",
              description: "Embla plugins array (e.g. Autoplay).",
            },
          ],
        },
        {
          title: "CarouselItem",
          props: [
            {
              name: "className",
              type: "string",
              description: "Use basis-* classes (e.g. basis-1/3) to show multiple slides per view.",
            },
          ],
        },
        {
          title: "CarouselPrevious / CarouselNext",
          props: [
            {
              name: "label",
              type: "string",
              default: '"Previous slide" / "Next slide"',
              description: "Name of the button for screen readers.",
            },

            {
              name: "variant",
              type: "ButtonVariant",
              default: '"outline"',
              description: "Button variant passed to the underlying Button component.",
            },
            {
              name: "size",
              type: "ButtonSize",
              default: '"icon"',
              description: "Button size passed to the underlying Button component.",
            },
          ],
        },
      ]}
      a11yNotes={[
        "The root Carousel element has role='region' and aria-roledescription='carousel'.",
        "Each CarouselItem has role='group' and aria-roledescription='slide'.",
        "CarouselPrevious and CarouselNext contain sr-only text for screen reader announcement.",
        "Arrow key navigation (left/right) is handled via onKeyDownCapture on the root element.",
      ]}
    />
  )
}
