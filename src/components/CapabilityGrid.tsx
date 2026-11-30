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

interface CapabilityGridProps {
  buildStage: number;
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

export default function CapabilityGrid({ buildStage }: CapabilityGridProps) {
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
            const tileBuilt = idx < 4 ? buildStage >= 2 : buildStage >= 3;
            const tileActive = (idx < 4 && buildStage === 1) || (idx >= 4 && buildStage === 2);

            return (
              <button
                key={cap.id}
                type="button"
                data-agent-target={`cap-${idx}`}
                onClick={() => setSelected(cap)}
                className={`framer-cell group relative flex min-h-[164px] flex-col justify-between p-6 text-left cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-white/40 ${
                  tileActive ? "agent-lock" : ""
                }`}
              >
                {!tileBuilt && (
                  <span className="pointer-events-none absolute top-3 right-3 font-mono-tech text-[9px] text-neutral-600">
                    tile-0{idx + 1}
                  </span>
                )}

                <motion.div
                  initial={false}
                  animate={{
                    opacity: tileBuilt ? 1 : 0.16,
                    y: tileBuilt ? 0 : 4,
                  }}
                  transition={{ duration: 0.3, delay: tileBuilt ? (idx % 4) * 0.05 : 0 }}
                  className="flex h-full flex-col justify-between"
                >
                  {/* Rounded app-style icon tile */}
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-[#0c0c0c] transition-transform duration-200 group-hover:scale-[1.04]"
                    style={{
                      boxShadow: `inset 0 1px 0 0 rgba(255,255,255,0.08), 0 0 24px -10px ${cap.accent}`,
                    }}
                  >
                    <CapabilityIcon icon={cap.icon} color={cap.accent} />
                  </div>

                  {/* Muted title + crisp white arrow CTA */}
                  <div className="mt-7">
                    <div className="text-[13px] font-medium text-neutral-400">
                      {cap.title}
                    </div>
                    <div className="mt-0.5 inline-flex items-center gap-1.5 text-[14px] font-medium text-white">
                      <span>{cap.actionLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-neutral-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-white" />
                    </div>
                  </div>
                </motion.div>
              </button>
            );
          })}
        </div>

        {/* Full-width bottom endpoint bar (inspired by Framer MCP server URL strip) */}
        <div
          data-agent-target="endpoint-bar"
          className="flex flex-col items-start justify-between gap-3 border-t border-white/10 bg-black px-6 py-4 sm:flex-row sm:items-center"
        >
          <p className="text-[13px] text-neutral-400">
            Need on-site infrastructure support, hardware repair, or Cisco lab architecture?{" "}
            <a
              href="#contact"
              className="text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
            >
              Reach out directly
            </a>{" "}
            or copy the address.
          </p>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-[#0b0b0b] px-3 py-1.5 font-mono-tech text-[12px] text-neutral-200 transition-colors hover:border-white/25 hover:text-white cursor-pointer"
          >
            <span>{PROFILE.email}</span>
            {copiedEmail ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-neutral-500" />
            )}
          </button>
        </div>
      </div>

      {/* Capability Spec Modal */}
      <AnimatePresence>
        {selected && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl border border-white/15 bg-[#080808] p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-black">
                    <CapabilityIcon icon={selected.icon} color={selected.accent} />
                  </div>
                  <div>
                    <div className="font-mono-tech text-[11px] uppercase tracking-wider text-neutral-500">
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
                  className="rounded-lg border border-white/10 p-1.5 text-neutral-400 transition-colors hover:border-white/25 hover:text-white cursor-pointer"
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
                <div className="font-mono-tech text-[10px] uppercase tracking-wider text-neutral-500">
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
