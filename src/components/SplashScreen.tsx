"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandMark, CupWaveDivider } from "./BrandMark";

export function SplashScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 780);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeOut" } }}
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center overflow-hidden bg-cream px-6"
          aria-hidden="true"
        >
          {/* Soft rising caramel sun behind the wordmark */}
          <motion.div
            initial={{ scale: 0.7, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="mb-3 h-8 w-8 rounded-full bg-caramel/25 ring-8 ring-caramel/[0.07]"
          />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            className="text-center"
          >
            <BrandMark />
          </motion.div>

          {/* Gentle cup waves rising from bottom */}
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 0.9 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="absolute bottom-0 inset-x-0"
          >
            <CupWaveDivider className="h-20 sm:h-28" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
