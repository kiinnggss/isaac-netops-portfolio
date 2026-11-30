import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface AgentBlockProps {
  built: boolean;
  active?: boolean;
  frameLabel: string;
  children: ReactNode;
  className?: string;
}

export default function AgentBlock({
  built,
  active = false,
  frameLabel,
  children,
  className = "",
}: AgentBlockProps) {
  return (
    <div
      className={`relative transition-all duration-300 ${
        !built ? "agent-wireframe" : ""
      } ${active ? "agent-lock" : ""} ${className}`}
    >
      {/* Micro wireframe dimension tag visible only while assembling */}
      {!built && (
        <div className="pointer-events-none absolute top-2.5 right-3 z-10 rounded border border-white/15 bg-black/90 px-1.5 py-0.5 font-mono-tech text-[9px] text-neutral-500">
          {frameLabel}
        </div>
      )}

      <motion.div
        initial={false}
        animate={{
          opacity: built ? 1 : 0.14,
          y: built ? 0 : 6,
          filter: built ? "blur(0px)" : "blur(1.5px)",
        }}
        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
