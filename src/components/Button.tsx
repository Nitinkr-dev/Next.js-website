"use client";

import { motion } from "framer-motion";
import React from "react";

export default function Button({ children, className = "", onClick, href }: any) {
  const base = "inline-flex items-center justify-center rounded-lg font-semibold";

  const btn = (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 18 }}
      className={`${base} ${className} ripple`}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );

  if (href) {
    return (
      <a href={href} aria-label={typeof children === "string" ? children : undefined}>
        {btn}
      </a>
    );
  }

  return btn;
}
