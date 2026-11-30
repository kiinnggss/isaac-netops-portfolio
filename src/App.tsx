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
  type AgentAssignments,
} from "./components/AgenticBuildLayer";
import CapabilityGrid from "./components/CapabilityGrid";
import ExperienceAndProjects from "./components/ExperienceAndProjects";
import InfrastructureLab from "./components/InfrastructureLab";
import { PROFILE } from "./data/portfolioData";

interface BuildWave {
  delayMs: number;
  label: string;
  targets: string[];
  assignments: AgentAssignments;
}

type SectionKey = "top" | "lab" | "experience" | "projects" | "faq" | "contact";

const SECTION_WAVES: Record<SectionKey, BuildWave[]> = {
  top: [
    {
      delayMs: 120,
      label: "Mounting navbar & hero...",
      targets: ["navbar", "hero"],
      assignments: {
        "net-agent": { targetId: "navbar", rx: 0.25, ry: 0.5 },
        "hw-diag": { targetId: "hero", rx: 0.42, ry: 0.5 },
      },
    },
    {
      delayMs: 680,
      label: "Assembling switching & RF tiles...",
      targets: ["cap-0", "cap-1", "cap-2", "cap-3"],
      assignments: {
        "net-agent": { targetId: "cap-0", rx: 0.45, ry: 0.5 },
        "hw-diag": { targetId: "cap-1", rx: 0.48, ry: 0.5 },
        "topo-bot": { targetId: "cap-2", rx: 0.52, ry: 0.5 },
        "cable-ops": { targetId: "cap-3", rx: 0.55, ry: 0.5 },
      },
    },
    {
      delayMs: 1320,
      label: "Mounting hardware & ACL specs...",
      targets: ["cap-4", "cap-5", "cap-6", "cap-7"],
      assignments: {
        "net-agent": { targetId: "cap-4", rx: 0.44, ry: 0.52 },
        "hw-diag": { targetId: "cap-5", rx: 0.5, ry: 0.5 },
        "topo-bot": { targetId: "cap-6", rx: 0.48, ry: 0.5 },
        "cable-ops": { targetId: "cap-7", rx: 0.56, ry: 0.52 },
      },
    },
    {
      delayMs: 1940,
      label: "Wiring contact endpoint bar...",
      targets: ["endpoint-bar"],
      assignments: {
        "net-agent": { targetId: "endpoint-bar", rx: 0.28, ry: 0.5 },
        "cable-ops": { targetId: "endpoint-bar", rx: 0.84, ry: 0.5 },
      },
    },
  ],
  lab: [
    {
      delayMs: 80,
      label: "Mounting lab heading...",
      targets: ["lab-header"],
      assignments: {
        "net-agent": { targetId: "lab-header", rx: 0.4, ry: 0.45 },
      },
    },
    {
      delayMs: 460,
      label: "Wiring Cisco HSRP topology & inspector...",
      targets: ["lab-topology", "lab-inspector"],
      assignments: {
        "topo-bot": { targetId: "lab-topology", rx: 0.48, ry: 0.44 },
        "hw-diag": { targetId: "lab-inspector", rx: 0.52, ry: 0.42 },
      },
    },
  ],
  experience: [
    {
      delayMs: 80,
      label: "Mounting experience section...",
      targets: ["exp-header"],
      assignments: {
        "net-agent": { targetId: "exp-header", rx: 0.35, ry: 0.5 },
      },
    },
    {
      delayMs: 440,
      label: "Populating NYSC & instruction roles...",
      targets: ["exp-0", "exp-1"],
      assignments: {
        "cable-ops": { targetId: "exp-0", rx: 0.42, ry: 0.45 },
        "hw-diag": { targetId: "exp-1", rx: 0.56, ry: 0.45 },
      },
    },
    {
      delayMs: 920,
      label: "Populating internship & B.Sc. record...",
      targets: ["exp-2", "exp-3"],
      assignments: {
        "topo-bot": { targetId: "exp-2", rx: 0.45, ry: 0.45 },
        "net-agent": { targetId: "exp-3", rx: 0.55, ry: 0.45 },
      },
    },
    {
      delayMs: 1380,
      label: "Verifying CompTIA A+ & CCNA certs...",
      targets: ["certifications"],
      assignments: {
        "hw-diag": { targetId: "certifications", rx: 0.25, ry: 0.5 },
        "topo-bot": { targetId: "certifications", rx: 0.72, ry: 0.5 },
      },
    },
  ],
  projects: [
    {
      delayMs: 80,
      label: "Mounting networking labs...",
      targets: ["proj-header"],
      assignments: {
        "topo-bot": { targetId: "proj-header", rx: 0.36, ry: 0.5 },
      },
    },
    {
      delayMs: 440,
      label: "Deploying 4 CCNA & topology cards...",
      targets: ["proj-0", "proj-1", "proj-2", "proj-3"],
      assignments: {
        "net-agent": { targetId: "proj-0", rx: 0.45, ry: 0.45 },
        "hw-diag": { targetId: "proj-1", rx: 0.52, ry: 0.45 },
        "topo-bot": { targetId: "proj-2", rx: 0.48, ry: 0.45 },
        "cable-ops": { targetId: "proj-3", rx: 0.55, ry: 0.45 },
      },
    },
  ],
  faq: [
    {
      delayMs: 80,
      label: "Assembling FAQ accordion...",
      targets: ["faq-header", "faq-list"],
      assignments: {
        "net-agent": { targetId: "faq-header", rx: 0.45, ry: 0.45 },
        "hw-diag": { targetId: "faq-list", rx: 0.5, ry: 0.38 },
      },
    },
  ],
  contact: [
    {
      delayMs: 80,
      label: "Finishing direct dispatch card...",
      targets: ["contact-card"],
      assignments: {
        "net-agent": { targetId: "contact-card", rx: 0.32, ry: 0.45 },
        "cable-ops": { targetId: "contact-card", rx: 0.78, ry: 0.48 },
      },
    },
  ],
};

