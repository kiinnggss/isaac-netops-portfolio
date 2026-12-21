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
  builtTargets: Set<string>;
  activeTargets: Set<string>;
}

export default function ExperienceAndProjects({
  builtTargets,
  activeTargets,
}: ExperienceAndProjectsProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* Field Experience & Certifications */}
      <section
        id="experience"
        data-agent-section="experience"
        className="mx-auto max-w-[1200px] px-5 pt-24 sm:px-8 sm:pt-32"
      >
        <AgentBlock
          targetId="exp-header"
          built={builtTargets.has("exp-header")}
          active={activeTargets.has("exp-header")}
          frameLabel="heading · experience"
          className="mb-10 max-w-2xl rounded-xl p-1"
        >
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Field experience &amp; credentials
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-neutral-400">
            Hands-on hardware repair, Cisco switching, structured cabling, and computer science training across industrial and academic environments.
          </p>
        </AgentBlock>

        <div className="framer-frame">
          <div className="divide-y divide-white/10">
            {EXPERIENCES.map((exp, idx) => (
              <AgentBlock
                key={exp.id}
                targetId={`exp-${idx}`}
                built={builtTargets.has(`exp-${idx}`)}
                active={activeTargets.has(`exp-${idx}`)}
                frameLabel={`role-0${idx + 1} · ${exp.focus.toLowerCase()}`}
              >
                <div className="grid grid-cols-1 gap-5 bg-black p-6 transition-colors hover:bg-[#0b0604] sm:p-8 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-wider text-neutral-500">
                      <span className="text-[#E05A2B]">{exp.period}</span>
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
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E05A2B]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/10 bg-[#0c0705] px-2.5 py-1 font-mono-tech text-[11px] text-neutral-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </AgentBlock>
            ))}
          </div>

          {/* Certifications Bar */}
          <AgentBlock
            targetId="certifications"
            built={builtTargets.has("certifications")}
            active={activeTargets.has("certifications")}
            frameLabel="certs · 3-verified"
            className="border-t border-white/10 bg-[#050505]"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 framer-hairline-grid">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.name} className="bg-[#050505] p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 text-[13px] font-medium text-white">
                      <ShieldCheck className="h-4 w-4 text-[#E05A2B]" />
                      <span>{cert.name}</span>
                    </div>
                    <span className="rounded border border-[#E05A2B]/35 bg-[#120805] px-1.5 py-0.5 font-mono-tech text-[9.5px] text-[#F26B3A]">
                      {cert.badge}
                    </span>
                  </div>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-neutral-400">
                    {cert.scope}
                  </p>
                </div>
              ))}
            </div>
          </AgentBlock>
        </div>
      </section>

      {/* Networking & CCNA Projects */}
      <section
        id="projects"
        data-agent-section="projects"
        className="mx-auto max-w-[1200px] px-5 pt-24 sm:px-8 sm:pt-32"
      >
        <AgentBlock
          targetId="proj-header"
          built={builtTargets.has("proj-header")}
          active={activeTargets.has("proj-header")}
          frameLabel="heading · projects"
          className="mb-10 max-w-2xl rounded-xl p-1"
        >
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Networking labs &amp; tooling
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-neutral-400">
            Simulated Cisco enterprise topologies, CCNA 200-301 study engines, and lab automation tools built and maintained on GitHub.
          </p>
        </AgentBlock>

        <div className="framer-frame">
          <div className="grid grid-cols-1 md:grid-cols-2 framer-hairline-grid">
            {NETWORK_PROJECTS.map((project, idx) => (
              <AgentBlock
                key={project.id}
                targetId={`proj-${idx}`}
                built={builtTargets.has(`proj-${idx}`)}
                active={activeTargets.has(`proj-${idx}`)}
                frameLabel={`lab-0${idx + 1}`}
                className="bg-black"
              >
                <a
                  href={project.demoUrl ?? project.codeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="framer-cell group flex h-full flex-col justify-between p-6 sm:p-8"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <span className="font-mono-tech text-[11px] text-[#E05A2B]">
                        {project.category}
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F26B3A]" />
                    </div>

                    <h3 className="mt-3 font-display text-xl font-medium text-white group-hover:text-[#F26B3A] transition-colors">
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
                          className="rounded border border-white/10 bg-[#0c0705] px-2 py-0.5 font-mono-tech text-[10.5px] text-neutral-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </a>
              </AgentBlock>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        data-agent-section="faq"
        className="mx-auto max-w-[1200px] px-5 pt-24 sm:px-8 sm:pt-32"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <AgentBlock
            targetId="faq-header"
            built={builtTargets.has("faq-header")}
            active={activeTargets.has("faq-header")}
            frameLabel="heading · faq"
            className="lg:col-span-4 rounded-xl p-1"
          >
            <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Frequently asked questions
            </h2>
          </AgentBlock>

          <AgentBlock
            targetId="faq-list"
            built={builtTargets.has("faq-list")}
            active={activeTargets.has("faq-list")}
            frameLabel="accordion · 4-items"
            className="lg:col-span-8 rounded-xl"
          >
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
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#E05A2B]" : "text-neutral-500"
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
          </AgentBlock>
        </div>
      </section>
    </>
  );
}
