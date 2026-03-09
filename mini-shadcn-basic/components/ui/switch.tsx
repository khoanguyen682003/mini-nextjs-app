"use client"

import * as React from "react"
import * as SwitchPrimitive from "@radix-ui/react-switch"

import { cn } from "@/lib/utils"

function Switch({
  className,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root>) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        // track: w-12 = 48px, h-6 ≈ 24px; px-0.5 tạo khoảng đệm cho thumb
        "peer inline-flex h-6 w-12 shrink-0 items-center rounded-full border border-transparent  shadow-xs transition-colors outline-none focus-visible:ring-ring/50 focus-visible:ring-[3px] px-0.5",
        // khi checked -> nền sáng; khi unchecked -> nền đen
        "data-[state=checked]:bg-white data-[state=unchecked]:bg-black ",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "block border-1 border-black -ml-3 w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ",
          // translate khi checked: dịch sang phải khoảng 6 (24px) để nằm gọn trong track
          "data-[state=checked]:translate-x-6 data-[state=unchecked]:translate-x-0 "
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
