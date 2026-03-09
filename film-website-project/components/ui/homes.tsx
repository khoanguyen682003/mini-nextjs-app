"use client";

import { useEffect, useState } from "react";
import { CarouselDemo } from "./carousel-export.tsx";
import { BadgeInfo } from "./badge-info.tsx";
import { getTMDB } from "@/lib/tmdb";

export function Home() {
  const [trendingMovies, setTrendingMovies] = useState<any[]>([]);
  const [topRatedMovies, setTopRatedMovies] = useState<any[]>([]);
  const [trendingTV, setTrendingTV] = useState<any[]>([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const trending = await getTMDB("/trending/movie/week");
        const topRated = await getTMDB("/movie/top_rated");
        const tv = await getTMDB("/trending/tv/week");

        setTrendingMovies(trending.results || []);
        setTopRatedMovies(topRated.results || []);
        setTrendingTV(tv.results || []);
      } catch (err) {
        console.error("TMDB fetch failed:", err);
      }
    }

    fetchData();
  }, []);

  return (
    <>
      {/* Banner chính */}
      <div className="relative banner-film">
        {/* BadgeInfo được portal vào carousel slot (BadgeInfo tự xử lý portal) */}
        <div className="absolute inset-0  flex items-center justify-center">
          <BadgeInfo />
        </div>
      </div>

      {/* --- Style fix chuẩn + overlay --- */}
      <style jsx global>{`
        /* Giữ ảnh không bị crop (trong trường hợp cần phục hồi nhanh) */
        .embla__slide img,
        .no-crop img {
          object-fit: none;
          margin-top: -55.2%;
        }

        .embla__slide {
          position: relative;
          overflow: hidden;
        }

        .embla__slide::after {
          content: "";
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.45);
          opacity: 0;
          transition: opacity 180ms ease;
        }

        .embla__slide::before {
          content: "";
          position: absolute;
          top: 50%;
          left: 50%;
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: rgba(220, 38, 38, 0.95);
          transform: translate(-50%, -50%) scale(0.6);
          opacity: 0;
          transition: all 180ms ease;
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45);

          mask: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path fill='white' d='M8 5v14l11-7z'/></svg>")
            center / 40% no-repeat;

          -webkit-mask: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path fill='white' d='M8 5v14l11-7z'/></svg>")
            center / 40% no-repeat;
        }

        .embla__slide:hover::after {
          opacity: 1;
        }

        .embla__slide:hover::before {
          opacity: 1;
          transform: translate(-50%, -50%) scale(1);
        }
      `}</style>

      {/* Trending Movies */}
      <h1 className="trending-movies text-4xl mt-60 text-white font-semibold text-center">
        Trending Movies
      </h1>

      <div className="no-crop ">
        <CarouselDemo
          className="carousel-film carousel1 ml-20 mr-25"
          itemWidth="235px"
          itemHeight="360px"
          activeOffset=""
          trackOffset="-45px"
          items={trendingMovies.map((m) => ({
            id: m.id,
            title: m.title,
            image: `https://image.tmdb.org/t/p/original${m.poster_path}`,
          }))}
        />
      </div>

      {/* Top Rated Movies */}
      <h1 className="top-rated text-4xl text-white font-semibold -mt-65 text-center">
        Top Rated Movies
      </h1>

      <div className="no-crop ">
        <CarouselDemo
          className="carousel-film carousel2 ml-20 mr-25"
          itemWidth="235px"
          itemHeight="360px"
          activeOffset=""
          trackOffset="-45px"
          items={topRatedMovies.map((m) => ({
            id: m.id,
            title: m.title,
            image: `https://image.tmdb.org/t/p/original${m.poster_path}`,
          }))}
        />
      </div>

      {/* Trending TV */}
      <h1 className="trending-tv text-4xl text-white font-semibold -mt-65 text-center">
        Trending TV
      </h1>

      <div className="no-crop ">
        <CarouselDemo
          className="carousel-film carousel2 ml-20 mr-25"
          itemWidth="235px"
          itemHeight="360px"
          activeOffset=""
          trackOffset="-45px"
          items={trendingTV.map((t) => ({
            id: t.id,
            title: t.name,
            image: `https://image.tmdb.org/t/p/original${t.poster_path}`,
            type: "tv",
          }))}
        />
      </div>
    </>
  );
}

export default Home;
