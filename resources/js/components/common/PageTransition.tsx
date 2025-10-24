import { motion } from "framer-motion";
import React from "react";

/**
 * Komponen ini membungkus halaman dan memberi efek animasi transisi
 * saat berpindah halaman menggunakan Inertia.js
 */
export default function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}
