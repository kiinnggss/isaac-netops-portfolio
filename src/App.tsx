import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Download,
  Github,
  Mail,
  MousePointer2,
  Phone,
  RotateCcw,
} from "lucide-react";
import AgentBlock from "./components/AgentBlock";
import AgenticBuildLayer, {
  AGENTS,
  type AgentAssignments,
} from "./components/AgenticBuildLayer";
import CapabilityGrid from "./components/CapabilityGrid";
import ExperienceAndProjects from "./components/ExperienceAndProjects";
import InfrastructureLab from "./components/InfrastructureLab";
import { PROFILE } from "./data/portfolioData";

const ALL_TARGETS = [
  "navbar",
  "hero",
  "cap-0",
  "cap-1",
  "cap-2",
  "cap-3",
  "cap-4",
  "cap-5",
  "cap-6",
  "cap-7",
  "endpoint-bar",
  "lab-header",
  "lab-topology",
  "lab-inspector",
  "exp-header",
  "exp-0",
  "exp-1",
  "exp-2",
  "exp-3",
  "certifications",
  "proj-header",
  "proj-0",
  "proj-1",
  "proj-2",
  "proj-3",
  "faq-header",
  "faq-list",
  "contact-card",
] as const;

const TARGET_LABELS: Record<string, string> = {
  navbar: "navigation bar",
  hero: "hero headline",
  "cap-0": "Cisco Switching spec",
  "cap-1": "Routing & HSRP spec",
  "cap-2": "Wireless Radio spec",
  "cap-3": "Structured Cabling spec",
  "cap-4": "Desktop Repair spec",
  "cap-5": "UPS Power spec",
  "cap-6": "Printers spec",
  "cap-7": "ACL Defense spec",
  "endpoint-bar": "contact endpoint bar",
  "lab-header": "infrastructure lab",
  "lab-topology": "HSRP topology canvas",
  "lab-inspector": "node config inspector",
  "exp-header": "field experience",
  "exp-0": "Tosett NYSC role",
  "exp-1": "Edkints instructor role",
  "exp-2": "Hoffenheim internship",
  "exp-3": "Babcock University B.Sc.",
  certifications: "verified certifications",
  "proj-header": "networking labs",
  "proj-0": "Cisco Defense Topology",
  "proj-1": "CCNA Interactive Hub",
  "proj-2": "CCNA Curriculum Compiler",
  "proj-3": "CCNA Studio",
  "faq-header": "FAQ section",
  "faq-list": "FAQ accordion",
  "contact-card": "direct dispatch card",
};

