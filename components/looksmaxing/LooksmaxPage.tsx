import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  Dumbbell,
  Scissors,
  ShieldCheck,
  Shirt,
  Smile,
  Sun,
  type LucideIcon,
} from "lucide-react";
import { LooksmaxFaq } from "@/components/looksmaxing/LooksmaxFaq";
import {
  IMPROVEMENT_GUIDES,
  LOOKSMAX_VIOLET_PILL_STYLE,
  RELATED_TOOLS,
} from "@/lib/looksmaxing/content";

const GUIDE_ICONS: LucideIcon[] = [Scissors, Sun, Smile, ShieldCheck, Dumbbell, Shirt, Camera];

const STEPS = [
  {
    title: "Select profile & add photo",
    detail: "Pick male or female, then upload a clear front-facing photo or capture directly with your webcam.",
  },
  {
    title: "Generate local face metrics",
    detail: "Proportions, score bands, and feature labels run directly in your browser without sending your photo.",
  },
  {
    title: "Review & save free scorecard",
    detail: "Inspect every ratio, trait note, and practical grooming priority, then save a PNG scorecard free.",
  },
];

export function LooksmaxPage() {
  return (
    <article
      className="w-full overflow-x-clip bg-[#0A0A0B] text-zinc-100"
      style={{ "--color-foreground": "#FAFAFA" } as React.CSSProperties}
    >
      {/* ─── EDITORIAL HERO (Obsidian + Geometry Telemetry Inspiration) ─── */}
      <header className="w-full border-b border-zinc-800/80 bg-[#0A0A0B]">
        <div className="mx-auto grid max-w-[1140px] items-center gap-8 px-1 pt-2 pb-10 sm:gap-10 sm:px-2 lg:grid-cols-[minmax(0,1.08fr)_minmax(300px,460px)] lg:gap-12 lg:pt-4 lg:pb-12">
          {/* Left Editorial Column */}
          <div>
            <h1
              className="max-w-[13ch] text-[2.35rem] font-medium leading-[0.98] tracking-[-0.025em] text-zinc-50 sm:text-[3.5rem] md:text-[4rem] lg:text-[4.65rem]"
              style={{ fontFamily: "var(--font-lm-serif), Georgia, serif", color: "#FAFAFA" }}
            >
              Get Glow-Up
              <br />
              Become Hot
            </h1>

            <p className="mt-4 max-w-[33rem] text-[15px] leading-7 text-zinc-300 sm:mt-5 sm:text-[17px]">
              Evaluate facial balance cues, symmetry alignment, jawline notes, and tailored grooming steps locally in your browser — completely free forever with zero paywalls.
            </p>

            {/* Twin Pill CTAs — Both 100% Free */}
            <div className="mt-7 flex flex-col items-stretch gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <Link
                href="/looksmaxing/onboarding"
                className={`inline-flex min-h-12 items-center justify-center gap-2 px-6 text-sm ${LOOKSMAX_VIOLET_PILL_STYLE}`}
              >
                <span>Analyze a photo — Free</span>
                <ArrowRight size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
              </Link>

              <Link
                href="/looksmaxing/tips"
                className={`inline-flex min-h-12 items-center justify-center gap-2 px-6 text-sm ${LOOKSMAX_VIOLET_PILL_STYLE}`}
              >
                <span>200+ Free Tips</span>
              </Link>
            </div>
          </div>

          {/* Right Hero Preview Image */}
          <figure className="relative mx-auto w-full max-w-[320px] sm:max-w-[400px] lg:max-w-[460px]">
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#0A0A0B]">
              <Image
                src="/images/rizz-looksmax-hero.png"
                alt="RizzAI Looksmaxing preview for guys and girls showing facial analysis phones"
                fill
                priority
                sizes="(min-width: 1024px) 460px, 100vw"
                className="object-contain"
                style={{
                  maskImage: "radial-gradient(88% 88% at 50% 50%, #000000 72%, transparent 100%)",
                  WebkitMaskImage: "radial-gradient(88% 88% at 50% 50%, #000000 72%, transparent 100%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, #0A0A0B 0%, transparent 10%, transparent 90%, #0A0A0B 100%), linear-gradient(180deg, #0A0A0B 0%, transparent 10%, transparent 90%, #0A0A0B 100%)",
                }}
              />
            </div>
          </figure>
        </div>
      </header>

      {/* ─── MAIN WORKSPACE & EDITORIAL GUIDES ─── */}
      <div className="mx-auto w-full max-w-[1140px] px-1 pt-8 pb-16 sm:px-2 lg:pt-12">
        {/* How It Works — 3-Column Hairline Architectural Grid */}
        <section id="how-it-works" className="scroll-mt-28" aria-labelledby="how-heading">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2
              id="how-heading"
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-50"
              style={{ fontFamily: "var(--font-lm-serif), Georgia, serif" }}
            >
              How it works
            </h2>
            <span className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-500">
              Three steps · All Free
            </span>
          </div>

          <ol className="mt-5 grid overflow-hidden rounded-2xl border border-zinc-800 bg-[#111114] md:grid-cols-3">
            {STEPS.map((step, index) => (
              <li
                key={step.title}
                className="border-b border-zinc-800 p-6 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0"
              >
                <p
                  className="text-xs font-medium tracking-[0.16em] tabular-nums text-[#D4A359]"
                  style={{ fontFamily: "var(--font-lm-mono), monospace" }}
                >
                  0{index + 1}
                </p>
                <h3 className="mt-3 text-base font-semibold tracking-tight text-zinc-100">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-400">{step.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Practical Looksmaxing Habits */}
        <section id="improve" className="mt-20 scroll-mt-28" aria-labelledby="improve-heading">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <h2
                id="improve-heading"
                className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-50"
                style={{ fontFamily: "var(--font-lm-serif), Georgia, serif" }}
              >
                Practical looksmaxing
              </h2>
              <p className="mt-2 text-sm leading-6 text-zinc-400">
                High-leverage everyday habits across hair, skincare, grooming, posture, and lighting — never medical advice.
              </p>
            </div>
            <Link
              href="/looksmaxing/tips"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-4 text-xs font-semibold text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-800"
            >
              <span>Browse 200+ free tips</span>
              <ArrowRight size={14} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {IMPROVEMENT_GUIDES.map((guide, index) => {
              const Icon = GUIDE_ICONS[index] ?? ShieldCheck;
              return (
                <article
                  key={guide.title}
                  className="rounded-2xl border border-zinc-800 bg-[#111114] p-5 transition-colors hover:border-zinc-700"
                >
                  <h3 className="inline-flex items-center gap-2.5 text-base font-semibold tracking-tight text-zinc-100">
                    <Icon size={16} strokeWidth={1.75} className="shrink-0 text-[#D4A359]" aria-hidden="true" />
                    <span>{guide.title}</span>
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">{guide.detail}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Browser-Only Privacy Commitment */}
        <section
          id="privacy"
          className="mt-20 scroll-mt-28 rounded-2xl border border-zinc-800 bg-[#111114] p-6 sm:p-8"
          aria-labelledby="privacy-heading"
        >
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#D4A359]">
            <ShieldCheck size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
            <span>Zero Server Uploads</span>
          </div>
          <h2
            id="privacy-heading"
            className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-50"
            style={{ fontFamily: "var(--font-lm-serif), Georgia, serif" }}
          >
            What happens to your photo
          </h2>
          <div className="mt-5 grid gap-5 text-sm leading-6 text-zinc-400 md:grid-cols-2">
            <p>
              The file is read with your browser&apos;s file reader so you can preview it right away. Scores, feature notes, and grooming ideas are built client-side — your photograph never touches an external scoring server.
            </p>
            <p>
              If you open your camera, the video stream remains strictly local until you capture or cancel, then stops cleanly. Saving stores only numbers and tip labels on your device, without the image file.
            </p>
          </div>
          <Link
            href="/privacy"
            className="mt-5 inline-flex text-sm font-semibold text-zinc-200 underline decoration-zinc-700 underline-offset-4 hover:text-white hover:decoration-zinc-400"
          >
            Read the full privacy policy
          </Link>
        </section>

        <LooksmaxFaq />

        {/* Cross-Navigation to Other Free RizzAI Tools */}
        <section className="mt-20" aria-labelledby="tools-heading">
          <h2
            id="tools-heading"
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-50"
            style={{ fontFamily: "var(--font-lm-serif), Georgia, serif" }}
          >
            Other free RizzAI tools
          </h2>
          <ul className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-800 sm:grid-cols-2 lg:grid-cols-3">
            {RELATED_TOOLS.map((tool) => (
              <li key={tool.href} className="bg-[#111114]">
                <Link
                  href={tool.href}
                  className="flex h-full flex-col justify-between gap-3 p-5 transition-colors hover:bg-zinc-900/70"
                >
                  <div>
                    <span className="text-sm font-semibold text-zinc-100">{tool.label}</span>
                    <p className="mt-1 text-sm leading-6 text-zinc-400">{tool.detail}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D4A359]">
                    Open free tool <ArrowRight size={13} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
