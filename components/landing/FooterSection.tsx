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
  SlidersHorizontal,
  Users,
  Zap,
} from "lucide-react";
import { playClickSound } from "@/lib/sound";
import { useLanguage } from "@/context/LanguageContext";
import { LANGUAGES, formatMessage } from "@/lib/i18n";
import styles from "./FooterSection.module.css";

export function FooterSection() {
  const { messages, localizeHref, currentLanguageOption } = useLanguage();
  const f = messages.footer;
  const c = messages.common;
  const currentYear = new Date().getFullYear();

  const AI_TOOL_LINKS = [
    {
      href: "/upload-screenshot",
      label: f.aiChatWingman,
      icon: MessageSquare,
    },
    {
      href: "/pickup-line",
      label: f.pickupLineGenerator,
      icon: Flame,
    },
    {
      href: "/looksmaxing",
      label: f.looksmaxingAi,
      icon: SlidersHorizontal,
    },
    {
      href: "/looksmaxing/tips",
      label: f.looksmaxingTips,
      icon: Camera,
    },
    {
      href: "/rate-my-crush",
      label: f.rateMyCrush,
      icon: Heart,
    },
    {
      href: "/roast-my-selfie",
      label: f.roastMySelfie,
      icon: Zap,
    },
  ];

  const LOVE_GAMES_LINKS = [
    { href: "/lovetest", label: f.loveTestCompatibility },
    { href: "/couple-games", label: f.coupleGamesCount },
    { href: "/firefun", label: f.firefunAnalyzer },
    { href: "/lovelife", label: f.lovelifePredictor },
    { href: "/hot-or-not", label: f.hotOrNot },
    { href: "/fun-features", label: f.allFeaturesHub },
  ];

  const COMPANY_LEGAL_LINKS = [
    { href: "/about", label: f.aboutRizzAi },
    { href: "/contact", label: f.contactSupport },
    { href: "/privacy", label: f.privacyPolicy },
    { href: "/terms", label: f.termsOfService },
    { href: "/cookies", label: f.cookiePolicy },
  ];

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
              href={localizeHref("/")}
              onClick={() => playClickSound()}
              className={styles.brandLink}
              aria-label={`${c.brandPrimary} ${c.brandAccent} ${c.home}`}
            >
              <Image
                src="/images/rizz-logo.png"
                alt={`${c.brandPrimary} ${c.brandAccent}`}
                width={40}
                height={40}
                className={styles.brandIcon}
              />
              <span className={styles.brandText}>
                {c.brandPrimary} <span className={styles.brandAccent}>{c.brandAccent}</span>
              </span>
            </Link>

            <p className={styles.brandDescription}>
              {f.brandDesc}
            </p>

            <div className={styles.trustList}>
              <span className={styles.trustChip}>
                <Shield size={13} className={styles.trustChipIcon} aria-hidden="true" />
                {f.trustPrivate}
              </span>
              <span className={styles.trustChip}>
                <Zap size={13} className={styles.trustChipIcon} aria-hidden="true" />
                {f.trustInstant}
              </span>
              <span className={styles.trustChip}>
                <Users size={13} className={styles.trustChipIcon} aria-hidden="true" />
                {f.trustGames}
              </span>
            </div>
          </div>

          {/* Column 1: AI Tools */}
          <nav aria-label={f.colAiTools} className={styles.navColumn}>
            <h3 className={styles.columnHeading}>{f.colAiTools}</h3>
            <ul className={styles.linkList}>
              {AI_TOOL_LINKS.map((tool) => {
                const Icon = tool.icon;
                return (
                  <li key={tool.href}>
                    <Link
                      href={localizeHref(tool.href)}
                      onClick={() => playClickSound()}
                      className={styles.footerLink}
                    >
                      <Icon size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                      <span>{tool.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Column 2: Love & Games */}
          <nav aria-label={f.colLoveGames} className={styles.navColumn}>
            <h3 className={styles.columnHeading}>{f.colLoveGames}</h3>
            <ul className={styles.linkList}>
              {LOVE_GAMES_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={localizeHref(link.href)}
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
          <nav aria-label={f.colCompanyLegal} className={styles.navColumn}>
            <h3 className={styles.columnHeading}>{f.colCompanyLegal}</h3>
            <ul className={styles.linkList}>
              {COMPANY_LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={localizeHref(link.href)}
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
            <span>{currentYear} {c.brandPrimary} {c.brandAccent}. {c.allRightsReserved}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              {f.madeWith}{" "}
              <Heart size={13} className="text-[#e63e4e] fill-[#e63e4e]" aria-hidden="true" />{" "}
              {f.forBetterConversations}
            </span>
          </div>

          <div className={styles.bottomRight}>
            <span className={styles.langMeta}>
              <Globe size={15} aria-hidden="true" />
              <span>
                {currentLanguageOption.nativeName} ·{" "}
                {formatMessage(f.langMeta, { count: LANGUAGES.length })}
              </span>
            </span>
            <button
              type="button"
              onClick={handleScrollTop}
              aria-label={c.backToTop}
              title={c.backToTop}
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
