import * as React from "react";
import { cn } from "@/lib/utils";

const Button = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "default" | "primary" | "ghost" | "outline" | "secondary";
    size?: "sm" | "md" | "lg" | "xl";
  }
>(({ className, variant = "default", size = "md", ...props }, ref) => {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-xl font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:pointer-events-none disabled:opacity-50 select-none",
        {
          "bg-white text-black hover:bg-white/90 active:scale-[0.97]": variant === "primary",
          "bg-secondary text-foreground hover:bg-secondary/80 active:scale-[0.97]": variant === "default",
          "bg-transparent text-foreground hover:bg-white/5": variant === "ghost",
          "border border-white/10 bg-transparent text-foreground hover:bg-white/5 active:scale-[0.97]": variant === "outline",
          "bg-white/5 text-foreground hover:bg-white/10": variant === "secondary",
        },
        {
          "h-8 px-3 text-xs": size === "sm",
          "h-10 px-4 text-sm": size === "md",
          "h-12 px-6 text-base": size === "lg",
          "h-14 px-8 text-lg": size === "xl",
        },
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Button.displayName = "Button";

export { Button };
