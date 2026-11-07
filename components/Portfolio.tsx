"use client";

import { useState } from "react";
import Diagram from "./Diagrams";
import {
  CASE_STUDIES,
  EXPERIENCE,
  LENSES,
  PROCESS,
  PROFILE,
  RECOGNITION,
  SIDE_PROJECT,
  SKILLS,
  STATS,
  type CaseStudy,
  type Lens,
} from "@/lib/content";

const SECTION_LENSES: Record<string, Lens[]> = {
  problem: ["pm", "ba"],
  users: ["pm", "po", "ba"],
  constraints: ["ba", "eng"],
  approach: ["eng"],
  diagram: ["eng", "ba"],
  decisions: ["pm", "po", "eng"],
  testing: ["eng", "ba"],
  next: ["pm", "po"],
};

const lensShort = (l: Lens) => LENSES.find((x) => x.id === l)!.short;

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{children}</p>
  );
}

function LensSwitch({ lens, setLens, compact = false }: { lens: Lens; setLens: (l: Lens) => void; compact?: boolean }) {
  return (
    <div
      role="radiogroup"
      aria-label="Read this portfolio as"
      className={`grid grid-cols-2 gap-1 rounded-xl border border-line bg-card p-1 sm:inline-grid sm:grid-cols-4 ${compact ? "text-xs" : "text-sm"}`}
    >
      {LENSES.map((l) => {
        const on = l.id === lens;
        return (
          <button
            key={l.id}
            role="radio"
            aria-checked={on}
            onClick={() => setLens(l.id)}
            className={`cursor-pointer whitespace-nowrap rounded-lg font-medium ${compact ? "px-2.5 py-1.5" : "px-3.5 py-2"} ${
              on ? "bg-accent text-paper shadow-sm" : "text-muted hover:bg-paper-2 hover:text-ink"
            }`}
          >
            {compact ? l.short : l.label}
          </button>
        );
      })}
    </div>
  );
}

function Block({
  id,
  title,
  lens,
  children,
}: {
  id: string;
  title: string;
  lens: Lens;
  children: React.ReactNode;
}) {
  const relevant = SECTION_LENSES[id]?.includes(lens);
  return (
    <section className="relative border-t border-line pt-5 pl-4">
      <span
        aria-hidden
        className={`absolute left-0 top-5 bottom-0 w-[3px] rounded-full ${relevant ? "bg-accent" : "bg-transparent"}`}
      />
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink">{title}</h4>
        {relevant && (
          <span className="rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
            Key for {lensShort(lens)}s
          </span>
        )}
      </div>
      {children}
    </section>
  );
}

