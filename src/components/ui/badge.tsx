"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

const Badge = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    variant?: "default" | "primary" | "outline" | "subtle";
  }
>(({ className, variant = "default", ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors",
      {
        "bg-white/10 text-white": variant === "default",
        "bg-white text-black": variant === "primary",
        "border border-white/20 text-white": variant === "outline",
        "bg-white/5 text-white/60": variant === "subtle",
      },
      className
    )}
    {...props}
  />
));
Badge.displayName = "Badge";

export { Badge };
