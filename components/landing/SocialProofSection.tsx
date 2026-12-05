"use client";

import React from "react";
import { Star, Users, MessageSquare, Heart, Shield, Zap, Award, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const stats = [
  { value: "500K+", label: "Replies Generated", icon: MessageSquare, color: "primary" },
  { value: "50K+", label: "Active Users Monthly", icon: Users, color: "accent" },
  { value: "98%", label: "Response Rate Boost", icon: TrendingUp, color: "success" },
  { value: "50+", label: "Languages Supported", icon: Heart, color: "secondary" },
];

const testimonials = [
  {
    quote: "RizzAI completely changed my dating game. I went from getting ghosted to having actual conversations that lead to dates. The 'Smooth' style is my go-to.",
    author: "Marcus Chen",
    role: "Software Engineer, 28",
    avatar: "MC",
    result: "3 dates in 2 weeks",
    rating: 5,
  },
  {
    quote: "The Looksmaxing feature is insane — it gave me specific, actionable advice on my photos. Updated my profile and matches doubled overnight.",
    author: "Sarah Mitchell",
    role: "Marketing Manager, 25",
    avatar: "SM",
    result: "2x more matches",
    rating: 5,
  },
  {
    quote: "My girlfriend and I use the Couple Games every Friday night. It's brought us closer and sparked conversations we never would've had otherwise.",
    author: "David & Lisa",
    role: "Together 2 years",
    avatar: "D&L",
    result: "Weekly date night ritual",
    rating: 5,
  },
  {
    quote: "As someone with social anxiety, having AI help me start conversations removed so much pressure. I'm actually talking to people now.",
    author: "Alex Rivera",
    role: "Grad Student, 24",
    avatar: "AR",
    result: "First relationship in 3 years",
    rating: 5,
  },
];

export function SocialProofSection() {
  return (
    <section className="py-20 lg:py-28 bg-background-alt border-y border-border">
      <div className="container-default">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="secondary" className="mb-4">
            <Award className="w-3 h-3 mr-1.5" />
            Trusted by 50,000+ singles & couples worldwide
          </Badge>
          <h2 className="text-heading-lg lg:text-heading-xl font-extrabold text-foreground mb-4">
            Real people. Real results.
          </h2>
          <p className="text-body-lg text-foreground-muted leading-relaxed">
            Join thousands who've transformed their dating life with AI that actually understands connection.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16" role="list" aria-label="Platform statistics">
          {stats.map((stat, index) => (
            <Card
              key={stat.label}
              variant="interactive"
              padding="lg"
              className="text-center group"
              role="listitem"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[var(--color-bg-background-alt)] mb-4 group-hover:scale-105 transition-transform duration-normal">
                <stat.icon className={`w-7 h-7 text-${stat.color}`} aria-hidden="true" />
              </div>
              <div className="text-display-md font-extrabold text-foreground mb-1">{stat.value}</div>
              <div className="text-body-sm text-foreground-muted font-medium">{stat.label}</div>
            </Card>
          ))}
        </div>

        {/* Testimonials Carousel */}
        <div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6" role="list" aria-label="User testimonials">
            {testimonials.map((testimonial) => (
              <Card
                key={testimonial.author}
                variant="default"
                padding="lg"
                className="flex flex-col h-full group"
                role="listitem"
              >
                {/* Rating */}
                <div className="flex items-center gap-1 mb-4" aria-label={`${testimonial.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${i < testimonial.rating ? "text-amber-400 fill-current" : "text-border fill-transparent stroke-current"}`}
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
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-bold text-sm flex-shrink-0">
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