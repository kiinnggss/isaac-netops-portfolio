import { useCallback, useEffect, useState } from "react";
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
import AgenticBuildLayer from "./components/AgenticBuildLayer";
import CapabilityGrid from "./components/CapabilityGrid";
import ExperienceAndProjects from "./components/ExperienceAndProjects";
import InfrastructureLab from "./components/InfrastructureLab";
import { PROFILE } from "./data/portfolioData";

const BUILD_TIMINGS_MS = [240, 820, 1500, 2250, 3050];

export default function App() {
  const [buildStage, setBuildStage] = useState<number>(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return 5;
    }
    return 0;
  });
  const [cursorsEnabled, setCursorsEnabled] = useState(true);
  const [runKey, setRunKey] = useState(0);

  const isBuilding = buildStage < 5;

  useEffect(() => {
    if (buildStage >= 5) return;

    const timers: number[] = [];
    BUILD_TIMINGS_MS.forEach((delay, idx) => {
      const targetStage = idx + 1;
      const id = window.setTimeout(() => {
        setBuildStage((prev) => Math.max(prev, targetStage));
      }, delay);
      timers.push(id);
    });

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [runKey]);

  const handleReplay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setCursorsEnabled(true);
    setBuildStage(0);
    setRunKey((k) => k + 1);
  }, []);

  const handleSkip = useCallback(() => {
    setBuildStage(5);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Tiny Agentic Build Cursors & Telemetry Pill */}
      <AgenticBuildLayer
        buildStage={buildStage}
        isBuilding={isBuilding}
        cursorsEnabled={cursorsEnabled}
        onSkip={handleSkip}
        onReplay={handleReplay}
      />

      {/* Minimal Framer MCP-style Sticky Navbar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-black/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-8">
            <a href="#" className="inline-flex items-center gap-2.5 text-white">
              <span className="flex h-6 w-6 items-center justify-center rounded-md border border-white/20 bg-white text-black font-mono-tech text-[11px] font-bold">
                GI
              </span>
              <span className="font-display text-[15px] font-semibold tracking-tight">
                {PROFILE.shortName}
              </span>
            </a>

            <nav className="hidden items-center gap-6 text-[13.5px] text-neutral-400 md:flex">
              <a href="#capabilities" className="transition-colors hover:text-white">
                Capabilities
              </a>
              <a href="#lab" className="transition-colors hover:text-white">
                Lab
              </a>
              <a href="#experience" className="transition-colors hover:text-white">
                Experience
              </a>
              <a href="#projects" className="transition-colors hover:text-white">
                Projects
              </a>
              <a href="#faq" className="transition-colors hover:text-white">
                FAQ
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCursorsEnabled((v) => !v)}
              title="Toggle tiny agent cursors"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-white/12 px-2.5 py-1.5 font-mono-tech text-[11px] text-neutral-400 transition-colors hover:border-white/25 hover:text-white cursor-pointer"
            >
              <MousePointer2 className="h-3 w-3" />
              <span>Cursors: {cursorsEnabled ? "On" : "Off"}</span>
            </button>

            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[13px] text-neutral-300 transition-colors hover:text-white"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center rounded-lg bg-white px-3.5 py-1.5 text-[13px] font-medium text-black transition-opacity hover:opacity-90"
            >
              Contact
            </a>
          </div>
        </div>
      </header>

      <main className="pb-28">
        {/* Hero Section — Framer MCP Typography & Spacing */}
        <section className="mx-auto max-w-[1200px] px-5 pt-16 pb-12 sm:px-8 sm:pt-24 sm:pb-16">
          <AgentBlock
            built={buildStage >= 1}
            active={buildStage === 0}
            frameLabel="hero · 1200×240"
            className="max-w-3xl rounded-2xl p-1"
          >
            <div data-agent-target="hero">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#0a0a0a] px-3 py-1 font-mono-tech text-[11px] text-neutral-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>{PROFILE.role} · {PROFILE.location}</span>
              </div>

              <h1 className="font-display text-4xl font-semibold leading-[1.05] text-white sm:text-[54px]">
                Hardware, switching, and resilient networks
              </h1>

              <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-neutral-400 sm:text-[18px]">
                I am {PROFILE.name}. I diagnose and repair endpoints, crimp structured cabling, commission Cisco switches and wireless radios, and design fault-tolerant VLAN topologies.
              </p>
            </div>
          </AgentBlock>
        </section>

        {/* 4-Column Capabilities Grid */}
        <CapabilityGrid buildStage={buildStage} />

        {/* 2-Column Interactive Cisco Failover Topology & Node Inspector */}
        <InfrastructureLab buildStage={buildStage} />

        {/* Field Experience, Certifications, Networking Projects & FAQ */}
        <ExperienceAndProjects buildStage={buildStage} />

        {/* Direct Contact Panel */}
        <section
          id="contact"
          className="mx-auto max-w-[1200px] px-5 pt-24 sm:px-8 sm:pt-32"
        >
          <div className="framer-frame p-8 sm:p-12">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div className="max-w-xl">
                <div className="font-mono-tech text-[11px] uppercase tracking-wider text-neutral-500">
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
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-[13.5px] font-medium text-black transition-opacity hover:opacity-90"
                >
                  <Mail className="h-4 w-4" />
                  <span>{PROFILE.email}</span>
                </a>

                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0b0b0b] px-4 py-2.5 font-mono-tech text-[12.5px] text-neutral-200 transition-colors hover:border-white/30 hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5 text-neutral-400" />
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
                  className="inline-flex items-center gap-1.5 text-neutral-400 transition-colors hover:text-white"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>github.com/kiinnggss</span>
                </a>
                <a
                  href={PROFILE.softwarePortfolio}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-neutral-400 transition-colors hover:text-white"
                >
                  <span>Software Portfolio</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-neutral-400 transition-colors hover:text-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download CV (PDF)</span>
                </a>
              </div>

              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex items-center gap-1.5 font-mono-tech text-[11.5px] text-neutral-400 transition-colors hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Replay agentic build</span>
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
