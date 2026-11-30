import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface AgentBlockProps {
  targetId: string;
  built: boolean;
  active?: boolean;
  frameLabel: string;
  children: ReactNode;
  className?: string;
}

export default function AgentBlock({
  targetId,
  built,
  active = false,
  frameLabel,
  children,
  className = "",
}: AgentBlockProps) {
  return (
    <div
      data-agent-target={targetId}
      className={`relative transition-all duration-300 ${
        !built ? "agent-wireframe" : ""
      } ${active ? "agent-lock" : ""} ${className}`}
    >
      {/* Micro deep-orange Framer corner handles while an agent cursor is placing this block */}
      {active && (
        <>
          <span className="pointer-events-none absolute -top-[2px] -left-[2px] z-20 h-1.5 w-1.5 bg-[#E05A2B]" />
          <span className="pointer-events-none absolute -top-[2px] -right-[2px] z-20 h-1.5 w-1.5 bg-[#E05A2B]" />
          <span className="pointer-events-none absolute -bottom-[2px] -left-[2px] z-20 h-1.5 w-1.5 bg-[#E05A2B]" />
          <span className="pointer-events-none absolute -bottom-[2px] -right-[2px] z-20 h-1.5 w-1.5 bg-[#E05A2B]" />
        </>
      )}

      {/* Micro wireframe dimension tag visible only before the block is built */}
      {!built && (
        <div className="pointer-events-none absolute top-2.5 right-3 z-10 rounded border border-[#E05A2B]/35 bg-black/90 px-1.5 py-0.5 font-mono-tech text-[9px] text-[#E05A2B]/80">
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
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
