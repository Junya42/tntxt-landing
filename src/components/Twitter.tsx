import React from "react";
import { motion } from "framer-motion";

export default function Twitter(): React.ReactElement {
  return (
    <motion.a
      href="https://x.com/TNTXDOTAI"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 p-2 border bg-primary rounded-lg hover:bg-gray-800"
      initial="rest"
      animate="rest"
    >
      <svg
        className="w-11 h-11 p-1 fill-white bg-black rounded-lg"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
      <span className="text-[2rem] font-bungee">
        <span className="text-white">@</span>
        <span className="text-accent">T</span>
        <span className="text-white">N</span>
        <span className="text-accent">T</span>
        <span className="text-white">XDOTAI</span>
      </span>
    </motion.a>
  );
}