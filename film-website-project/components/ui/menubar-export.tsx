// components/ui/menubar-export.tsx
"use client";

import React, { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { HorizontalMenubar } from "./menubar";

type MenubarDemoProps = {
  onSelect?: (key: string) => void;
};

export function MenubarDemo({ onSelect }: MenubarDemoProps) {
  const router = useRouter();

  const items = [
    { key: "home", label: "Home" },
    { key: "movies", label: "Movies" },
    { key: "tvseries", label: "TV Series" },
  ];

  // wrapper ref để query DOM trong HorizontalMenubar sau khi nó render
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  // callback nội bộ
  const handleClick = (key: string) => {
    // 1) gọi onSelect nếu caller truyền vào (page.tsx sẽ cập nhật activeTab)
    try {
      onSelect?.(key);
    } catch {}

    // 2) luôn điều hướng về trang chủ và gắn query ?tab=key
    //    (nếu đã ở trang chủ thì router.push sẽ vẫn work client-side)
    try {
      router.push(`/?tab=${encodeURIComponent(key)}`);
    } catch {}
  };

  useEffect(() => {
    const root = wrapperRef.current;
    if (!root) return;

    // tìm tất cả nút/anchor trong menubar đã render
    const nodes = Array.from(root.querySelectorAll<HTMLElement>("a, button, [role='menuitem']"));

    // map label -> key để dò text và gọi đúng key
    const mapLabelToKey = new Map<string, string>();
    items.forEach((it) => mapLabelToKey.set(it.label.trim().toLowerCase(), it.key));

    const listeners: Array<() => void> = [];

    nodes.forEach((node) => {
      const txt = (node.textContent || "").trim().toLowerCase();
      // tìm key dựa trên text content (so sánh label)
      const foundKey = mapLabelToKey.get(txt);
      if (!foundKey) return;

      const handler = (ev: Event) => {
        // ngăn hành vi mặc định nếu là anchor
        try {
          ev.preventDefault?.();
        } catch {}
        handleClick(foundKey);
      };

      node.addEventListener("click", handler);
      listeners.push(() => node.removeEventListener("click", handler));
    });

    return () => {
      listeners.forEach((rm) => rm());
    };
  }, [onSelect, router]);

  // Render HorizontalMenubar như cũ (vẫn truyền items để giữ UI)
  return (
    <div ref={wrapperRef} className="menu-div ml-auto flex items-center">
      <HorizontalMenubar
        items={items.map((i) => ({
          label: i.label,
          href: "#", // giữ href như trước
          // vẫn cung cấp onClick trong trường hợp HorizontalMenubar tiêu thụ nó
          onClick: (e: React.MouseEvent) => {
            try {
              e.preventDefault();
            } catch {}
            handleClick(i.key);
          },
        }))}
      />
    </div>
  );
}

export default MenubarDemo;
