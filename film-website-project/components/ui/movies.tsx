"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { getTMDB } from "@/lib/tmdb";

import Search, { matchQuery } from "./search.tsx";

function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center my-6" aria-hidden="true">
      <svg
        className="w-24 h-24 loading-svg"
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="60" cy="60" r="48" stroke="rgba(255,255,255,0.03)" strokeWidth="8" />

        <circle
          cx="60"
          cy="60"
          r="48"
          stroke="url(#gradA)"
          strokeWidth="12"
          strokeLinecap="round"
          fill="none"
          className="arc-a"
          strokeDasharray="220 82"
          strokeDashoffset="60"
        />

        <circle
          cx="60"
          cy="60"
          r="48"
          stroke="url(#gradB)"
          strokeWidth="14"
          strokeLinecap="round"
          fill="none"
          className="arc-b"
          strokeDasharray="220 82"
          strokeDashoffset="-60"
        />

        <circle
          cx="60"
          cy="60"
          r="48"
          stroke="url(#gradB)"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
          className="tail-seg"
          strokeDasharray="14 288"
          strokeDashoffset="190"
        />

        <defs>
          <linearGradient id="gradA" x1="0" x2="1">
            <stop offset="0%" stopColor="#43D6FF" />
            <stop offset="100%" stopColor="#2EE9D1" />
          </linearGradient>
          <linearGradient id="gradB" x1="0" x2="1">
            <stop offset="0%" stopColor="#3CCAFF" />
            <stop offset="100%" stopColor="#00F0D2" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

export function Movies() {
  const [movies, setMovies] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [visibleCount, setVisibleCount] = useState(12);
  const [loading, setLoading] = useState(true);

  const inFlightRef = useRef(false);

  // ------------------------------
  // SEARCH STATE + LISTENER
  // ------------------------------
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handler = (e: Event) => {
      const q = (e as CustomEvent).detail ?? "";
      setSearchQuery(String(q));
    };
    window.addEventListener("app-search", handler as EventListener);
    return () => window.removeEventListener("app-search", handler as EventListener);
  }, []);

  // ------------------------------
  // FETCH PAGE
  // ------------------------------
  useEffect(() => {
    let mounted = true;
    async function fetchPage(p: number) {
      try {
        const data = await getTMDB(`/movie/popular?page=${p}`);
        if (!mounted) return;

        if (!data || !Array.isArray(data.results)) return;

        setMovies((prev) => {
          const ids = new Set(prev.map((x) => x.id));
          const newItems = (data.results || []).filter((it: any) => !ids.has(it.id));
          return [...prev, ...newItems];
        });
      } catch (err) {
        console.error("Movies fetch error:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchPage(page);
    return () => {
      mounted = false;
    };
  }, [page]);

  // ------------------------------
  // SHOW MORE
  // ------------------------------
  const handleShowMore = async () => {
    if (inFlightRef.current) return;
    inFlightRef.current = true;

    try {
      const WANT = 12;
      const target = visibleCount + WANT;

      if (movies.length >= target) {
        setVisibleCount(target);
        return;
      }

      let pageToFetch = Math.max(1, Math.floor(movies.length / 20) + 1);
      let totalAdded = 0;

      while (movies.length + totalAdded < target) {
        const data = await getTMDB(`/movie/popular?page=${pageToFetch}`);
        if (!data || !Array.isArray(data.results) || data.results.length === 0) break;

        const existingIds = new Set(movies.map((m) => m.id));
        const newItems = (data.results || []).filter((it: any) => !existingIds.has(it.id));
        if (newItems.length === 0) break;

        setMovies((prev) => {
          const idsPrev = new Set(prev.map((p) => p.id));
          const filtered = newItems.filter((n) => !idsPrev.has(n.id));
          return [...prev, ...filtered];
        });

        totalAdded += newItems.length;
        pageToFetch += 1;
      }

      setVisibleCount((curr) => {
        const available = movies.length + totalAdded;
        return Math.min(target, available);
      });
    } catch (err) {
      console.error("Movies handleShowMore error:", err);
    } finally {
      inFlightRef.current = false;
    }
  };

  const visibleMovies = movies.slice(0, visibleCount);

  const filteredMovies =
    searchQuery.trim() !== ""
      ? visibleMovies.filter((m) => {
          const title =
            m.title || m.name || m.original_title || m.original_name || "";
          return matchQuery(title, searchQuery);
        })
      : visibleMovies;

  return (
    <div className="w-full px-4 md:px-10 lg:px-14 py-8 mx-auto mb-65">
      <h1 className="movies-title text-4xl text-center mt-5 mb-2 text-white">Movies</h1>

      <Search />

      {loading && <LoadingSpinner />}

      <div className="movie-card no-crop grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-x-4 md:gap-x-6 lg:gap-x-8 gap-y-6 justify-items-center">
        {filteredMovies.map((movie) => {
          const title =
            movie.title ||
            movie.name ||
            movie.original_title ||
            movie.original_name ||
            "Unknown";

          return (
            <div
              key={movie.id}
              className=" group relative w-[210px] rounded-xl overflow-hidden shadow-lg"
              style={{ height: 360 }}
            >
              <div
                className="img-wrap relative w-full"
                style={{
                  height: "calc(100% - 56px)",
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "center",
                }}
              >
                <Image
                  src={
                    movie.poster_path
                      ? `https://image.tmdb.org/t/p/original${movie.poster_path}`
                      : "/movie-1.jpg"
                  }
                  alt={title}
                  fill
                  className="movie-img carousel-film"
                  sizes="(max-width: 640px) 150px, (max-width: 1024px) 200px, 210px"
                  priority={false}
                />

                {/* overlay */}
                <div
                  className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-all duration-200 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto z-10"
                  aria-hidden="true"
                >
                  <a
                    href={`/watch?id=${movie.id}&type=movie`}
                    className="w-20 h-20 rounded-full bg-red-600 flex items-center justify-center shadow-lg transform scale-90 transition-transform duration-200 hover:scale-100"
                    aria-label="Open trailer"
                  >
                    <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M8 5v14l11-7z" fill="white" />
                    </svg>
                  </a>
                </div>
              </div>

              <div
                className="title-area absolute bottom-0 left-0 w-full bg-black/60 text-white text-center text-sm py-2 min-h-[56px] flex items-center justify-center px-2"
                style={{ height: "56px" }}
              >
                <span
                  className="font-extrabold text-base leading-tight truncate"
                  style={{ fontFamily: `"Cinzel", Georgia, serif` }}
                >
                  {title}
                </span>
              </div>

              <a
                href={`/watch?id=${movie.id}&type=movie`}
                className="absolute inset-0 z-0"
                aria-label={`Open ${title}`}
                style={{ textDecoration: "none" }}
              />
            </div>
          );
        })}
      </div>

      <div className="button-more flex justify-center mt-8">
        <button
          onClick={handleShowMore}
          className="px-6 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors"
        >
          Xem thêm
        </button>
      </div>

      <style jsx global>{`
        .no-crop .movie-card {
          display: block;
          background-color: #0b0b0b;
          overflow: hidden;
          position: relative;
        }
        .no-crop .movie-img,
        .no-crop img {
          object-fit: contain !important;
          object-position: top center !important;
          width: 100% !important;
          height: 100% !important;
          transition: transform 0.25s ease, opacity 0.25s ease;
        }
      `}</style>
    </div>
  );
}

export default Movies;
