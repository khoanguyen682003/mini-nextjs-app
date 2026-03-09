"use client"

import * as React from "react"
import useEmblaCarousel, {
  type UseEmblaCarouselType,
} from "embla-carousel-react"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

type CarouselApi = UseEmblaCarouselType[1]
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>
type CarouselOptions = UseCarouselParameters[0]
type CarouselPlugin = UseCarouselParameters[1]

type CarouselProps = {
  opts?: CarouselOptions
  plugins?: CarouselPlugin
  orientation?: "horizontal" | "vertical"
  setApi?: (api: CarouselApi) => void
}

type CarouselContextProps = {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0]
  api: ReturnType<typeof useEmblaCarousel>[1]
  scrollPrev: () => void
  scrollNext: () => void
  canScrollPrev: boolean
  canScrollNext: boolean
  selectedIndex: number | null
} & CarouselProps

const CarouselContext = React.createContext<CarouselContextProps | null>(null)

function useCarousel() {
  const context = React.useContext(CarouselContext)

  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />")
  }

  return context
}

function Carousel({
  orientation = "horizontal",
  opts,
  setApi,
  plugins,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & CarouselProps) {
  const defaultOpts: CarouselOptions = {
    containScroll: "trimSnaps",
    dragFree: false,
    align: "center",
    skipSnaps: false,
    ...(opts ?? {}),
  }

  const [carouselRef, api] = useEmblaCarousel(
    {
      ...defaultOpts,
      axis: orientation === "horizontal" ? "x" : "y",
    },
    plugins
  )
  const [canScrollPrev, setCanScrollPrev] = React.useState(false)
  const [canScrollNext, setCanScrollNext] = React.useState(false)
  const [selectedIndex, setSelectedIndex] = React.useState<number | null>(null)

  const onSelect = React.useCallback((api: CarouselApi) => {
    if (!api) return
    setCanScrollPrev(api.canScrollPrev())
    setCanScrollNext(api.canScrollNext())
    try {
      setSelectedIndex(api.selectedScrollSnap())
    } catch {
      setSelectedIndex(null)
    }
  }, [])

  const scrollPrev = React.useCallback(() => {
    api?.scrollPrev()
  }, [api])

  const scrollNext = React.useCallback(() => {
    api?.scrollNext()
  }, [api])

  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault()
        scrollPrev()
      } else if (event.key === "ArrowRight") {
        event.preventDefault()
        scrollNext()
      }
    },
    [scrollPrev, scrollNext]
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
      api?.off("select", onSelect)
      api?.off("reInit", onSelect)
    }
  }, [api, onSelect])

  return (
    <CarouselContext.Provider
      value={{
        carouselRef,
        api: api,
        opts: defaultOpts,
        orientation:
          orientation || (opts?.axis === "y" ? "vertical" : "horizontal"),
        scrollPrev,
        scrollNext,
        canScrollPrev,
        canScrollNext,
        selectedIndex,
      }}
    >
      <div
        onKeyDownCapture={handleKeyDown}
        className={cn("relative mb-10", className)}
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  )
}

function CarouselContent({ className, ...props }: React.ComponentProps<"div">) {
  const { carouselRef, orientation } = useCarousel()

  return (
    <div
      ref={carouselRef}
      // touchAction giúp embla nhận swipe ngang/vertical ổn định
      className="overflow-hidden w-full -ml-3"
      style={{ touchAction: orientation === "horizontal" ? "pan-y" : "pan-x" }}
      data-slot="carousel-content"
    >
      <div
        className={cn(
          "flex items-stretch",
          orientation === "horizontal" ? "flex-row" : "flex-col",
          className
        )}
        {...props}
      />
    </div>
  )
}

/**
 * CarouselItem:
 * - index?: number để so sánh với selectedIndex
 * - activeOffset?: tailwind class string để dịch active item (vd: "-mt-[20px]")
 * - showAll?: boolean => nếu true, hiển thị tất cả item (không ẩn non-active)
 * - style prop dùng để set minWidth/maxWidth/minHeight/maxHeight
 */
function CarouselItem({
  className,
  style,
  index,
  children,
  activeOffset,
  showAll = false,
  ...props
}: React.ComponentProps<"div"> & { index?: number; activeOffset?: string; showAll?: boolean }) {
  const { orientation, selectedIndex } = useCarousel()

  const isActive = typeof index === "number" && selectedIndex === index

  // baseStyle nhẹ nhàng, kích thước thực tế do caller truyền vào (style prop)
  const baseStyle: React.CSSProperties = orientation === "horizontal" ? {} : { width: "100%" }

  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn(
        "flex-shrink-0 flex-grow-0 ",
        orientation === "horizontal" ? "pl-4" : "pt-4",
        className
      )}
      style={{ ...baseStyle, ...(style ?? {}) }}
      {...props}
    >
      <div
        aria-hidden={!isActive && !showAll}
        className={cn(
          "w-full h-full transition-all duration-200 ease-in-out",
          showAll
            ? "opacity-100 pointer-events-auto scale-100"
            : !isActive
            ? "opacity-0 pointer-events-none scale-95"
            : "opacity-100 pointer-events-auto scale-100",
          isActive && activeOffset ? activeOffset : ""
        )}
      >
        {children}
      </div>
    </div>
  )
}

function CarouselPrevious({
  className,
  variant = "outline",
  size = "icon",
  ...props
}: React.ComponentProps<typeof Button>) {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel()

  return (
    <Button
      data-slot="carousel-previous"
      variant={variant}
      size={size}
      className={cn(
        "absolute z-10 size-8 rounded-full -mt-35 -ml-5",
        orientation === "horizontal"
          ? "top-1/2 -left-10 -translate-y-1/2"
          : "-top-12 left-1/2 -translate-x-1/2 rotate-90",
        className
      )}
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      {...props}
    >
      <ArrowLeft />
      <span className="sr-only">Previous slide</span>
    </Button>
  )
}

function CarouselNext({
  className,
  variant = "outline",
  size = "icon",
  ...props
}: React.ComponentProps<typeof Button>) {
  const { orientation, scrollNext, canScrollNext } = useCarousel()

  return (
    <Button
      data-slot="carousel-next"
      variant={variant}
      size={size}
      className={cn(
        "absolute z-10 size-8 rounded-full -mt-35",
        orientation === "horizontal"
          ? "top-1/2 -right-10 -translate-y-1/2"
          : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90",
        className
      )}
      disabled={!canScrollNext}
      onClick={scrollNext}
      {...props}
    >
      <ArrowRight />
      <span className="sr-only">Next slide</span>
    </Button>
  )
}

export {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
}
