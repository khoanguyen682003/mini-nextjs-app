"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as MenubarPrimitive from "@radix-ui/react-menubar";
import { cn } from "@/lib/utils";

function Menubar({
  className,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Root>) {
  return (
    <MenubarPrimitive.Root
      data-slot="menubar"
      className={cn(
        "bg-background flex h-9 items-center gap-1 p-1",
        className
      )}
      {...props}
    />
  );
}

export type HorizontalMenubarItem = {
  label: string;
  href?: string;
  onClick?: () => void;
  // you can extend with icon, disabled, title, etc.
  disabled?: boolean;
};

export function HorizontalMenubar({
  items,
  className,
  itemClassName,
}: {
  items: HorizontalMenubarItem[];
  className?: string;
  itemClassName?: string;
}) {
  const pathname = usePathname() || "/";

  return (
    <nav aria-label="Primary Menu" className={cn("flex items-center ml-auto", className)}>
      <ul className="flex items-center gap-6">
        {items.map((it, idx) => {
          const active = it.href ? pathname === it.href : false;

          const baseClasses =
            "web-card text-white text-2xl font-medium select-none px-1 transition-all";
          const activeClasses = "border-b-2 border-red-600";
          const inactiveClasses = "text-gray-300 hover:border-b-4 border-red-400";

          const combined = cn(
            baseClasses,
            active ? activeClasses : inactiveClasses,
            itemClassName
          );

          return (
            <li key={idx}>
              {it.href ? (
                <Link href={it.href} className={combined} aria-current={active ? "page" : undefined}>
                  {it.label}
                </Link>
              ) : (
                <button
                  onClick={it.onClick}
                  className={cn(combined, it.disabled ? " opacity-50 pointer-events-none" : "")}
                >
                  {it.label}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default Menubar;
