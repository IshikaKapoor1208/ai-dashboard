"use client";

import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { useRef } from "react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  distance?: number;
  amount?: number;
};

type StaggerGroupProps = {
  children: React.ReactNode;
  className?: string;
  staggerChildren?: number;
  delayChildren?: number;
  amount?: number;
};

type StaggerItemProps = {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  distance?: number;
};

type SectionTransitionProps = {
  children: React.ReactNode;
  className?: string;
};

const cinematicEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Reveal({
  children,
  className = "",
  delay = 0,
  duration = 0.85,
  distance = 32,
  amount = 0.28,
}: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration, delay, ease: cinematicEase }}
      viewport={{ once: false, amount }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGroup({
  children,
  className = "",
  staggerChildren = 0.1,
  delayChildren = 0,
  amount = 0.2,
}: StaggerGroupProps) {
  const variants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  };

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount }}
      variants={variants}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
  duration = 0.7,
  distance = 22,
}: StaggerItemProps) {
  const variants: Variants = {
    hidden: { opacity: 0, y: distance },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration,
        ease: cinematicEase,
      },
    },
  };

  return (
    <motion.div className={className} variants={variants}>
      {children}
    </motion.div>
  );
}

export function SectionTransition({
  children,
  className = "",
}: SectionTransitionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.18, 0.5, 0.82, 1],
    [0.2, 1, 1, 1, 0.2],
  );
  const y = useTransform(scrollYProgress, [0, 0.22, 0.78, 1], [56, 0, 0, -56]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.985, 1, 1, 0.985]);

  return (
    <motion.section
      ref={sectionRef}
      className={className}
      style={{ opacity, y, scale }}
      transition={{ duration: 0.9, ease: cinematicEase }}
    >
      {children}
    </motion.section>
  );
}
