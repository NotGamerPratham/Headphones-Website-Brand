"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

const DialogContext = React.createContext<{ open: boolean; onOpenChange: (v: boolean) => void }>({
  open: false,
  onOpenChange: () => {},
});

function Dialog({ open: controlledOpen, onOpenChange, children }: React.PropsWithChildren<{
  open?: boolean;
  onOpenChange?: (v: boolean) => void;
}>) {
  const [internalOpen, setInternalOpen] = React.useState(false);
  const open = controlledOpen ?? internalOpen;
  const onOpenChangeFn = onOpenChange ?? setInternalOpen;

  return (
    <DialogContext.Provider value={{ open, onOpenChange: onOpenChangeFn }}>
      {children}
    </DialogContext.Provider>
  );
}

function DialogTrigger({ children, className }: React.PropsWithChildren<{ className?: string }>) {
  const { onOpenChange } = React.useContext(DialogContext);
  return (
    <button className={className} onClick={() => onOpenChange(true)}>
      {children}
    </button>
  );
}

function DialogContent({ className, children }: React.PropsWithChildren<{ className?: string }>) {
  const { open, onOpenChange } = React.useContext(DialogContext);
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => onOpenChange(false)} />
      <div
        className={cn(
          "relative w-full max-w-lg rounded-2xl border border-white/10 bg-black/90 p-6 shadow-2xl backdrop-blur-2xl",
          className
        )}
      >
        <button
          onClick={() => onOpenChange(false)}
          className="absolute right-4 top-4 rounded-full p-1 text-white/40 hover:text-white transition-colors"
          aria-label="Close"
        >
          ✕
        </button>
        {children}
      </div>
    </div>
  );
}
DialogContent.displayName = "DialogContent";

function DialogHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-col space-y-1.5 text-center sm:text-left mb-4", className)} {...props} />;
}
DialogHeader.displayName = "DialogHeader";

function DialogTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h2 className={cn("text-lg font-semibold", className)} {...props} />;
}
DialogTitle.displayName = "DialogTitle";

export { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle };
