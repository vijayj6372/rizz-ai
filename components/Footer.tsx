"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Shield, Globe, ChevronUp, Zap, Copyright } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

interface FooterProps {
  currentPath?: string;
  variant?: "light" | "dark";
  showInlineNav?: boolean;
  darkBackground?: string;
}

export function Footer({ variant = "light", darkBackground }: FooterProps) {
  const { messages, localizeHref } = useLanguage();

  const toolColumns = [
    {
      title: messages.footer.colAiTools,
      links: [
        { href: "/upload-screenshot", label: messages.footer.aiWingmanScreenshot, badge: messages.footer.hotBadge },
        { href: "/pickup-line", label: messages.footer.pickupLineGenerator },
        { href: "/rate-my-crush", label: messages.footer.rateMyCrush },
      ],
    },
    {
      title: messages.footer.colLooksAppearance,
      links: [
        { href: "/looksmaxing", label: messages.footer.looksmaxingRating },
        { href: "/looksmaxing/tips", label: messages.footer.looksmaxingTips },
        { href: "/roast-my-selfie", label: messages.footer.roastMySelfie },
        { href: "/hot-or-not", label: messages.footer.hotOrNotHeadToHead },
      ],
    },
    {
      title: messages.footer.colLoveRelationships,
      links: [
        { href: "/lovetest", label: messages.footer.loveTestCompatibility },
        { href: "/couple-games", label: messages.footer.coupleGamesQuizzes },
        { href: "/firefun", label: messages.footer.firefunAnalyzer },
        { href: "/lovelife", label: messages.footer.lovelifePredictor },
        { href: "/fun-features", label: messages.footer.allFeaturesHub },
      ],
    },
    {
      title: messages.footer.colPlatformLegal,
      links: [
        { href: "/about", label: messages.footer.aboutRizzAi },
        { href: "/contact", label: messages.footer.contactSupport },
        { href: "/privacy", label: messages.footer.privacyPolicy },
        { href: "/terms", label: messages.footer.termsOfService },
        { href: "/cookies", label: messages.footer.cookiePolicy },
      ],
    },
  ];

  const isDark = variant === "dark";

  return (
    <footer
      className={`w-full border-t mt-auto ${
        isDark
          ? "bg-[#060726] border-white/10 text-white"
          : "bg-white border-zinc-200"
      }`}
      style={isDark && darkBackground ? { background: darkBackground } : undefined}
    >
      <div className="container-default py-16 lg:py-20">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12 mb-16">
          {/* Brand Bio */}
          <div className="lg:col-span-2 space-y-6">
            <Link href={localizeHref("/")} className="inline-flex items-center gap-2.5 no-underline" aria-label="Rizz AI">
              <Image
                src="/images/rizz-logo.png"
                alt="Rizz AI"
                width={38}
                height={38}
                className="w-[38px] h-[38px] rounded-[10px] object-contain"
              />
              <span className={`text-[21px] font-extrabold tracking-tight ${isDark ? "text-white" : "text-[#17192E]"}`}>
                {messages.common.brandPrimary} <span className="text-[#E63E4E]">{messages.common.brandAccent}</span>
              </span>
            </Link>

            <p className={`text-body-md leading-relaxed max-w-xs m-0 ${isDark ? "text-white/70" : "text-foreground-muted"}`}>
              {messages.footer.brandDesc}
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-2" role="list">
              <Badge variant="outline" size="sm" className={isDark ? "border-white/20 text-white/80" : ""}>
                <Shield className="w-3 h-3 mr-1" />
                {messages.footer.trustPrivate}
              </Badge>
              <Badge variant="outline" size="sm" className={isDark ? "border-white/20 text-white/80" : ""}>
                <Zap className="w-3 h-3 mr-1" />
                {messages.footer.trustInstant}
              </Badge>
              <Badge variant="outline" size="sm" className={isDark ? "border-white/20 text-white/80" : ""}>
                <Globe className="w-3 h-3 mr-1" />
                {messages.footer.trustLanguages}
              </Badge>
              <Badge variant="outline" size="sm" className={isDark ? "border-white/20 text-white/80" : ""}>
                <Heart className="w-3 h-3 mr-1" />
                {messages.common.freeForever}
              </Badge>
            </div>
          </div>

          {/* Links Columns */}
          {toolColumns.map((col, idx) => (
            <div key={idx} className="space-y-3">
              <h4 className={`text-label-lg font-extrabold mb-2 m-0 ${isDark ? "text-white" : "text-foreground"}`}>
                {col.title}
              </h4>
              <ul className="list-none p-0 m-0 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={localizeHref(link.href)}
                      className={`flex items-center gap-1.5 text-body-md transition-colors text-decoration-none group ${
                        isDark ? "text-white/70 hover:text-[#F66668]" : "text-foreground-muted hover:text-primary"
                      }`}
                    >
                      <span>{link.label}</span>
                      {"badge" in link && link.badge && (
                        <Badge variant="primary" size="sm" className="uppercase tracking-wider">
                          {link.badge}
                        </Badge>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className={`pt-8 border-t ${isDark ? "border-white/10" : "border-border"}`}>
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* Copyright */}
            <div className={`flex items-center gap-2 text-body-sm ${isDark ? "text-white/60" : "text-foreground-muted"}`}>
              <Copyright className="w-4 h-4 shrink-0" />
              <span>{messages.footer.copyright}</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline-flex items-center gap-1.5">
                {messages.footer.madeWith}{" "}
                <Heart size={13} className="text-[#F66668] fill-[#F66668] shrink-0" aria-hidden="true" />{" "}
                {messages.footer.forBetterConversations}
              </span>
            </div>

            {/* Links & Back to Top */}
            <div className="flex items-center gap-4 flex-wrap justify-center lg:justify-end">
              <nav aria-label={messages.footer.colLegal} className="flex flex-wrap items-center gap-4">
                <Link
                  href={localizeHref("/privacy")}
                  className={`text-body-sm transition-colors text-decoration-none ${isDark ? "text-white/65 hover:text-[#F66668]" : "text-foreground-muted hover:text-primary"}`}
                >
                  {messages.footer.privacyShort}
                </Link>
                <Link
                  href={localizeHref("/terms")}
                  className={`text-body-sm transition-colors text-decoration-none ${isDark ? "text-white/65 hover:text-[#F66668]" : "text-foreground-muted hover:text-primary"}`}
                >
                  {messages.footer.termsShort}
                </Link>
                <Link
                  href={localizeHref("/cookies")}
                  className={`text-body-sm transition-colors text-decoration-none ${isDark ? "text-white/65 hover:text-[#F66668]" : "text-foreground-muted hover:text-primary"}`}
                >
                  {messages.footer.cookiesShort}
                </Link>
                <Link
                  href={localizeHref("/contact")}
                  className={`text-body-sm transition-colors text-decoration-none ${isDark ? "text-white/65 hover:text-[#F66668]" : "text-foreground-muted hover:text-primary"}`}
                >
                  {messages.footer.supportShort}
                </Link>
              </nav>

              <Button
                variant="ghost"
                size="sm"
                className="rounded-full p-2"
                aria-label={messages.common.backToTop}
                onClick={() => {
                  const prefersReduced =
                    typeof window !== "undefined" &&
                    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                  window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
                }}
              >
                <ChevronUp className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
