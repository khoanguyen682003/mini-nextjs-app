"use client";

import React, { useEffect, useRef, useState } from "react";
import ReactDOM from "react-dom";
import Image from "next/image";
import { getTMDB } from "@/lib/tmdb";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "./carousel"; // đảm bảo path đúng

type TMDBMovie = {
  id: number;
  title?: string;
  name?: string;
  backdrop_path?: string;
  poster_path?: string;
  overview?: string;
  release_date?: string;
};

export function BadgeInfo() {
  const [trending, setTrending] = useState<TMDBMovie[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [targetEl, setTargetEl] = useState<Element | null>(null);

  const innerApiRef = useRef<any>(null);

  // fetch trending
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await getTMDB("/trending/movie/week");
        if (!mounted) return;
        setTrending(Array.isArray(data?.results) ? data.results : []);
      } catch (err) {
        console.error("BadgeInfo fetch:", err);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  // find banner carousel DOM to portal into
  useEffect(() => {
    const el = document.querySelector('[data-slot="carousel"]');
    setTargetEl(el);
  }, []);

  // called when inner carousel (right side) provides its api
  function handleInnerApi(api: any) {
    innerApiRef.current = api;

    const onSelectInner = () => {
      try {
        const idx = api.selectedScrollSnap();
        if (typeof idx === "number") {
          setSelectedIndex(idx);
          // đồng bộ lên banner (nếu banner api đã có)
          const bannerApi = (window as any).__BANNER_EMBLA;
          if (bannerApi && typeof bannerApi.scrollTo === "function") {
            bannerApi.scrollTo(idx);
          }
        }
      } catch {
        /* ignore */
      }
    };

    // initial and listeners
    onSelectInner();
    api.on("select", onSelectInner);
    api.on("reInit", onSelectInner);

    // also try to attach banner listener if banner api exists (so when banner changed externally we reflect it)
    const bannerApi = (window as any).__BANNER_EMBLA;
    if (bannerApi) {
      const onBannerSelect = () => {
        try {
          const bIdx = bannerApi.selectedScrollSnap();
          if (typeof bIdx === "number") {
            setSelectedIndex(bIdx);
            // scroll inner to that index
            if (innerApiRef.current && typeof innerApiRef.current.scrollTo === "function") {
              innerApiRef.current.scrollTo(bIdx);
            }
          }
        } catch {}
      };
      // register
      bannerApi.on?.("select", onBannerSelect);
      bannerApi.on?.("reInit", onBannerSelect);

      // cleanup hook when inner api removed
      return () => {
        api.off?.("select", onSelectInner);
        api.off?.("reInit", onSelectInner);
        bannerApi.off?.("select", onBannerSelect);
        bannerApi.off?.("reInit", onBannerSelect);
      };
    }

    // cleanup only inner listeners if no banner hook
    return () => {
      api.off?.("select", onSelectInner);
      api.off?.("reInit", onSelectInner);
    };
  }

  // Also if banner api is attached later (homes mounted after BadgeInfo), subscribe to it:
  useEffect(() => {
    const tryAttachBanner = () => {
      const bannerApi = (window as any).__BANNER_EMBLA;
      if (!bannerApi) return;

      const onBannerChange = () => {
        try {
          const bIdx = bannerApi.selectedScrollSnap();
          if (typeof bIdx === "number") {
            setSelectedIndex(bIdx);
            if (innerApiRef.current && typeof innerApiRef.current.scrollTo === "function") {
              innerApiRef.current.scrollTo(bIdx);
            }
          }
        } catch {}
      };

      bannerApi.on?.("select", onBannerChange);
      bannerApi.on?.("reInit", onBannerChange);

      // cleanup on unmount
      return () => {
        bannerApi.off?.("select", onBannerChange);
        bannerApi.off?.("reInit", onBannerChange);
      };
    };

    const cleanup = tryAttachBanner();
    // also try again later if banner not ready yet
    const t = setTimeout(() => {
      tryAttachBanner();
    }, 600);

    return () => {
      clearTimeout(t);
      cleanup && cleanup();
    };
  }, []);

  if (!targetEl) return null;

  const active = trending[selectedIndex] ?? trending[0] ?? null;
  const bgUrl =
    active?.backdrop_path
      ? `https://image.tmdb.org/t/p/original${active.backdrop_path}`
      : active?.poster_path
      ? `https://image.tmdb.org/t/p/w500${active.poster_path}`
      : "";

  // build items for inner carousel
  const items = trending.map((m) => ({
    id: m.id,
    title: m.title || m.name || "",
    image: m.backdrop_path
      ? `https://image.tmdb.org/t/p/original${m.backdrop_path}`
      : m.poster_path
      ? `https://image.tmdb.org/t/p/w500${m.poster_path}`
      : "/movie-1.jpg",
  }));

  const overlay = (
    <div className="absolute inset-0 pointer-events-none">
      {/* background (from active) - sits under dark layer */}
      <div
        className="background-film absolute inset-0 h-235 -ml-20 -mr-24.5 -mt-250 bg-cover transition-opacity duration-400"
        style={{
          backgroundImage: bgUrl ? `url("${bgUrl}")` : undefined,
          filter: "brightness(0.45)",
          opacity: bgUrl ? 1 : 0,
        }}
        aria-hidden="true"
      />
      {/* dark overlay */}

      <div className="detail relative -mt-210 w-full flex items-center justify-between px-6 md:px-12 lg:px-20 pointer-events-auto">
        {/* LEFT details */}
        <div className="left-detail w-[55%] -mt-15 -ml-20 text-left text-white">
          <h1 className="title text-[5rem]  font-bold leading-tight">
            {active?.title || active?.name || "Loading..."}
          </h1>
          <p className="describe mt-4 text-xl text-white/90 line-clamp-9">
            {active?.overview || active?.release_date || ""}
          </p>

          <div className="watch mt-8 flex items-center gap-4">
            <button
              className="wn text-xl px-5 py-3 bg-red-600 rounded-full text-white font-medium shadow-lg hover:bg-red-700 pointer-events-auto shadow-[0_0_15px_rgba(229,9,20,0.9)] animate-pulse-[shadowGlow_1.8s_ease-in-out_infinite]"
              onClick={() => {
                try {
                  // nếu active có id -> điều hướng tới /watch
                  const id = active?.id;
                  if (id) {
                    // nếu TMDB item có media_type (movie|tv) dùng nó, ngược lại mặc định 'movie'
                    const typeFromItem = (active as any)?.media_type;
                    const typeParam = typeFromItem === "tv" ? "tv" : "movie";
                    window.location.href = `/watch?id=${id}&type=${typeParam}`;
                    return;
                  }
                } catch (err) {
                  // ignore and fallback
                  console.error("Watch now click error:", err);
                }

                // fallback cũ: scroll về main nếu không có id
                const el = document.querySelector("main");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Watch now
            </button>


            <button
              className="wt text-xl px-5 py-3 rounded-full border border-white/30 text-white font-medium bg-transparent hover:bg-white/5 pointer-events-auto"
              onClick={() => {
                alert(`Play trailer for ${active?.title || active?.name || "movie"}`);
              }}
            >
              Watch trailer
            </button>
          </div>
        </div>

        {/* RIGHT: inner carousel (interactive) */}
        <div className="right-detail flex-shrink-0 -mr-10 ">
          <div className="inner-banner pointer-events-auto w-140">
            <Carousel setApi={handleInnerApi}>
              <div>
                <CarouselContent>
                  {items.map((it, idx) => (
                    <CarouselItem
                      key={it.id}
                      index={idx}
                      showAll={true}
                      activeOffset=""
                      style={{
                        width: "110%",
                      }}
                    >
                      <div className="banner-film pt-30">
                        <div className=" relative rounded-2xl ">
                          <Image
                            src={it.image}
                            alt={it.title}
                            fill
                            className="film-image pt-90"
                          />
                        </div>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </div>

              <CarouselPrevious className="prev text-white ml-5 -mt-5" />
              <CarouselNext className="next text-white -mt-42 -mr-3 -mt-5"/>
            </Carousel>
          </div>
        </div>
      </div>
    </div>
  );

  return ReactDOM.createPortal(overlay, targetEl);
}

export default BadgeInfo;
