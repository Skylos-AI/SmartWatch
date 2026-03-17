import { ButtonHTMLAttributes, forwardRef } from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-full font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal disabled:pointer-events-none disabled:opacity-50",
          {
            "bg-teal text-navy hover:bg-teal/90 shadow-[0_0_15px_rgba(0,212,200,0.3)] hover:shadow-[0_0_25px_rgba(0,212,200,0.5)]": variant === 'primary',
            "border-2 border-teal text-teal hover:bg-teal/10 hover:shadow-[0_0_15px_rgba(0,212,200,0.2)]": variant === 'outline',
            "text-white hover:bg-white/10": variant === 'ghost',
            "h-9 px-4 text-sm": size === 'sm',
            "h-11 px-6 text-base": size === 'md',
            "h-14 px-8 text-lg": size === 'lg',
          },
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"
