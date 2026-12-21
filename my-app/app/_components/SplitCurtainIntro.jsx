"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EASE = [0.77, 0, 0.175, 1];

export default function OpeningReveal({ children }) {
  const [stage, setStage] = useState("line");

  useEffect(() => {
    const t1 = setTimeout(() => setStage("open"), 450);
    const t2 = setTimeout(() => setStage("done"), 1350);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <>
      <AnimatePresence>
        {stage !== "done" && (
          <motion.div
            key="opening-curtain"
            aria-hidden="true"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none fixed inset-0 z-50 flex overflow-hidden"
          >
            <motion.div
              initial={{ x: "0%" }}
              animate={{ x: stage === "open" ? "-100%" : "0%" }}
              transition={{ duration: 0.85, ease: EASE }}
              className="h-full w-1/2 bg-neutral-100"
            />

            <motion.div
              initial={{ x: "0%" }}
              animate={{ x: stage === "open" ? "100%" : "0%" }}
              transition={{ duration: 0.85, ease: EASE }}
              className="h-full w-1/2 bg-neutral-100"
            />

            <motion.div
              initial={{ scaleY: 0, opacity: 1 }}
              animate={{
                scaleY: 1,
                opacity: stage === "open" ? 0 : 1,
              }}
              transition={{
                scaleY: { duration: 0.4, ease: "easeInOut" },
                opacity: { duration: 0.25, ease: "easeOut" },
              }}
              className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 origin-top bg-neutral-300"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: stage === "line" ? 0 : 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </>
  );
}
