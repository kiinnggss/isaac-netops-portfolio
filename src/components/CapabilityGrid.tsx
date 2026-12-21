import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BatteryCharging,
  Cable,
  Check,
  Copy,
  Cpu,
  Network,
  Printer,
  Radio,
  Router,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  CAPABILITIES,
  PROFILE,
  type CapabilityIconKey,
  type CapabilityItem,
} from "../data/portfolioData";
import AgentBlock from "./AgentBlock";

interface CapabilityGridProps {
  builtTargets: Set<string>;
  activeTargets: Set<string>;
}

function CapabilityIcon({ icon, color }: { icon: CapabilityIconKey; color: string }) {
  const props = { className: "h-5 w-5", style: { color } };
  switch (icon) {
    case "switch":
      return <Network {...props} />;
    case "router":
      return <Router {...props} />;
    case "radio":
      return <Radio {...props} />;
    case "cable":
      return <Cable {...props} />;
    case "cpu":
      return <Cpu {...props} />;
    case "ups":
      return <BatteryCharging {...props} />;
    case "printer":
      return <Printer {...props} />;
    case "shield":
      return <ShieldCheck {...props} />;
  }
}

export default function CapabilityGrid({
  builtTargets,
  activeTargets,
}: CapabilityGridProps) {
  const [selected, setSelected] = useState<CapabilityItem | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="capabilities" className="mx-auto max-w-[1200px] px-5 sm:px-8">
      <div className="framer-frame">
        {/* 4-column hairline grid modeled directly on Framer MCP */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 framer-hairline-grid">
          {CAPABILITIES.map((cap, idx) => {
            const targetId = `cap-${idx}`;
            const tileBuilt = builtTargets.has(targetId);
            const tileActive = activeTargets.has(targetId);

            return (
              <button
                key={cap.id}
                type="button"
                data-agent-target={targetId}
                onClick={() => setSelected(cap)}
                className={`framer-cell group relative flex min-h-[164px] flex-col justify-between p-6 text-left cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#E05A2B] ${
                  !tileBuilt ? "agent-wireframe" : ""
                } ${tileActive ? "agent-lock" : ""}`}
              >
                {tileActive && (
                  <>
                    <span className="pointer-events-none absolute top-0 left-0 z-20 h-1.5 w-1.5 bg-[#E05A2B]" />
                    <span className="pointer-events-none absolute top-0 right-0 z-20 h-1.5 w-1.5 bg-[#E05A2B]" />
                    <span className="pointer-events-none absolute bottom-0 left-0 z-20 h-1.5 w-1.5 bg-[#E05A2B]" />
                    <span className="pointer-events-none absolute bottom-0 right-0 z-20 h-1.5 w-1.5 bg-[#E05A2B]" />
                  </>
                )}

                {!tileBuilt && (
                  <span className="pointer-events-none absolute top-3 right-3 font-mono-tech text-[9px] text-[#E05A2B]/80">
                    tile-0{idx + 1}
                  </span>
                )}

                <motion.div
                  initial={false}
                  animate={{
                    opacity: tileBuilt ? 1 : 0.14,
                    y: tileBuilt ? 0 : 5,
                  }}
                  transition={{ duration: 0.28 }}
                  className="flex h-full flex-col justify-between"
                >
                  {/* Clean inline icon mark without decorative squircle box */}
                  <div className="flex items-center justify-between">
                    <CapabilityIcon icon={cap.icon} color={cap.accent} />
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider text-neutral-500">
                      Spec
                    </span>
                  </div>

                  {/* Muted title + action CTA */}
                  <div className="mt-7">
                    <div className="text-[13px] font-medium text-neutral-400">
                      {cap.title}
                    </div>
                    <div className="mt-0.5 inline-flex items-center gap-1.5 text-[14px] font-medium text-white group-hover:text-[#F26B3A] transition-colors">
                      <span>{cap.actionLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#E05A2B] transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                  </div>
                </motion.div>
              </button>
            );
          })}
        </div>

        {/* Full-width bottom endpoint bar */}
        <AgentBlock
          targetId="endpoint-bar"
          built={builtTargets.has("endpoint-bar")}
          active={activeTargets.has("endpoint-bar")}
          frameLabel="bar · endpoint"
          className="border-t border-white/10 bg-black"
        >
          <div className="flex flex-col items-start justify-between gap-3 px-6 py-4 sm:flex-row sm:items-center">
            <p className="text-[13px] text-neutral-400">
              Need on-site infrastructure support, hardware repair, or Cisco lab architecture?{" "}
              <a
                href="#contact"
                className="text-[#F26B3A] underline decoration-[#E05A2B]/50 underline-offset-4 transition-colors hover:decoration-[#F26B3A]"
              >
                Reach out directly
              </a>{" "}
              or copy the address.
            </p>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E05A2B]/30 bg-[#0d0705] px-3 py-1.5 font-mono-tech text-[12px] text-neutral-100 transition-colors hover:border-[#E05A2B] hover:text-white cursor-pointer"
            >
              <span>{PROFILE.email}</span>
              {copiedEmail ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-[#E05A2B]" />
              )}
            </button>
          </div>
        </AgentBlock>
      </div>

      {/* Capability Spec Modal */}
      <AnimatePresence>
        {selected && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selected.title}
              initial={{ opacity: 0, scale: 0.95, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 6 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-[28px] border border-[#E05A2B]/35 bg-[#080808] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_24px_48px_rgba(0,0,0,0.8)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-black"
                    style={{
                      boxShadow: `0 0 20px -8px ${selected.accent}`,
                    }}
                  >
                    <CapabilityIcon icon={selected.icon} color={selected.accent} />
                  </div>
                  <div>
                    <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#E05A2B]">
                      Hardware &amp; NetOps Spec
                    </div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      {selected.title}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close specification"
                  className="rounded-lg border border-white/10 p-1.5 text-neutral-400 transition-colors hover:border-[#E05A2B]/50 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-neutral-300">
                {selected.summary}
              </p>

              <div className="mt-5 space-y-2">
                <div className="font-mono-tech text-[11px] uppercase tracking-wider text-neutral-500">
                  Core Competencies
                </div>
                <ul className="space-y-1.5 text-[13px] text-neutral-300">
                  {selected.specs.map((spec) => (
                    <li key={spec} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: selected.accent }}
                      />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 rounded-xl border border-white/10 bg-black p-3.5">
                <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#E05A2B]">
                  Field Evidence
                </div>
                <p className="mt-1 text-[13px] text-neutral-300">{selected.fieldProof}</p>
              </div>

              <div className="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-black p-3.5">
                <pre className="font-mono-tech text-[11.5px] leading-relaxed text-neutral-300">
                  <code>{selected.cliOrChecklist}</code>
                </pre>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
