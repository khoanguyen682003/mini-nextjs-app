"use client";

import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { CheckIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type CheckboxProps = React.ComponentProps<typeof CheckboxPrimitive.Root> & {
  variant?: "disabled" | string;
};

function Checkbox({
  className,
  variant,
  style,
  ...props
}: CheckboxProps) {
  const isDisabled = variant === "disabled" || props.disabled;

  // Inline CSS var đảm bảo màu tick luôn có giá trị rõ ràng,
  // nhưng icon vẫn chỉ xuất khi indicator render (radix).
  const mergedStyle: React.CSSProperties = {
    ...(style as React.CSSProperties),
    background: "transparent",
    backgroundImage: "none",
    // set a CSS variable that we will use as stroke color for the check icon
    ["--checkbox-tick" as any]: "#4647EB",
  };

  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      data-variant={isDisabled ? "disabled" : undefined}
      disabled={isDisabled}
      className={cn(
        // Giữ nguyên các class gốc, chỉ thêm !bg-transparent để override global button gradient
        "mr-3 mt-1 relative flex items-center justify-center peer border-input dark:bg-input/30 " +
          "data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground " +
          "dark:data-[state=checked]:bg-primary data-[state=checked]:border-primary " +
          "focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 " +
          "dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive shrink-0 " +
          "rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px]",
        " !bg-transparent data-[state=checked]:!bg-transparent",
        isDisabled ? "opacity-50 pointer-events-none text-blue-400" : "",
        className
      )}
      style={mergedStyle}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        id="checkicon"
        data-slot="checkbox-indicator"
        className="absolute inset-0 flex items-center justify-center"
      >
        {/* 
          Dùng stroke="var(--checkbox-tick)" để chắc chắn tick dùng màu chúng ta đặt.
          Kích thước và strokeWidth đủ lớn để thấy rõ.
        */}
        <CheckIcon
          className="w-3.5 h-3.5"
          stroke="var(--checkbox-tick)"
          strokeWidth={2.5}
          aria-hidden
        />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
