"use client";

import React from "react";
import { Sparkles, ArrowRight, Shield, Zap, Heart, CheckCircle, Users } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";

export function CTASection() {
  return (
    <section className="py-20 lg:py-28 bg-background-alt border-y border-border">
      <div className="container-default">
        <Card variant="elevated" padding="xl" className="relative overflow-hidden max-w-5xl mx-auto">
          {/* Background Decoration */}
          <div className="absolute inset-0" aria-hidden="true">
            <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full bg-primary/5 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-[200px] h-[200px] rounded-full bg-accent/5 blur-3xl" />
          </div>

          <div className="relative grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Content */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <Badge variant="primary" className="mb-6 inline-flex">
                <Sparkles className="w-3 h-3 mr-1.5" />
                <span>Join 50,000+ people leveling up their dating game</span>
              </Badge>

              <h2 className="text-heading-lg lg:text-heading-xl font-extrabold text-foreground leading-tight mb-6">
                Your dating life deserves{" "}
                <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                  an upgrade
                </span>
              </h2>

              <p className="text-body-lg text-foreground-muted leading-relaxed mb-8 max-w-xl">
                Free. Private. Instant. No login required. Just open a tool and start getting better results today.
              </p>

              {/* Benefit Pills */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-8" role="list">
                {[
                  { icon: CheckCircle, text: "100% free to start" },
                  { icon: Shield, text: "Zero data collection" },
                  { icon: Zap, text: "Instant results" },
                  { icon: Heart, text: "Works on all apps" },
                ].map((benefit, index) => (
                  <span key={index} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background border border-border text-body-sm font-medium text-foreground" role="listitem">
                    <benefit.icon className="w-4 h-4 text-success" />
                    {benefit.text}
                  </span>
                ))}
              </div>

              {/* Primary CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Button
                  size="xl"
                  rightIcon={<ArrowRight className="w-5 h-5" />}
                  asChild
                >
                  <Link href="/upload-screenshot">Try AI Wingman Free</Link>
                </Button>
                <Button
                  variant="outline"
                  size="xl"
                  rightIcon={<Sparkles className="w-5 h-5" />}
                  asChild
                >
                  <Link href="/looksmaxing">Rate Your Face</Link>
                </Button>
              </div>

              <p className="text-caption text-foreground-muted mt-6 max-w-xl">
                No credit card • No account • Cancel anytime • 7-day refund on Pro
              </p>
            </div>

            {/* Right: Visual Preview */}
            <div className="lg:col-span-5 hidden lg:block">
              <div className="relative">
                {/* Floating Cards */}
                <div className="relative h-[380px]">
                  <PreviewCard
                    title="Smart Reply"
                    preview='"Main character? I thought I was the NPC..."'
                    icon={Sparkles}
                    color="primary"
                    style={{ top: "10%", left: "5%", transform: "rotate(-3deg)" }}
                  />
                  <PreviewCard
                    title="Facial Harmony"
                    preview="Symmetry: 92% • Golden Ratio: 88% • Overall: 90/100"
                    icon={Heart}
                    color="accent"
                    style={{ top: "20%", right: "5%", transform: "rotate(2deg)" }}
                  />
                  <PreviewCard
                    title="Couple Game"
                    preview="This or That: Coffee ☕ vs Tea 🍵 → You both chose Coffee!"
                    icon={Users}
                    color="secondary"
                    style={{ bottom: "25%", left: "10%", transform: "rotate(-1deg)" }}
                  />
                  <PreviewCard
                    title="Pickup Line"
                    preview='"Are you a magician? Because whenever I look at you..."'
                    icon={Zap}
                    color="success"
                    style={{ bottom: "5%", right: "10%", transform: "rotate(3deg)" }}
                  />
                </div>

                {/* Center Main Card */}
                <Card variant="elevated" padding="lg" className="relative z-10 max-w-md mx-auto shadow-2xl">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-rose-500" />
                      <div className="w-3 h-3 rounded-full bg-amber-500" />
                      <div className="w-3 h-3 rounded-full bg-emerald-500" />
                    </div>
                    <Badge variant="outline" size="sm">
                      <Sparkles className="w-3 h-3 mr-1" />
                      Live Demo
                    </Badge>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-end">
                      <div className="bg-primary text-primary-foreground rounded-2xl rounded-tr-md px-4 py-2 max-w-[80%]">
                        "They said: 'Haha that profile photo is giving main character energy'"
                      </div>
                    </div>
                    <div className="flex justify-start">
                      <div className="bg-surface border border-border rounded-2xl rounded-tl-md px-4 py-2 max-w-[80%] ml-8">
                        "Main character? I thought I was the NPC you're supposed to talk to 😎"
                      </div>
                    </div>
                  </div>
                  <Button variant="secondary" fullWidth size="sm" className="mt-4" asChild>
                    <Link href="/upload-screenshot">Try it yourself →</Link>
                  </Button>
                </Card>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}

function PreviewCard({
  title,
  preview,
  icon: Icon,
  color,
  style,
}: {
  title: string;
  preview: string;
  icon: React.ComponentType<any>;
  color: string;
  style: React.CSSProperties;
}) {
  const colors = {
    primary: "bg-primary/10 text-primary border-primary/20",
    accent: "bg-accent/10 text-accent border-accent/20",
    secondary: "bg-secondary/10 text-secondary border-secondary/20",
    success: "bg-success/10 text-success border-success/20",
  };

  return (
    <Card
      variant="default"
      padding="md"
      className="absolute w-64 shadow-xl border-border/50"
      style={style}
    >
      <div className="flex items-center gap-2 mb-2">
        <div className="w-8 h-8 rounded-xl bg-[var(--color-bg-background-alt)] flex items-center justify-center">
          <Icon className={`w-4 h-4 text-${color}`} />
        </div>
        <span className="text-label-sm font-semibold text-foreground">{title}</span>
      </div>
      <p className="text-caption text-foreground-muted">{preview}</p>
    </Card>
  );
}