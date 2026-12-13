"use client";

import React from "react";
import { Star, Users, MessageSquare, Globe, TrendingUp, Award } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { useLanguage } from "@/context/LanguageContext";

const STAT_META = [
  { icon: MessageSquare, color: "primary" },
  { icon: Users, color: "accent" },
  { icon: TrendingUp, color: "success" },
  { icon: Globe, color: "secondary" },
] as const;

export function SocialProofSection() {
  const { messages } = useLanguage();
  const h = messages.home;
  const stats = h.stats;
  const testimonials = h.testimonials;
  return (
    <section className="py-20 lg:py-28 bg-background-alt border-y border-border">
      <div className="container-default">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="secondary" className="mb-4">
            <Award className="w-3 h-3 mr-1.5" />
            {h.socialBadge}
          </Badge>
          <h2 className="text-heading-lg lg:text-heading-xl font-extrabold text-foreground mb-4">
            {h.socialHeading}
          </h2>
          <p className="text-body-lg text-foreground-muted leading-relaxed">
            {h.socialSubheading}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16" role="list">
          {stats.map((stat, index) => {
            const meta = STAT_META[index % STAT_META.length];
            const StatIcon = meta.icon;
            return (
              <Card
                key={stat.label}
                variant="outline"
                padding="lg"
                className="text-center border-zinc-200 dark:border-zinc-800"
                role="listitem"
              >
                <div className="inline-flex items-center justify-center gap-2 mb-1">
                  <StatIcon size={20} strokeWidth={1.75} className={`shrink-0 text-${meta.color}`} aria-hidden="true" />
                  <span className="text-display-md font-extrabold text-foreground tabular-nums">{stat.value}</span>
                </div>
                <div className="text-body-sm text-foreground-muted font-medium">{stat.label}</div>
              </Card>
            );
          })}
        </div>

        {/* Testimonials Carousel */}
        <div>
          <div className="grid md:grid-cols-3 gap-6" role="list">
            {testimonials.map((testimonial) => (
              <Card
                key={testimonial.author}
                variant="default"
                padding="lg"
                className="flex flex-col h-full group"
                role="listitem"
              >
                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-amber-400 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="flex-1 mb-6">
                  <p className="text-body-md text-foreground leading-relaxed">"{testimonial.quote}"</p>
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm flex-shrink-0">
                    {testimonial.avatar}
                  </div>
                  <div className="min-w-0">
                    <div className="text-label-md font-semibold text-foreground truncate">{testimonial.author}</div>
                    <div className="text-caption text-foreground-muted">{testimonial.role}</div>
                  </div>
                </div>

                {/* Result Badge */}
                <Badge variant="outline" size="sm" className="mt-4 self-start">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  {testimonial.result}
                </Badge>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}