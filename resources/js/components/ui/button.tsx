import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-0 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 dark:focus-visible:ring-gray-300",
  {
    variants: {
      variant: {
        primary: "bg-[#0919AD] text-white shadow-xs hover:bg-[#0919AD]/90",
        default:
          "bg-[#0919AD] text-white shadow-xs hover:bg-[#0919AD]/90",
        destructive:
          "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline:
          "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
        ghost:
          "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline",
        danger: "bg-red-500 text-white border hover:bg-red-700 dark:border-gray-800 dark:bg-red-500 dark:text-gray-50 dark:hover:bg-red-700",
        info: "bg-white text-sky-500 border hover:bg-sky-900 dark:bg-gray-900 dark:text-sky-500 dark:hover:bg-sky-900",
        indigo: "bg-indigo-500 text-white border hover:bg-indigo-700 dark:border-gray-800 dark:bg-indigo-500 dark:text-gray-50 dark:hover:bg-indigo-700",
        green: "bg-green-500 text-white border hover:bg-green-700 dark:border-gray-800 dark:bg-green-500 dark:text-gray-50 dark:hover:bg-green-700",
        yellow: "bg-yellow-500 text-white border hover:bg-yellow-700 dark:border-gray-800 dark:bg-yellow-500 dark:text-gray-50 dark:hover:bg-yellow-700",
        cyan: "bg-cyan-500 text-white border hover:bg-cyan-700 dark:border-gray-800 dark:bg-cyan-500 dark:text-gray-50 dark:hover:bg-cyan-700",
      },
      size: {
        default: "px-3 py-[7px]",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-7 w-7",
        input: 'px-3 py-2 h-9 rounded-md'
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
