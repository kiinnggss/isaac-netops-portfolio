import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, FastForward, Check } from "lucide-react";

export type AgentId = "net-agent" | "hw-diag" | "topo-bot" | "cable-ops";

export const AGENTS: ReadonlyArray<{
  id: AgentId;
  label: string;
  color: string;
  textColor: string;
}> = [
  { id: "net-agent", label: "net-agent", color: "#E05A2B", textColor: "#FFFFFF" },
  { id: "hw-diag", label: "hw-diag", color: "#F26B3A", textColor: "#000000" },
  { id: "topo-bot", label: "topo-bot", color: "#C2410C", textColor: "#FFFFFF" },
  { id: "cable-ops", label: "cable-ops", color: "#FB923C", textColor: "#000000" },
];

export type AgentAssignments = Partial<Record<AgentId, { targetId: string; rx: number; ry: number }>>;

interface CursorPos {
  x: number;
  y: number;
  visible: boolean;
  clicking: boolean;
}

interface AgenticBuildLayerProps {
  assignments: AgentAssignments;
  builtCount: number;
  totalCount: number;
  statusText: string;
  isBusy: boolean;
  cursorsEnabled: boolean;
  onSkipAll: () => void;
  onReplay: () => void;
}

const AMBIENT_WAYPOINTS: Record<AgentId, Array<{ targetId: string; rx: number; ry: number }>> = {
  "net-agent": [
    { targetId: "hero", rx: 0.78, ry: 0.3 },
    { targetId: "cap-0", rx: 0.78, ry: 0.25 },
    { targetId: "lab-topology", rx: 0.24, ry: 0.3 },
    { targetId: "exp-0", rx: 0.8, ry: 0.28 },
    { targetId: "proj-0", rx: 0.76, ry: 0.26 },
    { targetId: "contact-card", rx: 0.82, ry: 0.32 },
  ],
  "topo-bot": [
    { targetId: "cap-2", rx: 0.75, ry: 0.28 },
    { targetId: "lab-inspector", rx: 0.78, ry: 0.22 },
    { targetId: "certifications", rx: 0.72, ry: 0.35 },
    { targetId: "proj-2", rx: 0.74, ry: 0.24 },
    { targetId: "faq-list", rx: 0.84, ry: 0.25 },
  ],
  "hw-diag": [],
  "cable-ops": [],
};

function resolveTarget(
  targetId: string,
  rx: number,
  ry: number
): { x: number; y: number } | null {
  const el = document.querySelector(`[data-agent-target="${targetId}"]`);
  if (!el) return null;
  const rect = el.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return null;
  if (rect.bottom < 0 || rect.top > window.innerHeight) return null;
  return {
    x: Math.round(rect.left + rect.width * rx),
    y: Math.round(rect.top + rect.height * ry),
  };
}

