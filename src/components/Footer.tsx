import React from "react";
import { motion } from "framer-motion";

export default function Footer(): React.ReactElement {
  return (
    <motion.div
      onClick={() => window.open("https://beta.tntx.ai", "_blank")}
      className="cursor-pointer static bottom-4 left-4 lg:bottom-8 lg:left-8 text-white text-3xl lg:text-5xl font-bungee tracking-[0.1em] uppercase z-10"
      initial={{ opacity: 0, x: -350 }}
      animate={{ opacity: [1, 0.7, 1], x: 5 }}
      transition={{
        opacity: { duration: 5, repeat: Infinity, ease: "easeInOut" },
        x: { duration: 0.8 },
      }}
    >
      Live in beta!
    </motion.div>
  );
}
