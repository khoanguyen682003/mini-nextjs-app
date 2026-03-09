"use client"

import * as React from "react"
import * as CheckboxPrimitive from "@radix-ui/react-checkbox"
import { CheckIcon } from "lucide-react"

import { cn } from "@/lib/utils"

type CheckboxProps = React.ComponentProps<typeof CheckboxPrimitive.Root> & {
  variant?: "disabled" | string
}

function Checkbox({
  className,
  variant,
  ...props
}: CheckboxProps) {
  const isDisabled = variant === "disabled" || props.disabled

  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      data-variant={isDisabled ? "disabled" : undefined}            /* <-- đánh dấu variant */
      disabled={isDisabled}                                        /* <-- vô hiệu hoá thực sự */
      className={cn(
        "mr-3 h-7 relative flex items-center justify-center peer border-input dark:bg-input/30 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground dark:data-[state=checked]:bg-primary data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px]",
        isDisabled ? "opacity-50 pointer-events-none text-gray-400" : "",      /* <-- lớp mờ & vô hiệu hoá */
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="absolute inset-0 flex items-center justify-center text-white"
      >
        <CheckIcon className="size-3.5" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
