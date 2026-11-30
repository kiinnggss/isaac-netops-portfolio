import { useState } from "react";
import { ArrowUpRight, ChevronDown, ShieldCheck } from "lucide-react";
import {
  CERTIFICATIONS,
  EXPERIENCES,
  FAQS,
  NETWORK_PROJECTS,
} from "../data/portfolioData";
import AgentBlock from "./AgentBlock";

interface ExperienceAndProjectsProps {
  buildStage: number;
}

export default function ExperienceAndProjects({
  buildStage,
}: ExperienceAndProjectsProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* Field Experience & Certifications */}
      <section
        id="experience"
        className="mx-auto max-w-[1200px] px-5 pt-24 sm:px-8 sm:pt-32"
      >
        <div className="mb-10 max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Field experience &amp; credentials
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-neutral-400">
            Hands-on hardware repair, Cisco switching, structured cabling, and computer science training across industrial and academic environments.
          </p>
        </div>

        <AgentBlock
          built={buildStage >= 4}
          active={buildStage === 4}
          frameLabel="timeline · 4-entries"
          className="framer-frame"
        >
          <div
            data-agent-target="experience"
            className="divide-y divide-white/10"
          >
            {EXPERIENCES.map((exp) => (
              <div
                key={exp.id}
                className="grid grid-cols-1 gap-5 bg-black p-6 transition-colors hover:bg-[#080808] sm:p-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-wider text-neutral-500">
                    <span>{exp.period}</span>
                    <span>·</span>
                    <span className="text-neutral-300">{exp.dates}</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-medium text-white">
                    {exp.role}
                  </h3>
                  <div className="mt-1 text-[13.5px] text-neutral-300">
                    {exp.organization}
                  </div>
                  <div className="mt-0.5 font-mono-tech text-[11.5px] text-neutral-500">
                    {exp.location}
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <ul className="space-y-2.5 text-[14px] leading-relaxed text-neutral-300">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-neutral-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-[#0a0a0a] px-2.5 py-1 font-mono-tech text-[11px] text-neutral-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Certifications Bar */}
          <div
            data-agent-target="certifications"
            className="border-t border-white/10 bg-[#050505]"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 framer-hairline-grid">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.name} className="bg-[#050505] p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 text-[13px] font-medium text-white">
                      <ShieldCheck className="h-4 w-4 text-emerald-400" />
                      <span>{cert.name}</span>
                    </div>
                    <span className="rounded border border-white/12 bg-black px-1.5 py-0.5 font-mono-tech text-[9.5px] text-neutral-400">
                      {cert.badge}
                    </span>
                  </div>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-neutral-400">
                    {cert.scope}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </AgentBlock>
      </section>

      {/* Networking & CCNA Projects */}
      <section
        id="projects"
        className="mx-auto max-w-[1200px] px-5 pt-24 sm:px-8 sm:pt-32"
      >
        <div className="mb-10 max-w-2xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Networking labs &amp; tooling
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-neutral-400">
            Simulated Cisco enterprise topologies, CCNA 200-301 study engines, and lab automation tools built and maintained on GitHub.
          </p>
        </div>

        <AgentBlock
          built={buildStage >= 4}
          frameLabel="grid-2x2 · projects"
          className="framer-frame"
        >
          <div
            data-agent-target="projects"
            className="grid grid-cols-1 md:grid-cols-2 framer-hairline-grid"
          >
            {NETWORK_PROJECTS.map((project) => (
              <a
                key={project.id}
                href={project.codeUrl}
                target="_blank"
                rel="noreferrer"
                className="framer-cell group flex flex-col justify-between p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono-tech text-[11px] text-neutral-500">
                      {project.category}
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                  </div>

                  <h3 className="mt-3 font-display text-xl font-medium text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-neutral-400">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-4 border-t border-white/10 pt-4">
                    {project.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="font-mono-tech text-[12px] font-medium text-white">
                          {m.value}
                        </div>
                        <div className="text-[11px] text-neutral-500">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-white/10 bg-[#0a0a0a] px-2 py-0.5 font-mono-tech text-[10.5px] text-neutral-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </AgentBlock>
      </section>

      {/* FAQ Section (Framer MCP minimalist accordion) */}
      <section
        id="faq"
        className="mx-auto max-w-[1200px] px-5 pt-24 sm:px-8 sm:pt-32"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Frequently asked questions
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-white/10 border-y border-white/10">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-[15px] font-medium text-white">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-white" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 pr-8 text-[14px] leading-relaxed text-neutral-400">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
