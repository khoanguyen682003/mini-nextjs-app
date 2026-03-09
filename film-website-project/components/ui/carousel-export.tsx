// components/ui/carousel-export.tsx
"use client";

import * as React from "react";
import Image from "next/image";

import { Card, CardContent } from "./card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./carousel";

type Props = {
  className?: string;
  itemCount?: number;
  itemWidth?: string;
  itemHeight?: string;
  activeOffset?: string;
  showAll?: boolean;
  visibleCount?: number;
  trackOffset?: string;
  items?: { id: number; title: string; image: string }[];
  setApi?: (api: any) => void;
};

export function CarouselDemo({
  className,
  itemCount = 100,
  itemWidth,
  itemHeight = "auto",
  activeOffset,
  showAll,
  visibleCount,
  trackOffset,
  items,
  setApi, // optional forward
}: Props) {
  const resolvedOffset = activeOffset ?? "-mt-10 -ml-[18px]";

  // --- responsive visible count logic ---
  const [responsiveCount, setResponsiveCount] = React.useState<number | null>(null);
  const [emblaApi, setEmblaApi] = React.useState<any | null>(null);

  React.useEffect(() => {
    function calcCount(width: number) {
      if (width <= 575) return 1;
      else if (width >= 576 && width <= 767) return 2;
      else if (width >= 768 && width <= 991) return 3;
      else if (width >= 992 && width <= 1199) return 6;
      else return 6;
    }

    const apply = () => setResponsiveCount(calcCount(window.innerWidth));
    apply();
    window.addEventListener("resize", apply);
    return () => window.removeEventListener("resize", apply);
  }, []);

  // forward either parent's setApi or our internal setter to Carousel component
  const carouselSetApi = setApi ?? setEmblaApi;

  // When responsiveCount changes, re-init embla to recalc snaps/sizes
  React.useEffect(() => {
    if (emblaApi && typeof emblaApi.reInit === "function") {
      // schedule reInit so DOM updates (style changes) take effect first
      setTimeout(() => {
        try {
          emblaApi.reInit();
        } catch (e) {
          // ignore reinit errors
        }
      }, 0);
    }
  }, [responsiveCount, emblaApi]);

  const visibleCountResolved =
    typeof visibleCount === "number" && visibleCount > 0
      ? visibleCount
      : itemWidth
      ? undefined
      : 6;

  // effectiveVisibleCount: priority -> visibleCount prop > responsiveCount > undefined
  const effectiveVisibleCount =
    typeof visibleCount === "number" && visibleCount > 0 ? visibleCount : responsiveCount ?? undefined;

  // compute item width: if responsiveCount present, always use percent by it
  let computedItemWidthBase: string;
  if (itemWidth === "20%") {
    computedItemWidthBase = "100vw";
  } else if (typeof effectiveVisibleCount === "number" && effectiveVisibleCount > 0) {
    computedItemWidthBase = `${100 / effectiveVisibleCount}%`;
  } else if (itemWidth) {
    computedItemWidthBase = itemWidth;
  } else {
    computedItemWidthBase = itemWidth ?? (visibleCountResolved ? `${100 / visibleCountResolved}%` : "100%");
  }

  const showAllResolved =
    typeof showAll === "boolean"
      ? showAll
      : Boolean(itemWidth) || Boolean(visibleCountResolved && visibleCountResolved > 1);

  const data =
    items ??
    Array.from({ length: itemCount }).map((_, index) => ({
      id: index + 1,
      title: `Movie ${index + 1}`,
      image: `/movie-${(index % 10) + 1}.jpg`,
    }));

  return (
    // pass carouselSetApi so caller (or our state) receives embla api
    <Carousel className={className} setApi={carouselSetApi}>
      <div style={trackOffset ? { marginLeft: trackOffset } : undefined}>
        <CarouselContent>
          {data.map((item, index) => {
            const computedItemWidth = computedItemWidthBase;

            return (
              <CarouselItem
                key={item.id ?? index}
                index={index}
                activeOffset={resolvedOffset}
                showAll={showAllResolved}
                style={{
                  minWidth: computedItemWidth,
                  maxWidth: computedItemWidth,
                  minHeight: itemHeight,
                  maxHeight: itemHeight,
                }}
              >
                <div className="p-1 w-57.5">
                  <Card className="w-full -ml-5 border-none bg-transparent">
                    <CardContent className="p-0 w-full ml-10">
                      <div
                        className={`relative w-full h-full bg-gray-800 rounded-xl overflow-hidden shadow-lg transition-transform group ${
                          computedItemWidth === "100vw" ? "carousel-film" : "hover:scale-105"
                        }`}
                      >
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className={
                            computedItemWidth === "100vw"
                              ? "object-contain object-center z-10"
                              : "object-cover object-center z-10"
                          }
                          sizes={
                            computedItemWidth === "100vw"
                              ? "100vw"
                              : "(max-width: 640px) 100px, (max-width: 1024px) 200px, 247px"
                          }
                          priority={index === 0 && computedItemWidth === "100vw"}
                        />

                        {/* --- OVERLAY --- */}
                        <div
                          className="absolute inset-0 flex items-center justify-center translate-y-[-22%] bg-black/50 opacity-0 transition-all duration-200 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto z-10 -mt-5"
                          aria-hidden="true"
                        >
                          <a
                            href={`/watch?id=${item.id}${(item as any).type ? `&type=${(item as any).type}` : ""}`}
                            className="w-20 h-20 rounded-full bg-red-600 flex items-center justify-center shadow-lg transform scale-90 transition-transform duration-200 hover:scale-100"
                            aria-label="Open trailer"
                          >
                            <svg width="28" height="28" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                              <path d="M8 5v14l11-7z" fill="white" />
                            </svg>
                          </a>
                        </div>

                        <div className="absolute bottom-0 w-full bg-black/60 text-white text-center text-sm py-1 z-20">
                          {item.title}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            );
          })}
        </CarouselContent>
      </div>

      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}

export default CarouselDemo;