export default function AgenticBuildLayer({
  assignments,
  builtCount,
  totalCount,
  statusText,
  isBusy,
  cursorsEnabled,
  onSkipAll,
  onReplay,
}: AgenticBuildLayerProps) {
  const [positions, setPositions] = useState<Record<AgentId, CursorPos>>({
    "net-agent": { x: 180, y: 120, visible: false, clicking: false },
    "hw-diag": { x: 340, y: 280, visible: false, clicking: false },
    "topo-bot": { x: 640, y: 280, visible: false, clicking: false },
    "cable-ops": { x: 920, y: 280, visible: false, clicking: false },
  });
  const [ambientTick, setAmbientTick] = useState(0);

  const allBuilt = builtCount >= totalCount;

  useEffect(() => {
    if (isBusy || !cursorsEnabled) return;
    const timer = window.setInterval(() => {
      setAmbientTick((t) => t + 1);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [isBusy, cursorsEnabled]);

  useEffect(() => {
    if (!cursorsEnabled) return;

    const update = () => {
      setPositions((prev) => {
        const next = { ...prev };
        for (const agent of AGENTS) {
          const assigned = assignments[agent.id];
          if (assigned) {
            const pos = resolveTarget(assigned.targetId, assigned.rx, assigned.ry);
            if (pos) {
              next[agent.id] = { x: pos.x, y: pos.y, visible: true, clicking: true };
            } else {
              next[agent.id] = { ...prev[agent.id], visible: false, clicking: false };
            }
          } else if (!isBusy) {
            // Subtle ambient patrol on visible blocks after active build finishes
            const waypoints = AMBIENT_WAYPOINTS[agent.id];
            if (!waypoints.length) {
              next[agent.id] = { ...prev[agent.id], visible: false, clicking: false };
              continue;
            }
            const visibleWaypoints = waypoints
              .map((wp) => ({ wp, pos: resolveTarget(wp.targetId, wp.rx, wp.ry) }))
              .filter((item): item is { wp: (typeof waypoints)[number]; pos: { x: number; y: number } } => item.pos !== null);

            if (visibleWaypoints.length > 0) {
              const pick = visibleWaypoints[ambientTick % visibleWaypoints.length];
              next[agent.id] = {
                x: pick.pos.x,
                y: pick.pos.y,
                visible: true,
                clicking: false,
              };
            } else {
              next[agent.id] = { ...prev[agent.id], visible: false, clicking: false };
            }
          } else {
            next[agent.id] = { ...prev[agent.id], visible: false, clicking: false };
          }
        }
        return next;
      });
    };

    const raf = window.requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [assignments, isBusy, cursorsEnabled, ambientTick]);

  return (
    <>
      {/* Tiny multiplayer agent cursors overlay */}
      <AnimatePresence>
        {cursorsEnabled && (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
          >
            {AGENTS.map((agent) => {
              const pos = positions[agent.id];
              const assignedTarget = assignments[agent.id]?.targetId ?? "";
              return (
                <motion.div
                  key={agent.id}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{
                    x: pos.x,
                    y: pos.y,
                    opacity: pos.visible ? (isBusy ? 0.96 : 0.72) : 0,
                    scale: pos.visible ? 1 : 0.75,
                  }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{
                    type: "spring",
                    stiffness: isBusy ? 270 : 100,
                    damping: isBusy ? 25 : 22,
                    mass: 0.55,
                  }}
                  className="absolute top-0 left-0 will-change-transform"
                >
                  {/* Tiny 9x11px pointer arrow */}
                  <svg
                    width="9"
                    height="11"
                    viewBox="0 0 9 11"
                    fill="none"
                    className="block drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]"
                  >
                    <path
                      d="M0.75 0.75L8.25 4.85L4.65 5.95L3.1 9.85L0.75 0.75Z"
                      fill={agent.color}
                      stroke="#000000"
                      strokeWidth="0.85"
                      strokeLinejoin="round"
                    />
                  </svg>

                  {/* Micro click ripple when placing a block */}
                  {isBusy && pos.clicking && (
                    <motion.span
                      key={`${agent.id}-${assignedTarget}`}
                      initial={{ scale: 0.4, opacity: 0.8 }}
                      animate={{ scale: 2.2, opacity: 0 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      style={{ borderColor: agent.color }}
                      className="absolute -top-1 -left-1 h-2.5 w-2.5 rounded-full border"
                    />
                  )}

                  {/* Ultra-compact micro nameplate */}
                  <div
                    style={{
                      backgroundColor: agent.color,
                      color: agent.textColor,
                    }}
                    className="ml-2 -mt-0.5 inline-flex items-center rounded-[4px] px-1.5 py-[1.5px] font-mono-tech text-[8.5px] font-semibold leading-none tracking-tight shadow-sm"
                  >
                    {agent.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </AnimatePresence>

      {/* Compact bottom-right agentic build telemetry pill */}
      <div className="fixed right-4 bottom-4 z-40">
        <div className="flex items-center gap-2.5 rounded-full border border-[#E05A2B]/35 bg-black/92 px-3 py-1.5 text-[11px] backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.9)]">
          <span className="relative flex h-1.5 w-1.5">
            {isBusy || !allBuilt ? (
              <>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E05A2B] opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#E05A2B]" />
              </>
            ) : (
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            )}
          </span>

          <span className="font-mono-tech text-neutral-300">{statusText}</span>

          <span className="font-mono-tech text-[#E05A2B]">
            {builtCount}/{totalCount}
          </span>

          {!allBuilt ? (
            <button
              type="button"
              onClick={onSkipAll}
              className="inline-flex items-center gap-1 rounded-full border border-[#E05A2B]/35 px-2 py-0.5 text-[10px] text-neutral-200 transition-colors hover:border-[#E05A2B] hover:text-white cursor-pointer"
            >
              <FastForward className="h-2.5 w-2.5 text-[#E05A2B]" />
              Build all
            </button>
          ) : (
            <button
              type="button"
              onClick={onReplay}
              className="inline-flex items-center gap-1 rounded-full border border-[#E05A2B]/35 px-2 py-0.5 text-[10px] text-neutral-200 transition-colors hover:border-[#E05A2B] hover:text-white cursor-pointer"
            >
              <RotateCcw className="h-2.5 w-2.5 text-[#E05A2B]" />
              Replay
            </button>
          )}
          {allBuilt && <Check className="h-3 w-3 text-emerald-400" />}
        </div>
      </div>
    </>
  );
}
