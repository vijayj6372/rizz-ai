"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Camera,
  ChevronUp,
  Copyright,
  Flame,
  Globe,
  Heart,
  MessageSquare,
  Shield,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { playClickSound } from "@/lib/sound";
import styles from "./FooterSection.module.css";

const AI_TOOL_LINKS = [
  {
    href: "/upload-screenshot",
    label: "AI Chat Wingman",
    icon: MessageSquare,
    iconBg: "#FFF0F2",
    iconColor: "#E03F52",
  },
  {
    href: "/pickup-line",
    label: "Pickup Line Generator",
    icon: Flame,
    iconBg: "#FFF4E6",
    iconColor: "#E8590C",
  },
  {
    href: "/looksmaxing",
    label: "Looksmaxing AI",
    icon: Sparkles,
    iconBg: "#EEF2FF",
    iconColor: "#4F46E5",
  },
  {
    href: "/looksmaxing/tips",
    label: "200+ Looksmaxing Tips",
    icon: Camera,
    iconBg: "#ECFDF5",
    iconColor: "#059669",
  },
  {
    href: "/rate-my-crush",
    label: "Rate My Crush",
    icon: Heart,
    iconBg: "#FDF2F8",
    iconColor: "#DB2777",
  },
  {
    href: "/roast-my-selfie",
    label: "Roast My Selfie",
    icon: Zap,
    iconBg: "#FEF3C7",
    iconColor: "#D97706",
  },
];

const LOVE_GAMES_LINKS = [
  { href: "/lovetest", label: "Love Test Compatibility" },
  { href: "/couple-games", label: "Couple Games (93+)" },
  { href: "/firefun", label: "FireFun AI Analyzer" },
  { href: "/lovelife", label: "LoveLife Predictor" },
  { href: "/hot-or-not", label: "Hot or Not" },
  { href: "/fun-features", label: "All Features Hub" },
];

const COMPANY_LEGAL_LINKS = [
  { href: "/about", label: "About Rizz AI" },
  { href: "/contact", label: "Contact & Support" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/cookies", label: "Cookie Policy" },
];

export function FooterSection() {
  const currentYear = new Date().getFullYear();

  const handleScrollTop = () => {
    playClickSound();
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <footer className={styles.footerRoot}>
      <div className={`container-default ${styles.footerInner}`}>
        <div className={styles.topGrid}>
          {/* Brand Column */}
          <div className={styles.brandColumn}>
            <Link
              href="/"
              onClick={() => playClickSound()}
              className={styles.brandLink}
              aria-label="Rizz AI Home"
            >
              <Image
                src="/images/rizz-logo.png"
                alt="Rizz AI logo"
                width={40}
                height={40}
                className={styles.brandIcon}
              />
              <span className={styles.brandText}>
                Rizz <span className={styles.brandAccent}>AI</span>
              </span>
            </Link>

            <p className={styles.brandDescription}>
              Your AI dating wingman &amp; style coach. Generate confident replies, openers,
              compatibility reads, and play 93+ interactive couple games — private and free.
            </p>

            <div className={styles.trustList} aria-label="Platform highlights">
              <span className={styles.trustChip}>
                <Shield size={13} className={styles.trustChipIcon} aria-hidden="true" />
                100% Private
              </span>
              <span className={styles.trustChip}>
                <Zap size={13} className={styles.trustChipIcon} aria-hidden="true" />
                Instant
              </span>
              <span className={styles.trustChip}>
                <Users size={13} className={styles.trustChipIcon} aria-hidden="true" />
                93+ Couple Games
              </span>
            </div>
          </div>

          {/* Column 1: AI Tools */}
          <nav aria-label="AI Tools" className={styles.navColumn}>
            <h3 className={styles.columnHeading}>AI Tools</h3>
            <ul className={styles.linkList}>
              {AI_TOOL_LINKS.map((tool) => {
                const Icon = tool.icon;
                return (
                  <li key={tool.href}>
                    <Link
                      href={tool.href}
                      onClick={() => playClickSound()}
                      className={styles.footerLink}
                    >
                      <span
                        className={styles.toolBadge}
                        style={{ backgroundColor: tool.iconBg, color: tool.iconColor }}
                        aria-hidden="true"
                      >
                        <Icon size={15} />
                      </span>
                      <span>{tool.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Column 2: Love & Games */}
          <nav aria-label="Love and Games" className={styles.navColumn}>
            <h3 className={styles.columnHeading}>Love &amp; Games</h3>
            <ul className={styles.linkList}>
              {LOVE_GAMES_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => playClickSound()}
                    className={styles.footerLink}
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: Company & Legal */}
          <nav aria-label="Company and Legal" className={styles.navColumn}>
            <h3 className={styles.columnHeading}>Company &amp; Legal</h3>
            <ul className={styles.linkList}>
              {COMPANY_LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => playClickSound()}
                    className={styles.footerLink}
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom Metadata Row */}
        <div className={styles.bottomBar}>
          <div className={styles.copyrightGroup}>
            <Copyright size={15} aria-hidden="true" />
            <span>{currentYear} Rizz AI. All rights reserved.</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              Made with{" "}
              <Heart size={13} className="text-[#e63e4e] fill-[#e63e4e]" aria-hidden="true" /> for
              better conversations
            </span>
          </div>

          <div className={styles.bottomRight}>
            <span className={styles.langMeta}>
              <Globe size={15} aria-hidden="true" />
              <span>English · 50+ languages</span>
            </span>
            <button
              type="button"
              onClick={handleScrollTop}
              aria-label="Back to top"
              title="Back to top"
              className={styles.topBtn}
            >
              <ChevronUp size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
