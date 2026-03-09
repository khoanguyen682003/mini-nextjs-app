"use client";
import * as React from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MoreHorizontalIcon,
  Clock,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Cards as cardItems } from "./card-information";
import { Card, CardHeader, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type Props = {
  subjects?: string[];
  levels?: string[];
  durations?: string[];
  searchQuery?: string;
  onTotalChange?: (n: number) => void;
} & React.ComponentProps<"nav">;

const durationRanges: Record<string, [number, number]> = {
  "5 - 10 phút": [5, 10],
  "10 - 30 phút": [10, 30],
  "- hơn 30 phút": [31, 9999],
};

export default function Pagination({
  subjects = [],
  levels = [],
  durations = [],
  searchQuery = "",
  onTotalChange,
  className,
  ...props
}: Props) {

  // 🧩 [ADDED] responsive cols + itemsPerPage
  const [cols, setCols] = React.useState(3); // mặc định desktop = 3 cột
  React.useEffect(() => {
    function handleResize() {
      const w = window.innerWidth;
      let c = 3;

      if (w <= 576) c = 1;
      else if (w >= 577 && w <= 711) c = 1;
      else if (w >= 712 && w <= 768) c = 1;
      else if (w >= 769 && w <= 992) c = 2;
      else if (w >= 993 && w <= 1200) c = 2;
      else c = 3;

      setCols(c);
    }

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // 🧩 [ADDED] max 2 hàng => itemsPerPage = cols * 2 (tối đa 6)
  const itemsPerPage = Math.min(cols * 2, 6);

  const filteredItems = React.useMemo(() => {
    return cardItems.filter((item) => {
      if (subjects.length > 0 && !subjects.includes(item.subject)) return false;
      if (levels.length > 0 && !levels.includes(item.level)) return false;
      if (durations.length > 0) {
        const itemFrom = Number(item.from) || 0;
        const itemTo = isNaN(Number(item.to))
          ? item.to && item.to.includes("hơn")
            ? 9999
            : Number(item.to) || 0
          : Number(item.to);
        const anyMatch = durations.some((d) => {
          const range = durationRanges[d];
          if (!range) return false;
          const [a, b] = range;
          return !(itemTo < a || itemFrom > b);
        });
        if (!anyMatch) return false;
      }
      const q = (searchQuery || "").trim().toLowerCase();
      if (q.length > 0) {
        const inLesson = item.lesson.toLowerCase().includes(q);
        if (!inLesson) return false;
      }
      return true;
    });
  }, [subjects, levels, durations, searchQuery]);

  React.useEffect(() => {
    if (typeof onTotalChange === "function") onTotalChange(filteredItems.length);
  }, [filteredItems.length, onTotalChange]);

  const totalItems = filteredItems.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  const [pageIndex, setPageIndex] = React.useState<number>(0);

  React.useEffect(() => {
    setPageIndex(0);
  }, [subjects, levels, durations, searchQuery]);

  const start = pageIndex * itemsPerPage;
  const end = start + itemsPerPage;
  const pageItems = filteredItems.slice(start, end);

  const visibleCount = 2;
  let windowStart = pageIndex;
  if (pageIndex > totalPages - visibleCount) {
    windowStart = Math.max(0, totalPages - visibleCount);
  } else {
    windowStart = Math.max(0, pageIndex);
  }
  const visiblePages: number[] = [];
  for (let i = 0; i < visibleCount; i++) {
    const p = windowStart + i;
    if (p < totalPages) visiblePages.push(p);
  }

  function goTo(p: number) {
    if (p < 0) p = 0;
    if (p > totalPages - 1) p = totalPages - 1;
    setPageIndex(p);
  }

  return (
    <div className={cn("text-black", className)} {...props}>
      {/* 🧩 [ADDED] dùng biến cols để render grid tương ứng */}
      <div
          className="
            grid gap-6 -mt-20
            grid-cols-1            /* <576px: điện thoại nhỏ */
            sm:grid-cols-1         /* 576–768px: phablet */
            md:grid-cols-1         /* 768–992px: tablet */
            lg:grid-cols-3         /* 992–1200px: desktop tiêu chuẩn */
            xl:grid-cols-3         /* >1200px: desktop lớn */
          "
        >
        {pageItems.map((item, idx) => (
          <div key={`${item.lesson}-${start + idx}`}  className="col-span-1">
            <Card id="card" className="bg-white border-none mb-4 w-80 min-h-[200px] h-full flex flex-col justify-between">
              <div className="p-4 flex flex-col flex-1">
                <CardHeader id="card-header" className="p-0 -mt-5">
                  <div className="flex items-center justify-between">
                    <Badge id="subject" style={{ background: item.background, color: item.color }}>
                      {item.subject}
                    </Badge>
                    <Badge id="level" className="bg-transparent text-black">{item.level}</Badge>
                  </div>

                  <CardDescription id="lesson" className="font-bold text-black text-lg mt-2">
                    {item.lesson}
                  </CardDescription>

                  <CardDescription id="describe" className="text-sm text-gray-700 mt-1 max-w-[18rem] line-clamp-2">
                    {item.describe}
                  </CardDescription>
                </CardHeader>

                <CardContent className="flex items-center mt-auto">
                  <Clock className="text-gray-600" />
                  <p className="-mt-0.5 ml-3 text-black">
                    {item.from} - {item.to} phút
                  </p>
                </CardContent>
              </div>

              <CardFooter id="button" className="mt-3 p-4 pt-0 -mb-5">
                <div className="w-full flex justify-center">
                  <button className="rounded-md w-65 px-4 py-1 bg-gradient-to-r from-[#4647EB] to-[#F5731C] text-white">
                    Bắt đầu
                  </button>
                </div>
              </CardFooter>
            </Card>
          </div>
        ))}
      </div>

      <nav role="navigation" id="navigation" aria-label="pagination" data-slot="pagination" className={cn("mx-auto flex w-full justify-center")}>
        <ul data-slot="pagination-content" className="flex flex-row items-center gap-1 mt-5 mb-5">
          <li>
            <a
              onClick={(e) => {
                e.preventDefault();
                goTo(pageIndex - 1);
              }}
              href="#"
              className={cn(buttonVariants({ variant: "ghost", size: "default" }),
                "text-black hover:bg-[#F97416] hover:text-white")}
              aria-label="Previous"
            >
              <ChevronLeftIcon />
              <span className="hidden sm:block">Previous</span>
            </a>
          </li>

          {visiblePages.map((p) => {
            const isActive = p === pageIndex;
            return (
              <li key={p}>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    goTo(p);
                  }}
                  aria-current={isActive ? "page" : undefined}
                  data-active={isActive}
                  className={cn(
                    buttonVariants({
                      variant: isActive ? "outline" : "ghost",
                      size: "default",
                    }),
                    "text-black hover:bg-[#F97416] hover:text-white data-[active=true]:bg-[#4346EF]"
                  )}
                >
                  {p + 1}
                </a>
              </li>
            );
          })}

          <li>
            <a
              onClick={(e) => {
                e.preventDefault();
                goTo(pageIndex + 1);
              }}
              href="#"
              className={cn(buttonVariants({ variant: "ghost", size: "default" }),
                "text-black hover:bg-[#F97416] hover:text-white")}
              aria-label="Next"
            >
              <span className="hidden sm:block">Next</span>
              <ChevronRightIcon />
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
}