function Case({ cs, lens }: { cs: CaseStudy; lens: Lens }) {
  const [open, setOpen] = useState(false);
  return (
    <article id={cs.id} className="scroll-mt-24 rounded-2xl border border-line bg-card p-5 sm:p-8 md:p-10">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        {/* Left: summary */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="flex items-baseline gap-3">
            <span className="font-serif text-5xl leading-none text-accent">{cs.index}</span>
            <Eyebrow>{cs.kicker}</Eyebrow>
          </div>
          <h3 className="mt-4 font-serif text-3xl leading-[1.05] sm:text-4xl">{cs.title}</h3>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">{cs.oneLiner}</p>

          <dl className="mt-6 grid grid-cols-3 gap-2">
            {cs.results.map((r) => (
              <div key={r.label} className="rounded-xl border border-line bg-paper p-3">
                <dt className="font-serif text-2xl leading-none sm:text-[28px]">{r.value}</dt>
                <dd className="mt-1.5 text-[11px] leading-snug text-muted">{r.label}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {cs.stack.map((s) => (
              <span key={s} className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-muted">
                {s}
              </span>
            ))}
          </div>

          {cs.repo && (
            <a
              href={cs.repo}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium underline decoration-line underline-offset-4 hover:decoration-accent"
            >
              View code on GitHub ↗
            </a>
          )}
        </div>

        {/* Right: the case study */}
        <div className="space-y-7">
          <div className="rounded-xl bg-accent-soft p-4 sm:p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
              Through a {LENSES.find((l) => l.id === lens)!.label} lens
            </p>
            <p className="mt-1.5 text-[15px] leading-relaxed">{cs.lensNotes[lens]}</p>
          </div>

          <Block id="problem" title="The problem" lens={lens}>
            <p className="text-[15px] leading-relaxed">{cs.problem}</p>
          </Block>

          <Block id="users" title="Who it's for" lens={lens}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {cs.users.map((u) => (
                <li key={u.who} className="rounded-lg border border-line p-3.5">
                  <p className="text-sm font-medium">{u.who}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{u.need}</p>
                </li>
              ))}
            </ul>
          </Block>

          {open && (
            <div className="reveal space-y-7">
              <Block id="constraints" title="Constraints" lens={lens}>
                <ul className="space-y-1.5">
                  {cs.constraints.map((c) => (
                    <li key={c} className="flex gap-2.5 text-[15px] leading-relaxed">
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-muted" />
                      {c}
                    </li>
                  ))}
                </ul>
              </Block>

              <Block id="diagram" title="How it flows" lens={lens}>
                <Diagram kind={cs.diagram} />
              </Block>

              <Block id="approach" title="What I did" lens={lens}>
                <ol className="space-y-4">
                  {cs.approach.map((a, i) => (
                    <li key={a.title} className="grid grid-cols-[28px_1fr] gap-2">
                      <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                      <div>
                        <p className="font-medium">{a.title}</p>
                        <p className="mt-0.5 text-[15px] leading-relaxed text-muted">{a.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Block>

              <Block id="decisions" title="Decisions & trade-offs" lens={lens}>
                <div className="overflow-hidden rounded-lg border border-line">
                  {cs.decisions.map((d, i) => (
                    <div
                      key={d.decision}
                      className={`grid gap-1 p-3.5 text-sm sm:grid-cols-[1.1fr_1.3fr_1.1fr] sm:gap-4 ${i ? "border-t border-line" : ""}`}
                    >
                      <p className="font-medium">{d.decision}</p>
                      <p className="text-muted">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-ink sm:hidden">Why · </span>
                        {d.why}
                      </p>
                      <p className="text-muted">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-ink">Cost · </span>
                        {d.tradeoff}
                      </p>
                    </div>
                  ))}
                </div>
              </Block>

              <Block id="testing" title="How I tested it" lens={lens}>
                <ul className="space-y-1.5">
                  {cs.testing.map((t) => (
                    <li key={t} className="flex gap-2.5 text-[15px] leading-relaxed">
                      <span className="mt-0.5 text-accent">✓</span>
                      {t}
                    </li>
                  ))}
                </ul>
              </Block>

              <Block id="next" title="What I'd ship next" lens={lens}>
                <ul className="space-y-1.5">
                  {cs.next.map((t) => (
                    <li key={t} className="flex gap-2.5 text-[15px] leading-relaxed">
                      <span className="mt-0.5 text-muted">→</span>
                      {t}
                    </li>
                  ))}
                </ul>
              </Block>
            </div>
          )}

          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="w-full cursor-pointer rounded-xl border border-line py-3 text-sm font-medium hover:border-accent hover:text-accent"
          >
            {open ? "Collapse case study ↑" : "Read the full case study: constraints, decisions, testing ↓"}
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Portfolio() {
  const [lens, choose] = useState<Lens>("pm");

  const current = LENSES.find((l) => l.id === lens)!;

  return (
    <div data-lens={lens} className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink font-serif text-lg text-paper">N</span>
            <span className="hidden font-medium sm:inline">{PROFILE.displayName}</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm text-muted md:flex">
            <a href="#work" className="hover:text-ink">Case studies</a>
            <a href="#approach" className="hover:text-ink">Approach</a>
            <a href="#experience" className="hover:text-ink">Experience</a>
            <a href="#skills" className="hover:text-ink">Skills</a>
            <a href="#contact" className="hover:text-ink">Contact</a>
          </nav>
          <a
            href={PROFILE.resume}
            target="_blank"
            className="rounded-lg bg-ink px-3.5 py-2 text-sm font-medium text-paper hover:bg-accent"
          >
            Résumé ↓
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="grain border-b border-line">
          <div className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pt-24">
            <div className="reveal">
              <Eyebrow>
                CSE (AI & Robotics) · VIT Chennai · Class of 2027 · Open to roles
              </Eyebrow>
              <h1 className="mt-6 max-w-5xl font-serif text-[44px] leading-[0.98] tracking-[-0.01em] sm:text-7xl md:text-[88px]">
                I build things, then I <em className="text-accent">break them down</em> so anyone can follow.
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted">
                I&apos;m {PROFILE.displayName}. I&apos;ve built React interfaces, trained vision models,
                automated workflows and programmed a robotic arm. I write each project up as a case
                study: what was broken, who it affected, what I tried, what I traded away, and how I
                proved it worked.
              </p>
            </div>

            <div className="reveal mt-12 rounded-2xl border border-line bg-paper/70 p-4 sm:p-6" style={{ animationDelay: "120ms" }}>
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-sm font-medium">Read this portfolio as a…</p>
                  <p className="mt-0.5 text-xs text-muted">Each case study highlights what matters for the role you pick.</p>
                </div>
                <LensSwitch lens={lens} setLens={choose} />
              </div>
              <p key={lens} className="reveal mt-5 border-t border-line pt-5 font-serif text-2xl leading-snug sm:text-[28px]">
                <span className="text-accent">{current.label}:</span> {current.pitch}
              </p>
            </div>

            <dl className="reveal mt-12 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4" style={{ animationDelay: "220ms" }}>
              {STATS.map((s) => (
                <div key={s.label} className="border-l border-line pl-4">
                  <dt className="font-serif text-5xl leading-none">{s.value}</dt>
                  <dd className="mt-2 text-sm leading-snug text-muted">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Approach */}
        <section id="approach" className="scroll-mt-16 border-b border-line">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <div className="grid gap-6 md:grid-cols-[1fr_2fr] md:gap-12">
              <div>
                <Eyebrow>How I work</Eyebrow>
                <h2 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">The same five steps, whatever the problem.</h2>
              </div>
              <p className="self-end text-lg leading-relaxed text-muted">
                Whether it&apos;s a vision model, an RPA workflow or a servo arm, I follow the same
                loop. That&apos;s why I fit engineering, product and analyst roles: the job
                title changes which step I spend the most time on, but I still run all five.
              </p>
            </div>
            <ol className="mt-12 grid gap-3 md:grid-cols-5">
              {PROCESS.map((p) => {
                const on = p.lens.includes(lens);
                return (
                  <li
                    key={p.step}
                    className={`flex flex-col rounded-xl border p-5 ${on ? "border-accent bg-accent-soft" : "border-line bg-card"}`}
                  >
                    <span className={`font-mono text-xs ${on ? "text-accent" : "text-muted"}`}>{p.step}</span>
                    <h3 className="mt-3 font-serif text-3xl">{p.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.body}</p>
                    <p className="mt-4 border-t border-line pt-3 font-mono text-[10px] uppercase leading-relaxed tracking-wider text-muted">
                      {p.artifacts}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="scroll-mt-16 border-b border-line bg-paper-2">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <Eyebrow>Case studies</Eyebrow>
                <h2 className="mt-3 max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">
                  Three problems, three domains, one way of working.
                </h2>
              </div>
              <div className="md:pb-1">
                <LensSwitch lens={lens} setLens={choose} compact />
              </div>
            </div>

            <nav className="mt-8 flex flex-wrap gap-2">
              {CASE_STUDIES.map((c) => (
                <a
                  key={c.id}
                  href={`#${c.id}`}
                  className="rounded-full border border-line bg-card px-3.5 py-1.5 text-sm hover:border-accent"
                >
                  <span className="font-mono text-xs text-muted">{c.index}</span> {c.domain}
                </a>
              ))}
            </nav>

            <div className="mt-10 space-y-6">
              {CASE_STUDIES.map((c) => (
                <Case key={c.id} cs={c} lens={lens} />
              ))}
            </div>

            <a
              href={SIDE_PROJECT.repo}
              target="_blank"
              rel="noreferrer"
              className="group mt-6 flex flex-col gap-3 rounded-2xl border border-dashed border-line p-6 hover:border-accent sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <Eyebrow>Also built</Eyebrow>
                <p className="mt-2 font-serif text-2xl">{SIDE_PROJECT.title}</p>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">{SIDE_PROJECT.body}</p>
              </div>
              <span className="text-sm font-medium group-hover:text-accent">GitHub ↗</span>
            </a>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="scroll-mt-16 border-b border-line">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 md:grid-cols-[1fr_2fr] md:gap-12">
            <div>
              <Eyebrow>Experience</Eyebrow>
              <h2 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">Shipping in a real codebase.</h2>
            </div>
            <div className="rounded-2xl border border-line bg-card p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <h3 className="font-serif text-3xl">{EXPERIENCE.company}</h3>
                <p className="font-mono text-xs text-muted">{EXPERIENCE.dates}</p>
              </div>
              <p className="mt-1 text-muted">
                {EXPERIENCE.role} · {EXPERIENCE.place}
              </p>
              <ul className="mt-6 space-y-4">
                {EXPERIENCE.points.map((p) => (
                  <li key={p.tag} className="grid gap-1 sm:grid-cols-[96px_1fr] sm:gap-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent sm:pt-1">{p.tag}</span>
                    <p className="text-[15px] leading-relaxed">{p.body}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-xl bg-accent-soft p-4 text-sm leading-relaxed">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">{current.short} takeaway · </span>
                {EXPERIENCE.lensNotes[lens]}
              </p>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="scroll-mt-16 border-b border-line">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <Eyebrow>Toolbox</Eyebrow>
            <h2 className="mt-3 max-w-3xl font-serif text-4xl leading-tight sm:text-5xl">
              Grouped by the hat I&apos;m wearing.
            </h2>
            <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {SKILLS.map((g) => {
                const on = g.lens === lens;
                return (
                  <div
                    key={g.title}
                    className={`rounded-xl border p-5 ${on ? "border-accent bg-accent-soft" : "border-line bg-card"}`}
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif text-2xl">{g.title}</h3>
                      {on && <span className="h-2 w-2 rounded-full bg-accent" />}
                    </div>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {g.items.map((i) => (
                        <li key={i} className="rounded-md border border-line bg-paper px-2 py-1 text-xs">
                          {i}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-line p-6">
                <Eyebrow>Education</Eyebrow>
                <p className="mt-3 font-serif text-2xl">{PROFILE.school}</p>
                <p className="mt-1 text-sm text-muted">{PROFILE.degree}</p>
                <p className="mt-4 flex gap-6 font-mono text-xs text-muted">
                  <span>{PROFILE.years}</span>
                  <span>CGPA {PROFILE.cgpa}</span>
                </p>
              </div>
              <div className="rounded-xl border border-line p-6">
                <Eyebrow>Recognition</Eyebrow>
                <ul className="mt-3 space-y-3">
                  {RECOGNITION.map((r) => (
                    <li key={r.title}>
                      <p className="font-medium">{r.title}</p>
                      <p className="text-sm text-muted">{r.meta}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-16 bg-ink text-paper">
          <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] opacity-60">Contact</p>
            <h2 className="mt-4 max-w-4xl font-serif text-5xl leading-[1.02] sm:text-7xl">
              Need someone who can build it <em className="text-accent">and</em> explain it?
            </h2>
            <p className="mt-6 max-w-xl text-lg opacity-70">
              I&apos;m looking for engineering, product, business analyst and product owner roles.
              The fastest way to reach me is email.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={`mailto:${PROFILE.email}`} className="rounded-xl bg-accent px-5 py-3 font-medium text-paper hover:opacity-90">
                {PROFILE.email}
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="rounded-xl border border-paper/25 px-5 py-3 font-medium hover:border-paper">
                LinkedIn ↗
              </a>
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="rounded-xl border border-paper/25 px-5 py-3 font-medium hover:border-paper">
                GitHub ↗
              </a>
              <a href={PROFILE.resume} target="_blank" className="rounded-xl border border-paper/25 px-5 py-3 font-medium hover:border-paper">
                Résumé (PDF) ↓
              </a>
            </div>
          </div>
          <div className="border-t border-paper/10">
            <p className="mx-auto max-w-6xl px-4 py-6 font-mono text-[11px] opacity-50 sm:px-6">
              © 2026 {PROFILE.displayName} · Built with Next.js, deployed on Vercel
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
