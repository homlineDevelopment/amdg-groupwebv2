"use client";
/**
 * 3D tilt/hover depth effect for cards. The card rotates toward the pointer with
 * a spring and lifts its content slightly. Disabled for touch and reduced motion.
 */
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import type { ReactNode } from "react";

interface TiltProps {
  children: ReactNode;
  className?: string;
  /** Max rotation in degrees. */
  max?: number;
}

export default function Tilt({ children, className = "", max = 10 }: TiltProps) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 220, damping: 22, mass: 0.6 };
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-max, max]), spring);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [max, -max]), spring);
  const lift = useSpring(0, spring);

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <div style={{ perspective: 900 }} className="h-full">
      <motion.div
        className={className}
        style={{ rotateX, rotateY, z: lift, transformStyle: "preserve-3d" }}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          px.set((e.clientX - r.left) / r.width - 0.5);
          py.set((e.clientY - r.top) / r.height - 0.5);
          lift.set(24);
        }}
        onPointerLeave={() => {
          px.set(0);
          py.set(0);
          lift.set(0);
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
