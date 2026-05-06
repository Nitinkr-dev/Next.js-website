"use client";

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  // variant controls
  distance?: number; // translateY distance
  duration?: number;
  delay?: number;
  stagger?: number;
  once?: boolean;
};

export default function Reveal({
  children,
  className = "",
  distance = 40,
  duration = 0.6,
  delay = 0,
  stagger = 0,
  once = true,
}: RevealProps) {
  const reduce = useReducedMotion();

  const variants = {
    hidden: { opacity: 0, y: distance / 2 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduce ? 0 : duration,
        delay: reduce ? 0 : delay,
        when: "beforeChildren",
        staggerChildren: stagger,
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once }}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}