export default function App() {
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const [builtTargets, setBuiltTargets] = useState<Set<string>>(() =>
    prefersReducedMotion ? new Set(ALL_TARGETS) : new Set()
  );
  const [activeTargets, setActiveTargets] = useState<Set<string>>(() => new Set());
  const [assignments, setAssignments] = useState<AgentAssignments>({});
  const [statusText, setStatusText] = useState<string>(
    prefersReducedMotion ? "Canvas verified · 0% loss" : "Scaffolding visible blocks..."
  );
  const [isBusy, setIsBusy] = useState<boolean>(false);
  const [cursorsEnabled, setCursorsEnabled] = useState(true);
  const [runKey, setRunKey] = useState(0);

  const builtRef = useRef<Set<string>>(
    prefersReducedMotion ? new Set(ALL_TARGETS) : new Set()
  );
  const visibleTargetsRef = useRef<Set<string>>(new Set());
  const isRunningBatchRef = useRef<boolean>(false);
  const timersRef = useRef<number[]>([]);

  const clearPendingTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    isRunningBatchRef.current = false;
  }, []);

  const scheduleNextBatch = useCallback(() => {
    if (isRunningBatchRef.current) return;

    // Pick up to 4 unbuilt blocks that are currently inside the user's viewport
    const batch: string[] = [];
    for (const id of ALL_TARGETS) {
      if (visibleTargetsRef.current.has(id) && !builtRef.current.has(id)) {
        batch.push(id);
        if (batch.length >= AGENTS.length) break;
      }
    }

    if (batch.length === 0) {
      setActiveTargets(new Set());
      setAssignments({});
      setIsBusy(false);
      if (builtRef.current.size >= ALL_TARGETS.length) {
        setStatusText("Canvas verified · 0% loss");
      } else {
        setStatusText("Scroll down to build next blocks");
      }
      return;
    }

    isRunningBatchRef.current = true;
    setIsBusy(true);

    const nextAssignments: AgentAssignments = {};
    batch.forEach((targetId, idx) => {
      const agent = AGENTS[idx];
      nextAssignments[agent.id] = {
        targetId,
        rx: 0.42 + (idx % 2) * 0.14,
        ry: 0.46 + Math.floor(idx / 2) * 0.08,
      };
    });

    const firstLabel = TARGET_LABELS[batch[0]] ?? batch[0];
    setStatusText(
      batch.length === 1
        ? `Building ${firstLabel}...`
        : `Building ${firstLabel} +${batch.length - 1}...`
    );
    setAssignments(nextAssignments);
    setActiveTargets(new Set(batch));

    const lockTimer = window.setTimeout(() => {
      batch.forEach((id) => builtRef.current.add(id));
      setBuiltTargets(new Set(builtRef.current));
    }, 360);

    const nextTimer = window.setTimeout(() => {
      isRunningBatchRef.current = false;
      setActiveTargets(new Set());
      scheduleNextBatch();
    }, 640);

    timersRef.current.push(lockTimer, nextTimer);
  }, []);

  // Observe every individual [data-agent-target] element so nothing builds off-screen
  useEffect(() => {
    if (prefersReducedMotion && runKey === 0) return;

    visibleTargetsRef.current = new Set();
    clearPendingTimers();

    const elements = document.querySelectorAll<HTMLElement>("[data-agent-target]");
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let sawNewVisible = false;
        entries.forEach((entry) => {
          const id = entry.target.getAttribute("data-agent-target");
          if (!id) return;
          if (entry.isIntersecting) {
            visibleTargetsRef.current.add(id);
            if (!builtRef.current.has(id)) {
              sawNewVisible = true;
            }
          } else {
            visibleTargetsRef.current.delete(id);
          }
        });
        if (sawNewVisible) {
          scheduleNextBatch();
        }
      },
      {
        rootMargin: "0px 0px -8% 0px",
        threshold: 0.2,
      }
    );

    elements.forEach((el) => observer.observe(el));

    // Kick off initial viewport scan right after mount
    const initTimer = window.setTimeout(() => {
      scheduleNextBatch();
    }, 150);
    timersRef.current.push(initTimer);

    return () => {
      observer.disconnect();
      clearPendingTimers();
    };
  }, [runKey, prefersReducedMotion, clearPendingTimers, scheduleNextBatch]);

  const handleSkipAll = useCallback(() => {
    clearPendingTimers();
    builtRef.current = new Set(ALL_TARGETS);
    setBuiltTargets(new Set(ALL_TARGETS));
    setActiveTargets(new Set());
    setAssignments({});
    setIsBusy(false);
    setStatusText("Canvas verified · 0% loss");
  }, [clearPendingTimers]);

  const handleReplay = useCallback(() => {
    clearPendingTimers();
    window.scrollTo({ top: 0, behavior: "smooth" });
    setCursorsEnabled(true);
    builtRef.current = new Set();
    setBuiltTargets(new Set());
    setActiveTargets(new Set());
    setAssignments({});
    setStatusText("Scaffolding visible blocks...");
    setIsBusy(false);
    setRunKey((k) => k + 1);
  }, [clearPendingTimers]);

  const builtCount = useMemo(() => builtTargets.size, [builtTargets]);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Tiny Agentic Build Cursors & Telemetry Pill */}
      <AgenticBuildLayer
        assignments={assignments}
        builtCount={builtCount}
        totalCount={ALL_TARGETS.length}
        statusText={statusText}
        isBusy={isBusy}
        cursorsEnabled={cursorsEnabled}
        onSkipAll={handleSkipAll}
        onReplay={handleReplay}
      />

      {/* Minimal Framer MCP-style Sticky Navbar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-black/88 backdrop-blur-md">
        <AgentBlock
          targetId="navbar"
          built={builtTargets.has("navbar")}
          active={activeTargets.has("navbar")}
          frameLabel="nav · 64px"
          className="mx-auto max-w-[1200px]"
        >
          <div className="flex h-16 items-center justify-between px-5 sm:px-8">
            <div className="flex items-center gap-8">
              <a href="#" className="inline-flex items-center gap-2.5 text-white">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#E05A2B] font-mono-tech text-[11px] font-bold text-white shadow-[0_0_16px_-4px_rgba(224,90,43,0.9)]">
                  GI
                </span>
                <span className="font-display text-[15px] font-semibold tracking-tight">
                  {PROFILE.shortName}
                </span>
              </a>

              <nav className="hidden items-center gap-6 text-[13.5px] text-neutral-400 md:flex">
                <a href="#capabilities" className="transition-colors hover:text-[#F26B3A]">
                  Capabilities
                </a>
                <a href="#lab" className="transition-colors hover:text-[#F26B3A]">
                  Lab
                </a>
                <a href="#experience" className="transition-colors hover:text-[#F26B3A]">
                  Experience
                </a>
                <a href="#projects" className="transition-colors hover:text-[#F26B3A]">
                  Projects
                </a>
                <a href="#faq" className="transition-colors hover:text-[#F26B3A]">
                  FAQ
                </a>
              </nav>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setCursorsEnabled((v) => !v)}
                title="Toggle tiny agent cursors"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-white/12 px-2.5 py-1.5 font-mono-tech text-[11px] text-neutral-400 transition-colors hover:border-[#E05A2B]/60 hover:text-white cursor-pointer"
              >
                <MousePointer2 className="h-3 w-3 text-[#E05A2B]" />
                <span>Cursors: {cursorsEnabled ? "On" : "Off"}</span>
              </button>

              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[13px] text-neutral-300 transition-colors hover:text-white"
              >
                <Download className="h-3.5 w-3.5 text-[#E05A2B]" />
                <span>Resume</span>
              </a>

              <a
                href="#contact"
                className="btn-orange inline-flex items-center rounded-lg px-3.5 py-1.5 text-[13px] font-medium"
              >
                Contact
              </a>
            </div>
          </div>
        </AgentBlock>
      </header>

      <main className="pb-28">
        {/* Hero Section */}
        <section className="mx-auto max-w-[1200px] px-5 pt-16 pb-12 sm:px-8 sm:pt-24 sm:pb-16">
          <AgentBlock
            targetId="hero"
            built={builtTargets.has("hero")}
            active={activeTargets.has("hero")}
            frameLabel="hero · 1200×240"
            className="max-w-3xl rounded-2xl p-1"
          >
            <div>
              <h1
                className="font-display font-semibold leading-[1.05] text-white"
                style={{ fontSize: "clamp(2.25rem, 4.8vw, 3.375rem)" }}
              >
                Hardware, switching, and{" "}
                <span className="text-[#E05A2B]">resilient networks</span>
              </h1>

              <p className="mt-5 max-w-[64ch] text-[16px] leading-relaxed text-neutral-400 sm:text-[18px]">
                I am {PROFILE.name}, {PROFILE.role} in {PROFILE.location}. I diagnose and repair endpoints, crimp structured cabling, commission Cisco switches and wireless radios, and design fault-tolerant VLAN topologies.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="btn-orange inline-flex items-center rounded-lg px-5 py-3 text-sm font-semibold"
                >
                  Book a network audit
                </a>
                <a
                  href="#lab"
                  className="inline-flex items-center px-2 py-2 text-sm font-medium text-neutral-300 transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Inspect Cisco lab
                </a>
              </div>
            </div>
          </AgentBlock>
        </section>

        {/* 4-Column Capabilities Grid */}
        <CapabilityGrid
          builtTargets={builtTargets}
          activeTargets={activeTargets}
        />

        {/* 2-Column Interactive Cisco Failover Topology & Node Inspector */}
        <InfrastructureLab
          builtTargets={builtTargets}
          activeTargets={activeTargets}
        />

        {/* Field Experience, Certifications, Networking Projects & FAQ */}
        <ExperienceAndProjects
          builtTargets={builtTargets}
          activeTargets={activeTargets}
        />

        {/* Direct Contact Panel */}
        <section
          id="contact"
          data-agent-section="contact"
          className="mx-auto max-w-[1200px] px-5 pt-24 sm:px-8 sm:pt-32"
        >
          <AgentBlock
            targetId="contact-card"
            built={builtTargets.has("contact-card")}
            active={activeTargets.has("contact-card")}
            frameLabel="panel · direct-dispatch"
            className="framer-frame p-8 sm:p-12"
          >
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div className="max-w-xl">
                <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#E05A2B]">
                  Direct Dispatch
                </div>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Bring reliable infrastructure to your site
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-neutral-400">
                  Available for IT infrastructure support, network operations, structured cabling, hardware diagnostics, and Cisco lab engineering.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="btn-orange inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-[13.5px] font-medium"
                >
                  <Mail className="h-4 w-4" />
                  <span>{PROFILE.email}</span>
                </a>

                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E05A2B]/35 bg-[#120805] px-4 py-2.5 font-mono-tech text-[12.5px] text-neutral-200 transition-colors hover:border-[#E05A2B] hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5 text-[#E05A2B]" />
                  <span>{PROFILE.phone}</span>
                </a>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-[13px] text-neutral-500">
              <div className="flex flex-wrap items-center gap-5">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-neutral-400 transition-colors hover:text-[#F26B3A]"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>github.com/kiinnggss</span>
                </a>
                <a
                  href={PROFILE.softwarePortfolio}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-neutral-400 transition-colors hover:text-[#F26B3A]"
                >
                  <span>Software Portfolio</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-neutral-400 transition-colors hover:text-[#F26B3A]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download CV (PDF)</span>
                </a>
              </div>

              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex items-center gap-1.5 font-mono-tech text-[11.5px] text-neutral-400 transition-colors hover:text-[#F26B3A] cursor-pointer"
              >
                <RotateCcw className="h-3 w-3 text-[#E05A2B]" />
                <span>Replay agentic build</span>
              </button>
            </div>
          </AgentBlock>
        </section>
      </main>
    </div>
  );
}
