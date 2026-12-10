"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Shield, Globe, ChevronUp, Zap, Copyright } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

interface FooterProps {
  currentPath?: string;
  variant?: "light" | "dark";
  showInlineNav?: boolean;
  darkBackground?: string;
}

export function Footer({ variant = "light", darkBackground }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const toolColumns = [
    {
      title: "AI Dating Tools",
      links: [
        { href: "/upload-screenshot", label: "AI Wingman (Screenshot Reply)", badge: "Hot" },
        { href: "/pickup-line", label: "Pickup Line Generator" },
        { href: "/rate-my-crush", label: "Rate My Crush" },
      ],
    },
    {
      title: "Looks & Appearance",
      links: [
        { href: "/looksmaxing", label: "Looksmaxing AI Rating" },
        { href: "/looksmaxing/tips", label: "200+ Looksmaxing Tips" },
        { href: "/roast-my-selfie", label: "Roast My Selfie" },
        { href: "/hot-or-not", label: "Hot or Not Head-to-Head" },
      ],
    },
    {
      title: "Love & Relationships",
      links: [
        { href: "/lovetest", label: "Love Test Compatibility" },
        { href: "/couple-games", label: "Couple Games & Quizzes" },
        { href: "/firefun", label: "FireFun AI Couple Analyzer" },
        { href: "/lovelife", label: "LoveLife Predictor" },
        { href: "/fun-features", label: "All Features Hub" },
      ],
    },
    {
      title: "Platform & Legal",
      links: [
        { href: "/about", label: "About RizzAI" },
        { href: "/contact", label: "Contact & Support" },
        { href: "/privacy", label: "Privacy Policy" },
        { href: "/terms", label: "Terms of Service" },
        { href: "/cookies", label: "Cookie Policy" },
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
            <Link href="/" className="inline-flex items-center gap-2.5 no-underline" aria-label="Rizz AI Home">
              <Image
                src="/images/rizz-logo.png"
                alt="Rizz AI logo"
                width={38}
                height={38}
                className="w-[38px] h-[38px] rounded-[10px] object-contain"
              />
              <span className={`text-[21px] font-extrabold tracking-tight ${isDark ? "text-white" : "text-[#17192E]"}`}>
                Rizz <span className="text-[#E63E4E]">AI</span>
              </span>
            </Link>

            <p className={`text-body-md leading-relaxed max-w-xs m-0 ${isDark ? "text-white/70" : "text-foreground-muted"}`}>
              Your AI dating wingman & style coach. Free, private, instant. Level up your dating game with 15+ tools.
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-2" role="list" aria-label="Trust badges">
              <Badge variant="outline" size="sm" className={isDark ? "border-white/20 text-white/80" : ""}>
                <Shield className="w-3 h-3 mr-1" />
                100% Private
              </Badge>
              <Badge variant="outline" size="sm" className={isDark ? "border-white/20 text-white/80" : ""}>
                <Zap className="w-3 h-3 mr-1" />
                Instant
              </Badge>
              <Badge variant="outline" size="sm" className={isDark ? "border-white/20 text-white/80" : ""}>
                <Globe className="w-3 h-3 mr-1" />
                50+ Languages
              </Badge>
              <Badge variant="outline" size="sm" className={isDark ? "border-white/20 text-white/80" : ""}>
                <Heart className="w-3 h-3 mr-1" />
                Free Forever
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
                      href={link.href}
                      className={`flex items-center gap-1.5 text-body-md transition-colors text-decoration-none group ${
                        isDark ? "text-white/70 hover:text-[#F66668]" : "text-foreground-muted hover:text-primary"
                      }`}
                    >
                      <span>{link.label}</span>
                      {"badge" in link && (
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
              <Copyright className="w-4 h-4" />
              <span>{currentYear} RizzAI. All rights reserved.</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline-flex items-center gap-1.5">
                Made with <Heart size={13} className="text-[#F66668] fill-[#F66668] shrink-0" aria-hidden="true" /> for better connections
              </span>
            </div>

            {/* Links & Back to Top */}
            <div className="flex items-center gap-4 flex-wrap justify-center lg:justify-end">
              <nav aria-label="Legal links" className="flex flex-wrap items-center gap-4">
                <Link
                  href="/privacy"
                  className={`text-body-sm transition-colors text-decoration-none ${isDark ? "text-white/65 hover:text-[#F66668]" : "text-foreground-muted hover:text-primary"}`}
                >
                  Privacy
                </Link>
                <Link
                  href="/terms"
                  className={`text-body-sm transition-colors text-decoration-none ${isDark ? "text-white/65 hover:text-[#F66668]" : "text-foreground-muted hover:text-primary"}`}
                >
                  Terms
                </Link>
                <Link
                  href="/cookies"
                  className={`text-body-sm transition-colors text-decoration-none ${isDark ? "text-white/65 hover:text-[#F66668]" : "text-foreground-muted hover:text-primary"}`}
                >
                  Cookies
                </Link>
                <Link
                  href="/contact"
                  className={`text-body-sm transition-colors text-decoration-none ${isDark ? "text-white/65 hover:text-[#F66668]" : "text-foreground-muted hover:text-primary"}`}
                >
                  Support
                </Link>
              </nav>

              <Button
                variant="ghost"
                size="sm"
                className="rounded-full p-2"
                aria-label="Back to top"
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