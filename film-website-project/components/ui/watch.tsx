// components/ui/watch.tsx
"use client";

import * as React from "react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { getTMDB } from "@/lib/tmdb";
import { MenubarDemo } from "./menubar-export"; // dùng header menu giống page.tsx
import { Footer } from "./footer"; // footer giống page.tsx

type TMDBMovie = {
  id: number;
  title?: string;
  name?: string;
  backdrop_path?: string | null;
  poster_path?: string | null;
  overview?: string;
  genres?: { id: number; name: string }[];
};

export function Watch() {
  const [movie, setMovie] = useState<TMDBMovie | null>(null);
  const [posterUrl, setPosterUrl] = useState<string>("");
  const [cast, setCast] = useState<any[]>([]);
  const [videos, setVideos] = useState<any[]>([]);
  const [similar, setSimilar] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [containerHeightPx, setContainerHeightPx] = useState<number | null>(
    null
  );

  // --- refs for similar carousel drag/scroll ---
  const similarRef = useRef<HTMLDivElement | null>(null);
  const isDownRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  // make a `type` constant available for onClick links (similar items)
  const type = detectTypeFromLocation();
  // ---------- Utilities inserted here (detectType + recomputeHeights) ----------
  function detectTypeFromLocation(): "movie" | "tv" {
    if (typeof window === "undefined") return "movie";
    try {
      const url = new URL(window.location.href);
      return (url.searchParams.get("type") as "movie" | "tv") || "movie";
    } catch {
      return "movie";
    }
  }

  

  // recomputeHeights: measure image and set hero container to 50% of rendered image height
  const recomputeHeights = React.useCallback(() => {
    const img = imgRef.current;
    const cont = containerRef.current;
    if (!img || !cont) return;

    const rendered = img.getBoundingClientRect().height;
    if (!rendered || rendered <= 0) return;

    setContainerHeightPx(rendered * 0.5);
  }, []);
  // ---------- end utilities ----------

  // Detect movieId từ URL
  function detectMovieIdFromLocation(): number | null {
    if (typeof window === "undefined") return null;

    try {
      const url = new URL(window.location.href);
      const qid = url.searchParams.get("id");
      if (qid && /^\d+$/.test(qid)) return parseInt(qid, 10);

      const parts = url.pathname.split("/").filter(Boolean);
      const last = parts[parts.length - 1] ?? "";
      if (/^\d+$/.test(last)) return parseInt(last, 10);
    } catch {}

    return null;
  }

  // Fetch detail/credits/videos/similar with type fallback logic
  useEffect(() => {
    const id = detectMovieIdFromLocation();
    if (!id) return;

    let mounted = true;
    setLoading(true);

    (async () => {
      try {
        // prefer explicit ?type= if provided, else try movie then tv
        const url = new URL(window.location.href);
        const requestedType = (url.searchParams.get("type") as "movie" | "tv") || "";

        const tryFetchByType = async (t: "movie" | "tv") => {
          try {
            const detail = await getTMDB(`/${t}/${id}`);
            // if TMDB returned null/404, return null
            return detail ?? null;
          } catch {
            return null;
          }
        };

        let resolvedType: "movie" | "tv" | null = null;
        let detail: any = null;

        if (requestedType === "movie" || requestedType === "tv") {
          detail = await tryFetchByType(requestedType as "movie" | "tv");
          if (detail) resolvedType = requestedType as "movie" | "tv";
          else {
            // fallback silent
            console.warn(`[watch] requested type=${requestedType} for id=${id} returned no result, will fallback`);
          }
        }

        if (!detail) {
          detail = await tryFetchByType("movie");
          if (detail) resolvedType = "movie";
          else {
            detail = await tryFetchByType("tv");
            if (detail) resolvedType = "tv";
          }
        }

        if (!mounted) return;

        if (!detail || !resolvedType) {
          console.error(`[watch] Could not find resource for id=${id} on /movie or /tv`);
          setMovie(null);
          setCast([]);
          setVideos([]);
          setSimilar([]);
          setPosterUrl("");
          return;
        }

        // fetch related endpoints with resolvedType
        const credit = await getTMDB(`/${resolvedType}/${id}/credits`);
        const vids = await getTMDB(`/${resolvedType}/${id}/videos`);
        const sim = await getTMDB(`/${resolvedType}/${id}/similar`);

        if (!mounted) return;

        setMovie(detail || null);
        setCast(Array.isArray(credit?.cast) ? credit.cast.slice(0, 6) : []);
        setVideos(Array.isArray(vids?.results) ? vids.results : []);
        setSimilar(Array.isArray(sim?.results) ? sim.results : []);

        const bg =
          detail?.backdrop_path
            ? `https://image.tmdb.org/t/p/original${detail.backdrop_path}`
            : detail?.poster_path
            ? `https://image.tmdb.org/t/p/original${detail.poster_path}`
            : "";

        setPosterUrl(bg);

        console.info(`[watch] loaded id=${id} as type=${resolvedType}`);
      } catch (err) {
        console.error("Watch: getTMDB error (fatal)", err);
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  // Ensure recomputeHeights called on posterUrl change / resize
  useEffect(() => {
    recomputeHeights();
    window.addEventListener("resize", recomputeHeights);
    return () => window.removeEventListener("resize", recomputeHeights);
  }, [posterUrl, recomputeHeights]);

  // --- attach drag + wheel listeners to similar carousel ---
  useEffect(() => {
    const el = similarRef.current;
    if (!el) return;

    try {
      el.style.msOverflowStyle = "none";
      // @ts-ignore
      el.style.scrollbarWidth = "none";
      el.style.overflowX = "auto";
      el.style.touchAction = "pan-y";
    } catch {}

    const onPointerDown = (e: PointerEvent) => {
      isDownRef.current = true;
      startXRef.current = e.clientX;
      scrollLeftRef.current = el.scrollLeft;
      try {
        (e.target as Element).setPointerCapture?.(e.pointerId);
      } catch {}
      el.style.cursor = "grabbing";
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDownRef.current) return;
      const dx = e.clientX - startXRef.current;
      el.scrollLeft = scrollLeftRef.current - dx;
    };
    const onPointerUp = (e: PointerEvent) => {
      isDownRef.current = false;
      try {
        (e.target as Element).releasePointerCapture?.(e.pointerId);
      } catch {}
      el.style.cursor = "grab";
    };

    const onWheel = (ev: WheelEvent) => {
      // if vertical wheel, convert to horizontal scroll (nice UX)
      if (Math.abs(ev.deltaY) > Math.abs(ev.deltaX)) {
        ev.preventDefault();
        el.scrollBy({ left: ev.deltaY, behavior: "auto" });
      }
    };

    el.style.cursor = "grab";

    el.addEventListener("pointerdown", onPointerDown, { passive: false });
    window.addEventListener("pointermove", onPointerMove, { passive: false });
    window.addEventListener("pointerup", onPointerUp, { passive: false });
    el.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      el.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      el.removeEventListener("wheel", onWheel);
    };
  }, [similar]);

  const fallback = "/movie-1.jpg";

  return (
    <>
      {/* --- Header (copy từ page.tsx) --- */}
      <header className="flex p-5 sticky top-0 z-[999] h-22 mb-13 font-semibold text-white text-center">
        <Image src="/tmovie-55621206.png" alt="" width={45} height={35} className="web-image1 -mr-9"/>
        <h1 className="web-name text-3xl mt-0.5 ml-5">theMovies</h1>
        {/* truyền handler rỗng (nhưng menubar-export sẽ gắn lại khi cần) */}
        <MenubarDemo onSelect={() => {}}/>
      </header>

      {/* --- Main Watch content --- */}
      <main className="bg-black text-white watch-img">
        {/* Hero Section */}
        <div
          ref={containerRef}
          className="relative w-full overflow-hidden -mt-35"
          style={{
            height: containerHeightPx ? `${containerHeightPx}px` : "50vh",
          }}
        >
          <img
            ref={imgRef}
            src={posterUrl || fallback}
            alt={movie?.title ?? movie?.name ?? "Poster"}
            className=" w-full h-auto block mx-auto select-none object-contain"
            onLoad={() => recomputeHeights()}
            style={{ imageRendering: "auto" }}
            draggable={false}
          />

          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to bottom, rgba(0,0,0,0) 45%, rgba(0,0,0,1) 100%)",
            }}
          />
        </div>

        {/* Main Content */}
        <section className="max-w-8xl mx-auto px-6 md:px-10 lg:px-16 -mt-70 -ml-15 pb-16 relative z-10">
          {loading ? (
            <div className="text-gray-300 pt-10">Loading movie...</div>
          ) : movie ? (
            <div className="flex flex-col lg:flex-row gap-10">
              {/* LEFT: Poster */}
              <div className="lg:w-1/300lex justify-center">
                <div
                  className="title-img relative rounded-2xl overflow-hidden shadow-xl -mt-5 ml-10 w-[400px]"
                  style={{
                    aspectRatio: "2 / 3",
                    maxHeight: "600px",
                  }}
                >
                  <Image
                    src={
                      movie.poster_path
                        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                        : fallback
                    }
                    alt={movie.title || movie.name || "Poster"}
                    fill
                    className="object-cover "
                    draggable={false}
                  />
                </div>
              </div>

              {/* RIGHT: Info */}
              <div className="watch-info-right w-full lg:w-2/3 -mt-5 flex flex-col justify-start">
                <h1 className="watch-info-right-title text-6xl md:text-7xl font-extrabold leading-tight mb-4 tracking-wide drop-shadow-lg">
                  {movie.title || movie.name}
                </h1>

                <div className="flex flex-wrap gap-3 mb-4">
                  {(movie.genres || []).slice(0, 3).map((g) => (
                    <span
                      key={g.id}
                      className="px-4 py-1.5 rounded-full border-3 border-white bg-black text-base tracking-wide"
                    >
                      {g.name}
                    </span>
                  ))}
                </div>

                <p className="watch-info-right-describe text-white/90 max-w-3xl leading-relaxed text-lg">
                  {movie.overview}
                </p>

                {/* Cast */}
                {cast.length > 0 && (
                  <div className="mt-10 cast">
                    <h2 className="text-2xl font-semibold mb-4">Cast</h2>
                    <div className="flex flex-wrap gap-6">
                      {cast.map((actor) => (
                        <div
                          key={actor.id}
                          className="cast-list w-[130px] text-center text-base text-white/90"
                        >
                          <div
                            className=" relative rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10"
                            style={{
                              width: "140px",
                              height: "210px",
                            }}
                          >
                            <Image
                              src={
                                actor.profile_path
                                  ? `https://image.tmdb.org/t/p/w342${actor.profile_path}`
                                  : "/movie-1.jpg"
                              }
                              alt={actor.name}
                              fill
                              className="cast-img object-contain"
                              sizes="150px"
                              priority
                              draggable={false}
                            />
                          </div>
                          <p className="truncate font-medium -ml-2">
                            {actor.name}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="text-gray-400 pt-10">
              No movie selected. Pass ?id=ID in URL.
            </div>
          )}
        </section>

        {/* Videos Section */}
        {Array.isArray(videos) && videos.length > 0 && (
          <div className="trailers border-t border-white/10 -mt-10 pl-15 pr-25 px-6 md:px-10 lg:px-16">
            <h2 className="text-3xl font-bold mt-8 mb-8 tracking-wide">Videos</h2>

            <div className="grid grid-cols-1 md:grid-cols-1 gap-10">
              {videos
                .filter((v) => v.site === "YouTube" && v.key)
                .map((v) => (
                  <div
                    key={v.id || v.key}
                    className="bg-[#111] p-5 rounded-2xl shadow-lg border border-white/10 transition-transform duration-300 hover:scale-[1.02]"
                  >
                    <h1 className="text-lg font-semibold mb-3 leading-snug text-white">
                      {v.name}
                    </h1>

                    <div
                      className="w-full rounded-lg overflow-hidden bg-black"
                      style={{ aspectRatio: "16/9" }}
                    >
                      <iframe
                        src={`https://www.youtube.com/embed/${v.key}`}
                        title={v.name}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                        loading="lazy"
                      />
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* Similar Movies */}
        {Array.isArray(similar) && similar.length > 0 && (
          <div className="border-t border-white/10 mt-16 mb-65 pt-12 px-6 md:px-10 lg:px-16">
            <h2 className="text-3xl font-bold mb-8 tracking-wide">
              Similar Movies
            </h2>

            <div
              ref={similarRef}
              className="flex items-start gap-6 pb-4 hide-scrollbar snap-x snap-mandatory mb-5"
              style={{
                overflowX: "auto",
                scrollBehavior: "smooth",
                WebkitOverflowScrolling: "touch",
                userSelect: "none",
              }}
            >
              {(() => {
                const GAP_PX = 24;
                const TOTAL_GAP = GAP_PX * 4; // 4 gaps cho 5 items
                const itemFlex = `0 0 calc((100% - ${TOTAL_GAP}px) / 5)`;

                return similar.map((m) => (
                  <div
                    key={m.id}
                    className="flex flex-col items-center cursor-pointer transition-transform duration-300 hover:scale-105 snap-start"
                    style={{
                      flex: itemFlex,
                      maxWidth: `calc((100% - ${TOTAL_GAP}px) / 5)`,
                      userSelect: "none",
                    }}
                    onClick={() => {
                      // include current type so watch can prefer correct endpoint
                      window.location.href = `/watch?id=${m.id}&type=${type}`;
                    }}
                  >
                    <div
                      className="relative rounded-2xl overflow-hidden shadow-lg border border-white/10 bg-black w-full"
                      style={{
                        height: "390px",
                      }}
                    >
                      <Image
                        src={
                          m.poster_path
                            ? `https://image.tmdb.org/t/p/original${m.poster_path}`
                            : m.backdrop_path
                            ? `https://image.tmdb.org/t/p/original${m.backdrop_path}`
                            : "/movie-1.jpg"
                        }
                        alt={m.title || m.name || "Poster"}
                        fill
                        className="object-contain object-center"
                        priority={false}
                        draggable={false}
                      />
                    </div>

                    <p className="text-white text-center mt-3 text-base font-semibold line-clamp-2 px-2">
                      {m.title || m.name}
                    </p>
                  </div>
                ));
              })()}
            </div>
          </div>
        )}
      </main>

      {/* --- Footer (copy từ page.tsx) --- */}
      <Footer />
    </>
  );
}

export default Watch;
