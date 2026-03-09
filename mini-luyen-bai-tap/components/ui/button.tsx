import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap w-auto ml-3 rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:  "bg-primary text-primary-foreground bg-pink-600 hover:bg-primary/90 hover:bg-pink-700",
        destructive:
          "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60 hover:bg-\"\" hover:text-\"\"",
        outline:
          "bg-background bg-white text-pink-500 shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 hover:bg-gray-100 hover:text-white-900",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/50 bg-pink-600 text-white hover:bg-pink-700",
        ghost:
          "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 text-pink-500 hover:bg-\"\" hover:text-\"\"",
        link:
          "text-primary underline-offset-4 hover:underline bg-[#5D0C31] text-[#CF7DA3] hover:bg-\"\" hover:text-\"\"",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

/**
 * MAPPING: các lớp CSS sẽ được thêm khi button ở trạng thái "giữ" (held/active).
 * Bạn có thể chỉnh tiếp các giá trị trong mapping này để khớp chính xác với `hover` style bạn muốn.
 */
const heldClasses: Record<string, string> = {
  default: "bg-pink-700 text-white",
  secondary: "bg-pink-700 text-white",
  outline: "bg-gray-100 text-white-900",
  ghost: "bg-accent text-accent-foreground",
  link: "bg-[#5D0C31] text-[#CF7DA3]",
  destructive: "bg-destructive/90 text-white",
}

function Button({
  className,
  variant,
  size,
  asChild = false,
  // thêm props mới:
  persistOnClick = false, // nếu true thì click sẽ toggle "giữ hover"
  held, // nếu user cung cấp prop này thì component hoạt động controlled
  onHeldChange, // callback khi thay đổi trạng thái held
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    /**
     * persistOnClick: nếu true thì click sẽ toggle trạng thái giữ (hover giữ)
     * held: optional controlled prop (boolean)
     * onHeldChange: callback (newHeld:boolean) khi thay đổi
     */
    persistOnClick?: boolean
    held?: boolean
    onHeldChange?: (v: boolean) => void
  }) {
  const Comp = asChild ? Slot : "button"

  // internal state chỉ dùng khi không có prop `held` (uncontrolled)
  const [internalHeld, setInternalHeld] = React.useState(false)
  // để hiện hover tạm thời khi rê chuột
  const [isHovering, setIsHovering] = React.useState(false)

  // determine nếu controlled
  const isControlled = typeof held === "boolean"
  const isHeld = isControlled ? (held as boolean) : internalHeld

  // lớp áp dụng khi active (hover giữ)
  const activeClass = heldClasses[variant ?? "default"] ?? ""

  // wrapper handlers (giữ các handler cũ nếu có)
  const handleMouseEnter = (e: React.MouseEvent) => {
    setIsHovering(true)
    // forwarded onMouseEnter (nếu người dùng truyền vào)
    if (props.onMouseEnter) props.onMouseEnter(e)
  }
  const handleMouseLeave = (e: React.MouseEvent) => {
    setIsHovering(false)
    if (props.onMouseLeave) props.onMouseLeave(e)
  }

  const handleClick = (e: React.MouseEvent) => {
    if (persistOnClick) {
      const next = !isHeld
      if (!isControlled) setInternalHeld(next)
      onHeldChange?.(next)
      // khi persistOnClick true, tránh hành vi mặc định nếu cần — nhưng mặc định vẫn cho click event bình thường
    }
    if (props.onClick) props.onClick(e)
  }

  // keyboard: hỗ trợ Space/Enter toggle khi persistOnClick
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (persistOnClick && (e.key === " " || e.key === "Enter")) {
      const next = !isHeld
      if (!isControlled) setInternalHeld(next)
      onHeldChange?.(next)
    }
    if (props.onKeyDown) props.onKeyDown(e)
  }

  // trạng thái hiển thị: nếu đang rê hoặc đang held thì áp dụng lớp "active"
  const shouldShowActive = isHovering || isHeld

  return (
    <Comp
      data-slot="button"
      // thêm aria-pressed để trợ năng khi dùng cơ chế "giữ"
      aria-pressed={persistOnClick ? (isHeld ? "true" : "false") : undefined}
      // thêm data attribute để debug / styling nếu cần
      data-held={isHeld ? "true" : "false"}
      className={cn(
        buttonVariants({ variant, size, className }),
        // nếu active thì gắn lớp held tương ứng
        shouldShowActive ? activeClass : undefined
      )}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      {...props}
    />
  )
}

export { Button, buttonVariants }
