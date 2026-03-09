"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { Home } from "../components/ui/homes.tsx";
import { Movies } from "../components/ui/movies.tsx";
import { TVSeries } from "../components/ui/tvseries.tsx";
import { MenubarDemo } from "../components/ui/menubar-export.tsx";
import { Footer } from "../components/ui/footer.tsx";
import { BadgeInfo } from "../components/ui/badge-info.tsx";

export default function Page() {
  const [activeTab, setActiveTab] = useState<"home" | "movies" | "tvseries">("home");

  // Khi trang mount hoặc khi người dùng điều hướng (back/forward),
  // đọc query ?tab=... và set activeTab tương ứng nếu hợp lệ.
  useEffect(() => {
    const applyTabFromUrl = () => {
      try {
        const url = typeof window !== "undefined" ? new URL(window.location.href) : null;
        if (!url) return;
        const t = (url.searchParams.get("tab") || "").toLowerCase();
        if (t === "movies" || t === "tvseries" || t === "home") {
          setActiveTab(t as any);
        }
      } catch {
        // ignore
      }
    };

    // apply on mount
    applyTabFromUrl();

    // update when navigating by history (back/forward) or when router.push changed the URL
    window.addEventListener("popstate", applyTabFromUrl);
    return () => window.removeEventListener("popstate", applyTabFromUrl);
  }, []);

  return (
    <>
      <header className="flex p-5 sticky top-0 z-[999] mb-13 font-semibold text-white text-center bg-transparent">
        <div className="flex">
          <Image src="/tmovie-55621206.png" alt="" width={45} height={35} className="web-image -mr-9" />
          <h1 className="web-name text-4xl mt-0.5 ml-12">theMovies</h1>
        </div>
        <div className="ms-auto">
          {/* truyền onSelect để cập nhật activeTab khi người dùng click trên Home */}
          <MenubarDemo onSelect={(key) => {
            // đảm bảo chỉ nhận 3 giá trị hợp lệ
            if (key === "home" || key === "movies" || key === "tvseries") {
              setActiveTab(key as any);
            }
          }}/>
        </div>
        
      </header>

      {/* Chỉ hiển thị component tương ứng */}
      <main>
        {activeTab === "home" && <Home />}
        {activeTab === "movies" && <Movies />}
        {activeTab === "tvseries" && <TVSeries />}
      </main>

      <Footer />
    </>
  );
}
