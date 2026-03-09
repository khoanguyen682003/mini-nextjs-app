"use client";

import * as React from "react";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

type Props = {
  totalItems?: number; // tổng số item (từ page.tsx)
  itemsPerPage?: number; // số item / trang
  currentPage?: number; // trang hiện tại
  onPageChange?: (p: number) => void; // callback khi người dùng đổi trang
};

export function Paginations({
  totalItems = 0,
  itemsPerPage = 12,
  currentPage = 1,
  onPageChange = () => {},
}: Props) {
  // nếu không có tổng item, render UI mặc định (trường hợp bạn muốn giữ giao diện cũ)
  if (!totalItems || totalItems <= itemsPerPage) {
    // vẫn render minimal pagination nếu totalItems > itemsPerPage? nếu <= thì ẩn
    if (totalItems <= itemsPerPage) return null;
  }

  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));

  // generate visible pages (giữ tối đa 7 nút để không quá dài)
  const maxVisible = 7;
  const half = Math.floor(maxVisible / 2);
  let start = Math.max(1, currentPage - half);
  let end = Math.min(totalPages, start + maxVisible - 1);
  if (end - start + 1 < maxVisible) {
    start = Math.max(1, end - maxVisible + 1);
  }

  const pages: number[] = [];
  for (let i = start; i <= end; i++) pages.push(i);

  const handleClick = (e: React.MouseEvent, p: number) => {
    e.preventDefault();
    if (p < 1 || p > totalPages) return;
    if (p === currentPage) return;
    onPageChange(p);
    // optionally: scroll to top or to cards container
    const el = document.querySelector("#body");
    if (el) (el as HTMLElement).scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href="#"
            onClick={(e: any) => {
              e.preventDefault();
              if (currentPage > 1) onPageChange(currentPage - 1);
            }}
          />
        </PaginationItem>

        {/* first page + left ellipsis */}
        {start > 1 && (
          <>
            <PaginationItem>
              <PaginationLink
                href="#"
                onClick={(e: any) => {
                  e.preventDefault();
                  onPageChange(1);
                }}
              >
                1
              </PaginationLink>
            </PaginationItem>
            {start > 2 && (
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
            )}
          </>
        )}

        {pages.map((p) => (
          <PaginationItem key={p}>
            <PaginationLink
              href="#"
              isActive={p === currentPage}
              onClick={(e: any) => handleClick(e, p)}
            >
              {p}
            </PaginationLink>
          </PaginationItem>
        ))}

        {/* right ellipsis + last page */}
        {end < totalPages && (
          <>
            {end < totalPages - 1 && (
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
            )}
            <PaginationItem>
              <PaginationLink
                href="#"
                onClick={(e: any) => {
                  e.preventDefault();
                  onPageChange(totalPages);
                }}
              >
                {totalPages}
              </PaginationLink>
            </PaginationItem>
          </>
        )}

        <PaginationItem>
          <PaginationNext
            href="#"
            onClick={(e: any) => {
              e.preventDefault();
              if (currentPage < totalPages) onPageChange(currentPage + 1);
            }}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

export default Paginations;
