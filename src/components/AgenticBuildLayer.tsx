import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, FastForward, Check } from "lucide-react";

export interface AgentCursorDef {
  id: string;
  label: string;
  color: string;
  target: string;
  offsetX: number;
  offsetY: number;
}

interface CursorPos {
  x: number;
  y: number;
  visible: boolean;
  clicking: boolean;
}

interface AgenticBuildLayerProps {
  buildStage: number;
  isBuilding: boolean;
  cursorsEnabled: boolean;
  onSkip: () => void;
  onReplay: () => void;
}

const AGENTS = [
  { id: "net-agent", label: "net-agent", color: "#38BDF8" },
  { id: "hw-diag", label: "hw-diag", color: "#A78BFA" },
  { id: "topo-bot", label: "topo-bot", color: "#34D399" },
  { id: "cable-ops", label: "cable-ops", color: "#FB923C" },
] as const;

type AgentId = (typeof AGENTS)[number]["id"];

const STAGE_TARGETS: Record<number, Record<AgentId, { selector: string; rx: number; ry: number }>> = {
  0: {
    "net-agent": { selector: '[data-agent-target="hero"]', rx: 0.18, ry: 0.35 },
    "hw-diag": { selector: '[data-agent-target="cap-0"]', rx: 0.3, ry: 0.45 },
    "topo-bot": { selector: '[data-agent-target="cap-2"]', rx: 0.55, ry: 0.45 },
    "cable-ops": { selector: '[data-agent-target="cap-3"]', rx: 0.72, ry: 0.45 },
  },
  1: {
    "net-agent": { selector: '[data-agent-target="hero"]', rx: 0.52, ry: 0.62 },
    "hw-diag": { selector: '[data-agent-target="cap-1"]', rx: 0.42, ry: 0.5 },
    "topo-bot": { selector: '[data-agent-target="cap-2"]', rx: 0.38, ry: 0.52 },
    "cable-ops": { selector: '[data-agent-target="cap-3"]', rx: 0.6, ry: 0.48 },
  },
  2: {
    "net-agent": { selector: '[data-agent-target="cap-4"]', rx: 0.35, ry: 0.52 },
    "hw-diag": { selector: '[data-agent-target="cap-5"]', rx: 0.48, ry: 0.46 },
    "topo-bot": { selector: '[data-agent-target="cap-6"]', rx: 0.44, ry: 0.5 },
    "cable-ops": { selector: '[data-agent-target="cap-7"]', rx: 0.58, ry: 0.55 },
  },
  3: {
    "net-agent": { selector: '[data-agent-target="endpoint-bar"]', rx: 0.82, ry: 0.5 },
    "hw-diag": { selector: '[data-agent-target="lab-inspector"]', rx: 0.35, ry: 0.42 },
    "topo-bot": { selector: '[data-agent-target="lab-topology"]', rx: 0.5, ry: 0.48 },
    "cable-ops": { selector: '[data-agent-target="lab-inspector"]', rx: 0.74, ry: 0.68 },
  },
  4: {
    "net-agent": { selector: '[data-agent-target="experience"]', rx: 0.28, ry: 0.25 },
    "hw-diag": { selector: '[data-agent-target="certifications"]', rx: 0.65, ry: 0.45 },
    "topo-bot": { selector: '[data-agent-target="projects"]', rx: 0.4, ry: 0.3 },
    "cable-ops": { selector: '[data-agent-target="experience"]', rx: 0.62, ry: 0.55 },
  },
};

const AMBIENT_WAYPOINTS: Record<AgentId, Array<{ selector: string; rx: number; ry: number }>> = {
  "net-agent": [
    { selector: '[data-agent-target="hero"]', rx: 0.74, ry: 0.32 },
    { selector: '[data-agent-target="cap-0"]', rx: 0.78, ry: 0.26 },
    { selector: '[data-agent-target="lab-topology"]', rx: 0.26, ry: 0.34 },
    { selector: '[data-agent-target="endpoint-bar"]', rx: 0.86, ry: 0.5 },
  ],
  "topo-bot": [
    { selector: '[data-agent-target="cap-2"]', rx: 0.76, ry: 0.28 },
    { selector: '[data-agent-target="lab-inspector"]', rx: 0.78, ry: 0.24 },
    { selector: '[data-agent-target="cap-6"]', rx: 0.72, ry: 0.3 },
    { selector: '[data-agent-target="projects"]', rx: 0.75, ry: 0.22 },
  ],
  "hw-diag": [],
  "cable-ops": [],
};

const STAGE_LABELS = [
  "Scaffolding layout frames...",
  "Mounting hero & identity...",
  "Populating 8 hardware specs...",
  "Wiring Cisco topology & rack...",
  "Syncing field history & certs...",
  "Canvas verified · 0% loss",
];

function resolvePosition(selector: string, rx: number, ry: number): { x: number; y: number } | null {
  const el = document.querySelector(selector);
  if (!el) return null;
  const rect = el.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return null;
  // Keep cursor in viewport bounds when element is near or inside view
  if (rect.bottom < 0 || rect.top > window.innerHeight) {
    return null;
  }
  return {
    x: Math.round(rect.left + rect.width * rx),
    y: Math.round(rect.top + rect.height * ry),
  };
}