const ALL_TARGETS = Object.values(SECTION_WAVES).flatMap((waves) =>
  waves.flatMap((w) => w.targets)
);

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
    prefersReducedMotion ? "Canvas verified · 0% loss" : "Scaffolding canvas..."
  );
  const [isBusy, setIsBusy] = useState<boolean>(!prefersReducedMotion);
  const [cursorsEnabled, setCursorsEnabled] = useState(true);
  const [runKey, setRunKey] = useState(0);

  const triggeredSectionsRef = useRef<Set<SectionKey>>(new Set());
  const timersRef = useRef<number[]>([]);

  const clearPendingTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const triggerSectionBuild = useCallback((section: SectionKey) => {
    if (triggeredSectionsRef.current.has(section)) return;
    triggeredSectionsRef.current.add(section);

    const waves = SECTION_WAVES[section];
    setIsBusy(true);

    waves.forEach((wave) => {
      const startId = window.setTimeout(() => {
        setStatusText(wave.label);
        setAssignments(wave.assignments);
        setActiveTargets(new Set(wave.targets));
      }, wave.delayMs);

      const lockId = window.setTimeout(() => {
        setBuiltTargets((prev) => {
          const next = new Set(prev);
          wave.targets.forEach((t) => next.add(t));
          return next;
        });
      }, wave.delayMs + 240);

      timersRef.current.push(startId, lockId);
    });

    const lastDelay = waves[waves.length - 1]?.delayMs ?? 0;
    const settleId = window.setTimeout(() => {
      setActiveTargets(new Set());
      setAssignments({});
      setIsBusy(false);
      setBuiltTargets((prev) => {
        if (prev.size >= ALL_TARGETS.length) {
          setStatusText("Canvas verified · 0% loss");
        } else {
          setStatusText("Scroll to build remaining sections");
        }
        return prev;
      });
    }, lastDelay + 560);

    timersRef.current.push(settleId);
  }, []);

  // Kick off the top-of-page build on initial mount or replay
  useEffect(() => {
    if (prefersReducedMotion && runKey === 0) return;

    triggeredSectionsRef.current = new Set();
    clearPendingTimers();
    triggerSectionBuild("top");

    return () => {
      clearPendingTimers();
    };
  }, [runKey, prefersReducedMotion, clearPendingTimers, triggerSectionBuild]);

  // Observe every lower section so tiny cursors visibly build each one as you scroll to it
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-agent-section]");
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const key = entry.target.getAttribute("data-agent-section") as SectionKey | null;
          if (key && SECTION_WAVES[key]) {
            triggerSectionBuild(key);
          }
        });
      },
      { threshold: 0.14 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [runKey, triggerSectionBuild]);

  const handleSkipAll = useCallback(() => {
    clearPendingTimers();
    (Object.keys(SECTION_WAVES) as SectionKey[]).forEach((k) =>
      triggeredSectionsRef.current.add(k)
    );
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
    setBuiltTargets(new Set());
    setActiveTargets(new Set());
    setAssignments({});
    setStatusText("Scaffolding canvas...");
    setIsBusy(true);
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
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E05A2B]/35 bg-[#140905] px-3 py-1 font-mono-tech text-[11px] text-neutral-200">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E05A2B]" />
                <span>
                  {PROFILE.role} · {PROFILE.location}
                </span>
              </div>

              <h1 className="font-display text-4xl font-semibold leading-[1.05] text-white sm:text-[54px]">
                Hardware, switching, and{" "}
                <span className="text-[#E05A2B]">resilient networks</span>
              </h1>

              <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-neutral-400 sm:text-[18px]">
                I am {PROFILE.name}. I diagnose and repair endpoints, crimp structured cabling, commission Cisco switches and wireless radios, and design fault-tolerant VLAN topologies.
              </p>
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
