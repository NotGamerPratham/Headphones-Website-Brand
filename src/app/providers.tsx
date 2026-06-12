"use client";
import { ReactNode, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { CartModal } from "@/components/sections/CartModal";
import { LoadingScreen } from "@/components/shared/LoadingScreen";
import { Toaster } from "sonner";

export function Providers({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {loading ? (
        <LoadingScreen key="loading" />
      ) : (
        <div key="app">
          <ScrollProgress />
          <CustomCursor />
          <Navbar />
          {children}
          <CartModal />
          <Footer />
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "rgba(0,0,0,0.9)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#fff",
                borderRadius: "12px",
              },
            }}
          />
          <div className="noise-overlay" />
        </div>
      )}
    </AnimatePresence>
  );
}