export default function AgenticBuildLayer({
  buildStage,
  isBuilding,
  cursorsEnabled,
  onSkip,
  onReplay,
}: AgenticBuildLayerProps) {
  const [positions, setPositions] = useState<Record<AgentId, CursorPos>>({
    "net-agent": { x: 180, y: 140, visible: false, clicking: false },
    "hw-diag": { x: 340, y: 320, visible: false, clicking: false },
    "topo-bot": { x: 640, y: 320, visible: false, clicking: false },
    "cable-ops": { x: 920, y: 320, visible: false, clicking: false },
  });
  const [ambientTick, setAmbientTick] = useState(0);

  // Ambient patrol tick after initial build finishes
  useEffect(() => {
    if (isBuilding || !cursorsEnabled) return;
    const timer = window.setInterval(() => {
      setAmbientTick((t) => t + 1);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isBuilding, cursorsEnabled]);

  // Recompute tiny cursor coordinates from real DOM targets
  useEffect(() => {
    if (!cursorsEnabled) return;

    const update = () => {
      setPositions((prev) => {
        const next = { ...prev };
        for (const agent of AGENTS) {
          if (isBuilding) {
            const stageMap = STAGE_TARGETS[Math.min(buildStage, 4)];
            const target = stageMap[agent.id];
            const pos = resolvePosition(target.selector, target.rx, target.ry);
            if (pos) {
              next[agent.id] = { x: pos.x, y: pos.y, visible: true, clicking: true };
            } else {
              next[agent.id] = { ...prev[agent.id], visible: false, clicking: false };
            }
          } else {
            const waypoints = AMBIENT_WAYPOINTS[agent.id];
            if (!waypoints.length) {
              next[agent.id] = { ...prev[agent.id], visible: false, clicking: false };
              continue;
            }
            const wp = waypoints[ambientTick % waypoints.length];
            const pos = resolvePosition(wp.selector, wp.rx, wp.ry);
            if (pos) {
              next[agent.id] = { x: pos.x, y: pos.y, visible: true, clicking: false };
            } else {
              next[agent.id] = { ...prev[agent.id], visible: false, clicking: false };
            }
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
  }, [buildStage, isBuilding, cursorsEnabled, ambientTick]);

  const progress = Math.min(100, Math.round((buildStage / 5) * 100));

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
              return (
                <motion.div
                  key={agent.id}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{
                    x: pos.x,
                    y: pos.y,
                    opacity: pos.visible ? (isBuilding ? 0.95 : 0.68) : 0,
                    scale: pos.visible ? 1 : 0.75,
                  }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{
                    type: "spring",
                    stiffness: isBuilding ? 240 : 95,
                    damping: isBuilding ? 24 : 22,
                    mass: 0.6,
                  }}
                  className="absolute top-0 left-0 will-change-transform"
                >
                  {/* Tiny 9x11px pointer arrow */}
                  <svg
                    width="9"
                    height="11"
                    viewBox="0 0 9 11"
                    fill="none"
                    className="block drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]"
                  >
                    <path
                      d="M0.75 0.75L8.25 4.85L4.65 5.95L3.1 9.85L0.75 0.75Z"
                      fill={agent.color}
                      stroke="#000000"
                      strokeWidth="0.85"
                      strokeLinejoin="round"
                    />
                  </svg>

                  {/* Micro click ripple when placing a section */}
                  {isBuilding && pos.clicking && (
                    <motion.span
                      key={`${agent.id}-${buildStage}`}
                      initial={{ scale: 0.4, opacity: 0.7 }}
                      animate={{ scale: 2.1, opacity: 0 }}
                      transition={{ duration: 0.55, ease: "easeOut" }}
                      style={{ borderColor: agent.color }}
                      className="absolute -top-1 -left-1 h-2.5 w-2.5 rounded-full border"
                    />
                  )}

                  {/* Ultra-compact micro nameplate */}
                  <div
                    style={{
                      backgroundColor: agent.color,
                      color: "#000000",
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
        <div className="flex items-center gap-2.5 rounded-full border border-white/15 bg-black/90 px-3 py-1.5 text-[11px] backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.85)]">
          <span className="relative flex h-1.5 w-1.5">
            {isBuilding ? (
              <>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-sky-400" />
              </>
            ) : (
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            )}
          </span>

          <span className="font-mono-tech text-neutral-300">
            {STAGE_LABELS[Math.min(buildStage, 5)]}
          </span>

          {isBuilding ? (
            <>
              <span className="font-mono-tech text-neutral-500">{progress}%</span>
              <button
                type="button"
                onClick={onSkip}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 px-2 py-0.5 text-[10px] text-neutral-300 transition-colors hover:border-white/30 hover:text-white cursor-pointer"
              >
                <FastForward className="h-2.5 w-2.5" />
                Skip
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onReplay}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 px-2 py-0.5 text-[10px] text-neutral-300 transition-colors hover:border-white/30 hover:text-white cursor-pointer"
            >
              <RotateCcw className="h-2.5 w-2.5" />
              Replay
            </button>
          )}
          {!isBuilding && <Check className="h-3 w-3 text-emerald-400" />}
        </div>
      </div>
    </>
  );
}
