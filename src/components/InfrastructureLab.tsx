import { useState } from "react";
import {
  Activity,
  BatteryCharging,
  Check,
  Copy,
  Network,
  Radio,
  Router,
  ShieldAlert,
  Terminal,
} from "lucide-react";
import { INFRA_NODES, type InfraNode } from "../data/portfolioData";
import AgentBlock from "./AgentBlock";

interface InfrastructureLabProps {
  builtTargets: Set<string>;
  activeTargets: Set<string>;
}

function NodeIcon({ layer }: { layer: InfraNode["layer"] }) {
  const cls = "h-3.5 w-3.5";
  switch (layer) {
    case "Core":
      return <Router className={cls} />;
    case "Access":
      return <Network className={cls} />;
    case "Wireless":
      return <Radio className={cls} />;
    case "Power":
      return <BatteryCharging className={cls} />;
    default:
      return <Activity className={cls} />;
  }
}

export default function InfrastructureLab({
  builtTargets,
  activeTargets,
}: InfrastructureLabProps) {
  const [selectedId, setSelectedId] = useState<string>("core-r1");
  const [failoverActive, setFailoverActive] = useState(false);
  const [copiedConfig, setCopiedConfig] = useState(false);

  const selectedNode =
    INFRA_NODES.find((node) => node.id === selectedId) ?? INFRA_NODES[0];

  const getEffectiveStatus = (node: InfraNode): InfraNode["status"] => {
    if (failoverActive && node.id === "core-r1") return "degraded";
    if (failoverActive && node.id === "core-r2") return "online";
    return node.status;
  };

  const handleCopyConfig = async () => {
    try {
      await navigator.clipboard.writeText(selectedNode.configLines.join("\n"));
      setCopiedConfig(true);
      window.setTimeout(() => setCopiedConfig(false), 1800);
    } catch {
      setCopiedConfig(false);
    }
  };

  return (
    <section
      id="lab"
      data-agent-section="lab"
      className="mx-auto max-w-[1200px] px-5 pt-24 sm:px-8 sm:pt-32"
    >
      <AgentBlock
        targetId="lab-header"
        built={builtTargets.has("lab-header")}
        active={activeTargets.has("lab-header")}
        frameLabel="heading · lab"
        className="mb-10 max-w-2xl rounded-xl p-1"
      >
        <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
          Inspect the infrastructure,
          <br />
          test the failover
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-neutral-400">
          Every link, VLAN trunk, wireless bridge, and UPS unit is built to stay predictable under load. Click any node to inspect its Cisco IOS policy or simulate a primary gateway outage.
        </p>
      </AgentBlock>

      <div className="framer-frame">
        <div className="grid grid-cols-1 lg:grid-cols-2 framer-hairline-grid">
          {/* Left Panel: Interactive Topology Canvas */}
          <AgentBlock
            targetId="lab-topology"
            built={builtTargets.has("lab-topology")}
            active={activeTargets.has("lab-topology")}
            frameLabel="panel · topology-hsrp"
            className="flex flex-col justify-between bg-black p-6 sm:p-8"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#E05A2B]/30 bg-[#120805] px-2.5 py-1 font-mono-tech text-[11px] text-neutral-200">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      failoverActive ? "bg-amber-400" : "bg-[#E05A2B]"
                    }`}
                  />
                  {failoverActive
                    ? "HSRP Active: Core-R2 · Failover <3.0s"
                    : "HSRP Active: Core-R1 · VIP 192.168.10.1"}
                </div>

                <button
                  type="button"
                  onClick={() => setFailoverActive((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E05A2B]/40 bg-[#140905] px-3 py-1.5 font-mono-tech text-[11px] text-white transition-colors hover:border-[#E05A2B] hover:bg-[#1e0d07] cursor-pointer"
                >
                  <ShieldAlert className="h-3.5 w-3.5 text-[#E05A2B]" />
                  {failoverActive ? "Restore Core-R1" : "Simulate R1 Failover"}
                </button>
              </div>

              {/* Clean SVG + Node Topology Diagram */}
              <div className="mt-6 rounded-xl border border-white/10 bg-[#050505] p-5">
                <div className="grid grid-cols-2 gap-3">
                  {/* Core-R1 */}
                  <button
                    type="button"
                    onClick={() => setSelectedId("core-r1")}
                    className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                      selectedId === "core-r1"
                        ? "border-[#E05A2B] bg-[#140905]"
                        : "border-white/10 bg-black hover:border-[#E05A2B]/45"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-[11px] font-medium text-white">
                        Core-R1
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full ${
                          failoverActive ? "bg-red-500" : "bg-[#E05A2B]"
                        }`}
                      />
                    </div>
                    <div className="mt-1 font-mono-tech text-[10px] text-neutral-500">
                      Cisco 2911 · Pri 110
                    </div>
                    <div className="mt-2 font-mono-tech text-[10px] text-neutral-400">
                      {failoverActive ? "LINK DOWN" : "ACTIVE · 192.168.10.2"}
                    </div>
                  </button>

                  {/* Core-R2 */}
                  <button
                    type="button"
                    onClick={() => setSelectedId("core-r2")}
                    className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                      selectedId === "core-r2"
                        ? "border-[#E05A2B] bg-[#140905]"
                        : "border-white/10 bg-black hover:border-[#E05A2B]/45"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-[11px] font-medium text-white">
                        Core-R2
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full ${
                          failoverActive ? "bg-[#E05A2B]" : "bg-neutral-500"
                        }`}
                      />
                    </div>
                    <div className="mt-1 font-mono-tech text-[10px] text-neutral-500">
                      Cisco 2911 · Pri 100
                    </div>
                    <div className="mt-2 font-mono-tech text-[10px] text-neutral-400">
                      {failoverActive ? "ACTIVE · FAILOVER" : "STANDBY · 192.168.10.3"}
                    </div>
                  </button>
                </div>

                {/* Trunk Connector SVG */}
                <div className="my-1 flex justify-center">
                  <svg width="240" height="36" viewBox="0 0 240 36" fill="none">
                    <path
                      d="M55 0 V18 H120 V36"
                      stroke={failoverActive ? "rgba(239,68,68,0.4)" : "#E05A2B"}
                      strokeWidth="1.6"
                      strokeDasharray={failoverActive ? "4 4" : undefined}
                    />
                    <path
                      d="M185 0 V18 H120 V36"
                      stroke={failoverActive ? "#E05A2B" : "rgba(255,255,255,0.22)"}
                      strokeWidth="1.6"
                      strokeDasharray={failoverActive ? undefined : "4 4"}
                    />
                    <circle cx="120" cy="18" r="3" fill="#E05A2B" />
                  </svg>
                </div>

                {/* Access Switch */}
                <button
                  type="button"
                  onClick={() => setSelectedId("cat2960-sw1")}
                  className={`w-full rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                    selectedId === "cat2960-sw1"
                      ? "border-[#E05A2B] bg-[#140905]"
                      : "border-white/10 bg-black hover:border-[#E05A2B]/45"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[11px] font-medium text-white">
                      Cat2960-SW1 · 802.1Q Trunk
                    </span>
                    <span className="font-mono-tech text-[10px] text-[#F26B3A]">
                      VLAN 10 / 20 / 30
                    </span>
                  </div>
                  <div className="mt-1 font-mono-tech text-[10px] text-neutral-500">
                    Port Security: Sticky MAC · T568B Structured Drops
                  </div>
                </button>

                {/* Edge Wireless & Power Nodes */}
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedId("radio-ap01")}
                    className={`rounded-xl border p-3 text-left transition-all cursor-pointer ${
                      selectedId === "radio-ap01"
                        ? "border-[#E05A2B] bg-[#140905]"
                        : "border-white/10 bg-black hover:border-[#E05A2B]/45"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-[11px] text-white">Radio-AP01</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#E05A2B]" />
                    </div>
                    <div className="mt-1 font-mono-tech text-[10px] text-neutral-500">
                      5GHz Bridge · -54 dBm
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedId("ups-rack01")}
                    className={`rounded-xl border p-3 text-left transition-all cursor-pointer ${
                      selectedId === "ups-rack01"
                        ? "border-[#E05A2B] bg-[#140905]"
                        : "border-white/10 bg-black hover:border-[#E05A2B]/45"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-[11px] text-white">UPS-Rack01</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#E05A2B]" />
                    </div>
                    <div className="mt-1 font-mono-tech text-[10px] text-neutral-500">
                      AVR 230V · 44% Load
                    </div>
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="font-display text-lg font-medium text-white">
                Redundant by design
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-neutral-400">
                Dual gateway routers share virtual IP{" "}
                <code className="font-mono-tech text-[#F26B3A]">192.168.10.1</code> over HSRP v2, while Catalyst access ports isolate broadcast domains and block unauthorized MAC addresses.
              </p>
            </div>
          </AgentBlock>

          {/* Right Panel: Framer-Style Two-Pane Dark Node & Config Inspector */}
          <AgentBlock
            targetId="lab-inspector"
            built={builtTargets.has("lab-inspector")}
            active={activeTargets.has("lab-inspector")}
            frameLabel="panel · node-inspector"
            className="flex flex-col justify-between bg-black p-6 sm:p-8"
          >
            <div className="overflow-hidden rounded-xl border border-white/12 bg-[#0b0b0b]">
              <div className="grid grid-cols-1 sm:grid-cols-12 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
                {/* Left sub-pane: Device Tree */}
                <div className="sm:col-span-5 p-3">
                  <div className="mb-2 flex items-center justify-between px-2 py-1">
                    <span className="text-[11px] font-medium text-neutral-300">Nodes</span>
                    <span className="font-mono-tech text-[10px] text-[#E05A2B]">
                      {INFRA_NODES.length} active
                    </span>
                  </div>

                  <div className="space-y-1">
                    {INFRA_NODES.map((node) => {
                      const active = node.id === selectedNode.id;
                      const effectiveStatus = getEffectiveStatus(node);
                      return (
                        <button
                          key={node.id}
                          type="button"
                          onClick={() => setSelectedId(node.id)}
                          className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left transition-colors cursor-pointer ${
                            active
                              ? "bg-[#E05A2B]/18 text-white ring-1 ring-[#E05A2B]/45"
                              : "text-neutral-400 hover:bg-white/5 hover:text-neutral-200"
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <NodeIcon layer={node.layer} />
                            <span className="truncate font-mono-tech text-[11.5px]">
                              {node.name}
                            </span>
                          </div>
                          <span
                            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                              effectiveStatus === "degraded"
                                ? "bg-red-500"
                                : effectiveStatus === "standby"
                                ? "bg-neutral-500"
                                : "bg-[#E05A2B]"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right sub-pane: Node Spec & CLI Output */}
                <div className="sm:col-span-7 flex flex-col justify-between p-3.5">
                  <div>
                    <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                      <div>
                        <div className="font-mono-tech text-[11px] text-white">
                          {selectedNode.configTitle}
                        </div>
                        <div className="text-[11px] text-neutral-500">
                          {selectedNode.hardware} · {selectedNode.ip}
                        </div>
                      </div>
                      <Terminal className="h-3.5 w-3.5 text-[#E05A2B]" />
                    </div>

                    <pre className="mt-3 overflow-x-auto font-mono-tech text-[11px] leading-relaxed text-neutral-300">
                      <code>{selectedNode.configLines.join("\n")}</code>
                    </pre>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                    <span className="font-mono-tech text-[10px] text-neutral-500">
                      {selectedNode.ports}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyConfig}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#E05A2B]/35 bg-[#120805] px-2.5 py-1 font-mono-tech text-[10.5px] text-neutral-100 transition-colors hover:border-[#E05A2B] hover:text-white cursor-pointer"
                    >
                      {copiedConfig ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3 text-[#E05A2B]" />
                          Copy config
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="font-display text-lg font-medium text-white">
                Review every port and policy
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-neutral-400">
                From switchport sticky MAC rules to outdoor radio SNR margins and UPS inverter load checks, every node stays documented and auditable.
              </p>
            </div>
          </AgentBlock>
        </div>
      </div>
    </section>
  );
}
