"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const STORAGE_KEY = "skycinema-visited";

export function FirstVisitSplash({ children }: { children: React.ReactNode }) {
  const [phase, setPhase] = useState<"checking" | "splash" | "done">("checking");

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem(STORAGE_KEY)) {
      setPhase("done");
      return;
    }
    setPhase("splash");
  }, []);

  const handleZoomComplete = () => {
    sessionStorage.setItem(STORAGE_KEY, "1");
    setPhase("done");
  };

  if (phase === "checking") {
    return (
      <div className="min-h-screen bg-[#020617]" style={{ visibility: "hidden" }}>
        {children}
      </div>
    );
  }

  if (phase === "done") {
    return (
      <>
        <motion.div
          className="fixed inset-0 z-100 bg-[#020617] pointer-events-none"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          aria-hidden
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {children}
        </motion.div>
      </>
    );
  }

  return (
    <>
      <motion.div
        className="fixed inset-0 z-100 flex items-center justify-center bg-[#020617]"
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
      >
        <motion.div
          className="flex items-center justify-center w-full px-4"
          initial={{ scale: 1 }}
          animate={{ scale: 5 }}
          transition={{
            duration: 2,
            ease: "easeIn",
          }}
          onAnimationComplete={handleZoomComplete}
        >
          <motion.span
            className="text-slate-50 whitespace-nowrap text-center"
            style={{
              fontFamily: "var(--font-monoton), sans-serif",
              fontSize: "clamp(2.5rem, 14vw, 11rem)",
            }}
            initial={{ color: "rgb(248, 250, 252)" }}
            animate={{ color: "#020617" }}
            transition={{
              duration: 1.8,
              ease: "easeIn",
            }}
          >
            Sky Cinema
          </motion.span>
        </motion.div>
      </motion.div>
      <div style={{ opacity: 0 }} aria-hidden>
        {children}
      </div>
    </>
  );
}
