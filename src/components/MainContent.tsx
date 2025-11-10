import React from "react";
import { motion } from "framer-motion";

export default function MainContent(): React.ReactElement {
  return (
    <main className="absolute top-1/2 left-0 translate-y-[-60%] lg:bottom-0 lg:top-auto lg:left-1/2 lg:-translate-x-1/2 lg:translate-y-0">
      <motion.img
        src="/TNTXcooking.png"
        alt="TNTX Character Cooking"
        className="min-w-[100vw] lg:min-w-0 lg:min-w-[50vw] max-h-[100dvh] object-contain"
        initial={{ opacity: 0, scale: 0.8, y: 50 }}
        animate={{
          opacity: 1,
          scale: 1,
          y: [0, -15, 0],
        }}
        transition={{
          opacity: { duration: 1.3 },
          scale: { duration: 1.3 },
          y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
        }}
      />
    </main>
  );
}
