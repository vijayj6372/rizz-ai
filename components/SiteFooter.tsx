"use client";

import React from "react";
import Link from "next/link";
import { Flame, Heart, Globe, ArrowUp, Award, Shield, Zap, MessageSquare, Users, Gamepad2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { playClickSound } from "@/lib/sound";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

interface SiteFooterProps {
  onOpenSettings?: () => void;
}

export function SiteFooter({ onOpenSettings }: SiteFooterProps) {
  const { currentLanguageOption, messages, localizeHref } = useLanguage();
  void onOpenSettings;

  const scrollToTop = () => {
    playClickSound();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const tools = [
    { icon: MessageSquare, label: messages.footer.aiWingmanScreenshot, href: "/upload-screenshot", color: "primary" },
    { icon: Award, label: messages.footer.looksmaxingRating, href: "/looksmaxing", color: "accent" },
    { icon: Users, label: messages.footer.coupleGamesQuizzes, href: "/couple-games", color: "secondary" },
    { icon: Heart, label: messages.footer.pickupLineGenerator, href: "/pickup-line", color: "destructive" },
    { icon: Flame, label: messages.footer.loveTestCompatibility, href: "/lovetest", color: "secondary" },
    { icon: Gamepad2, label: messages.footer.allFeaturesHub, href: "/fun-features", color: "success" },
  ];

  const footerLinks = {
    company: [
      { label: messages.footer.aboutRizzAi, href: "/about" },
      { label: messages.footer.contactSupport, href: "/contact" },
    ],
    legal: [
      { label: messages.footer.privacyPolicy, href: "/privacy" },
      { label: messages.footer.termsOfService, href: "/terms" },
      { label: messages.footer.cookiePolicy, href: "/cookies" },
    ],
    resources: [
      { label: messages.footer.looksmaxingTips, href: "/looksmaxing/tips" },
      { label: messages.footer.rateMyCrush, href: "/rate-my-crush" },
      { label: messages.footer.roastMySelfie, href: "/roast-my-selfie" },
      { label: messages.footer.firefunAnalyzer, href: "/firefun" },
      { label: messages.footer.lovelifePredictor, href: "/lovelife" },
    ],
  };

  return (
    <footer className="bg-background border-t border-border">
      <div className="container-default py-16 lg:py-20">
        {/* Main Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-6">
            <Link href={localizeHref("/")} className="inline-flex items-center gap-2" aria-label={`${messages.common.brandPrimary} ${messages.common.brandAccent}`}>
              <Flame size={22} strokeWidth={1.75} className="shrink-0 text-primary" aria-hidden="true" />
              <span className="text-heading-lg font-extrabold text-foreground">
                {messages.common.brandPrimary} {messages.common.brandAccent}
              </span>
            </Link>

            <p className="text-body-md text-foreground-muted leading-relaxed max-w-xs m-0">
              {messages.footer.brandDesc}
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-4" role="list">
              <Link
                href="https://twitter.com/rizzai"
                className="w-10 h-10 rounded-xl bg-background-alt border border-border flex items-center justify-center text-foreground-muted hover:text-primary hover:border-primary/50 transition-colors"
                aria-label="X / Twitter"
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
            <div className="flex flex-wrap gap-2" role="list">
              <Badge variant="outline" size="sm">
                <Shield className="w-3 h-3 mr-1" />
                {messages.footer.trustPrivate}
              </Badge>
              <Badge variant="outline" size="sm">
                <Zap className="w-3 h-3 mr-1" />
                {messages.footer.trustInstant}
              </Badge>
              <Badge variant="outline" size="sm">
                <Globe className="w-3 h-3 mr-1" />
                {messages.footer.trustLanguages}
              </Badge>
              <Badge variant="outline" size="sm">
                <Heart className="w-3 h-3 mr-1" />
                {messages.common.freeForever}
              </Badge>
            </div>
          </div>

          {/* Product Tools */}
          <div>
            <h4 className="text-label-lg font-extrabold text-foreground mb-4">{messages.footer.colAiTools}</h4>
            <ul className="space-y-3" role="list">
              {tools.map((tool) => (
                <li key={tool.href}>
                  <Link
                    href={localizeHref(tool.href)}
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
            <h4 className="text-label-lg font-extrabold text-foreground mb-4">{messages.footer.colPlatformLegal}</h4>
            <nav aria-label={messages.footer.colPlatformLegal}>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={localizeHref(link.href)}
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
            <h4 className="text-label-lg font-extrabold text-foreground mb-4">{messages.footer.colLegal}</h4>
            <nav aria-label={messages.footer.colLegal}>
              <ul className="space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={localizeHref(link.href)}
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
            <h4 className="text-label-lg font-extrabold text-foreground mb-4">{messages.footer.colLooksAppearance}</h4>
            <nav aria-label={messages.footer.colLooksAppearance}>
              <ul className="space-y-3">
                {footerLinks.resources.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={localizeHref(link.href)}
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

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-body-sm text-foreground-muted">
          <div>
            {messages.footer.copyright}
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-foreground-muted">
              <Globe className="w-4 h-4" />
              <span>{currentLanguageOption.nativeName}</span>
              <span>•</span>
              <span>{messages.footer.trustLanguages}</span>
            </div>
            <Button variant="ghost" size="sm" className="rounded-full p-2" onClick={scrollToTop} aria-label={messages.common.backToTop}>
              <ArrowUp className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}