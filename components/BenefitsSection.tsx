import React from "react";
import {
  Zap,
  ShieldCheck,
  Smartphone,
  Layers,
  HeartHandshake,
  Globe,
} from "lucide-react";

interface BenefitItem {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const benefits: BenefitItem[] = [
  {
    icon: <Zap size={18} strokeWidth={1.75} className="shrink-0 text-primary" aria-hidden="true" />,
    title: "Instant Fast Interactions",
    description:
      "Generate smooth conversation openers and replies in under a second without lag or waiting.",
  },
  {
    icon: <ShieldCheck size={18} strokeWidth={1.75} className="shrink-0 text-success" aria-hidden="true" />,
    title: "Privacy-Conscious Architecture",
    description:
      "Your chat screenshots, selfies, and responses process locally in your browser. We never store personal conversations.",
  },
  {
    icon: <Layers size={18} strokeWidth={1.75} className="shrink-0 text-secondary" aria-hidden="true" />,
    title: "10+ Creative Experiences",
    description:
      "From AI wingman advice and pickup lines to PSL face ratings, roast generators, and couple games.",
  },
  {
    icon: <Smartphone size={18} strokeWidth={1.75} className="shrink-0 text-warning" aria-hidden="true" />,
    title: "100% Mobile-Friendly",
    description:
      "Built responsive for iPhone, Android, and desktop browsers. Perfect for copy-pasting directly into Tinder or Hinge.",
  },
  {
    icon: <HeartHandshake size={18} strokeWidth={1.75} className="shrink-0 text-accent" aria-hidden="true" />,
    title: "Convenient & 100% Free",
    description:
      "No download required, no sign-up wall, and no subscriptions. Start using every feature instantly.",
  },
  {
    icon: <Globe size={18} strokeWidth={1.75} className="shrink-0 text-destructive" aria-hidden="true" />,
    title: "Multilingual Support",
    description:
      "Available in 10 languages including English, German, French, Spanish, Japanese, and Hinglish.",
  },
];

export function BenefitsSection() {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container-default">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-4 text-primary">
            <ShieldCheck size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
            <span className="text-xs font-extrabold uppercase tracking-widest">WHY CHOOSE RIZZAI</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-5 leading-tight tracking-tight">
            Built for confidence, privacy &amp; ease.
          </h2>
          <p className="text-[17px] text-foreground-muted leading-relaxed">
            Everything you need from a modern AI companion, without intrusive tracking,
            mandatory paywalls, or generic template outputs.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="bg-surface border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 flex flex-col justify-start"
            >
              <h3 className="inline-flex items-center gap-2 text-[17px] font-extrabold text-foreground mb-2 leading-snug tracking-tight">
                {b.icon}
                <span>{b.title}</span>
              </h3>
              <p className="text-[14px] text-foreground-muted leading-relaxed m-0">
                {b.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
