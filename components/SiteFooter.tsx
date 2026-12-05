"use client";

import React from "react";
import Link from "next/link";
import { Flame, Heart, Globe, ArrowUp, Sparkles, Zap, Shield, MessageSquare, Users, Gamepad2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/data/translations";
import { playClickSound } from "@/lib/sound";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

interface SiteFooterProps {
  onOpenSettings?: () => void;
}

export function SiteFooter({ onOpenSettings }: SiteFooterProps) {
  const { language, currentLanguageOption } = useLanguage();
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const scrollToTop = () => {
    playClickSound();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const tools = [
    { icon: MessageSquare, label: "Chat Assistant", href: "/upload-screenshot", color: "primary" },
    { icon: Sparkles, label: "Looksmaxing", href: "/looksmaxing", color: "accent" },
    { icon: Users, label: "Couple Games", href: "/couple-games", color: "secondary" },
    { icon: Heart, label: "Pickup Lines", href: "/pickup-line", color: "destructive" },
    { icon: Flame, label: "Love Test", href: "/lovetest", color: "secondary" },
    { icon: Gamepad2, label: "Fun Features", href: "/fun-features", color: "success" },
  ];

  const footerLinks = {
    company: [
      { label: "About RizzAI", href: "/about" },
      { label: "Contact & Support", href: "/contact" },
      { label: "Blog", href: "/blog" },
      { label: "Careers", href: "/careers" },
      { label: "Press Kit", href: "/press" },
    ],
    legal: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
      { label: "Data Deletion", href: "/data-deletion" },
    ],
    resources: [
      { label: "Help Center", href: "/help" },
      { label: "API Docs", href: "/api-docs" },
      { label: "Community", href: "/community" },
      { label: "Feature Requests", href: "/feedback" },
      { label: "Status Page", href: "/status" },
    ],
  };

  return (
    <footer className="bg-background border-t border-border">
      <div className="container-default py-16 lg:py-20">
        {/* Main Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-3" aria-label="RizzAI Home">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-heading-lg font-extrabold text-foreground">RizzAI</span>
            </Link>

            <p className="text-body-md text-foreground-muted leading-relaxed max-w-xs m-0">
              Your AI dating wingman & style coach. Free, private, instant. Level up your dating game with 15+ tools.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-4" role="list" aria-label="Social media links">
              <Link
                href="https://twitter.com/rizzai"
                className="w-10 h-10 rounded-xl bg-background-alt border border-border flex items-center justify-center text-foreground-muted hover:text-primary hover:border-primary/50 transition-colors"
                aria-label="Twitter"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Globe className="w-5 h-5" />
              </Link>
              <Link
                href="mailto:hello@rizzai.space"
                className="w-10 h-10 rounded-xl bg-background-alt border border-border flex items-center justify-center text-foreground-muted hover:text-primary hover:border-primary/50 transition-colors"
                aria-label="Email"
              >
                <Heart className="w-5 h-5" />
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-2" role="list" aria-label="Trust badges">
              <Badge variant="outline" size="sm">
                <Shield className="w-3 h-3 mr-1" />
                100% Private
              </Badge>
              <Badge variant="outline" size="sm">
                <Zap className="w-3 h-3 mr-1" />
                Instant
              </Badge>
              <Badge variant="outline" size="sm">
                <Globe className="w-3 h-3 mr-1" />
                50+ Languages
              </Badge>
              <Badge variant="outline" size="sm">
                <Heart className="w-3 h-3 mr-1" />
                Free Forever
              </Badge>
            </div>
          </div>

          {/* Product Tools */}
          <div>
            <h4 className="text-label-lg font-extrabold text-foreground mb-4">AI Tools</h4>
            <ul className="space-y-3" role="list">
              {tools.map((tool) => (
                <li key={tool.label}>
                  <Link
                    href={tool.href}
                    className="flex items-center gap-3 text-body-md text-foreground-muted hover:text-primary transition-colors group"
                  >
                    <div className="w-8 h-8 rounded-lg bg-background-alt flex items-center justify-center group-hover:scale-105 transition-transform">
                      <tool.icon className={`w-4 h-4 text-${tool.color}`} />
                    </div>
                    <span>{tool.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-label-lg font-extrabold text-foreground mb-4">Company</h4>
            <nav aria-label="Company links">
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-body-md text-foreground-muted hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-label-lg font-extrabold text-foreground mb-4">Legal</h4>
            <nav aria-label="Legal links">
              <ul className="space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-body-md text-foreground-muted hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-label-lg font-extrabold text-foreground mb-4">Resources</h4>
            <nav aria-label="Resource links">
              <ul className="space-y-3">
                {footerLinks.resources.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-body-md text-foreground-muted hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Semantic SEO & Keyword Overview */}
        <div className="border-t border-border pt-8 pb-8 text-xs text-foreground-muted leading-relaxed">
          <p className="mb-2">
            <strong>Rizz AI (rizzai.space)</strong> is the leading free online AI dating assistant,
            conversation reply generator, and flirting companion. Generate high-response pickup lines
            for Tinder, Hinge, and Bumble, calculate PSL facial harmony with Looksmaxing AI, test name
            compatibility, and play couple games.
          </p>
          <p className="m-0 text-[11px] text-foreground-subtle">
            Disclaimer: RizzAI is an independent entertainment platform. Tinder, Bumble, Hinge, and
            WhatsApp are registered trademarks of their respective owners.
          </p>
        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-body-sm text-foreground-muted">
          <div>
            © {new Date().getFullYear()} RizzAI (rizzai.space). All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-foreground-muted">
              <Globe className="w-4 h-4" />
              <span>English</span>
              <span>•</span>
              <span>50+ languages</span>
            </div>
            <Button variant="ghost" size="sm" className="rounded-full p-2" onClick={scrollToTop} aria-label="Back to top">
              <ArrowUp className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}