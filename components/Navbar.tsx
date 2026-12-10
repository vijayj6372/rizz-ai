"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Globe, Menu, Settings, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { playClickSound } from "@/lib/sound";
import styles from "./Navbar.module.css";

interface NavbarProps {
  onOpenSettings?: () => void;
}

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/looksmaxing", label: "Looksmaxing" },
  { href: "/lovetest", label: "Love Test" },
  { href: "/couple-games", label: "Couple Games" },
];

const AI_TOOLS = [
  { href: "/upload-screenshot", label: "AI Wingman" },
  { href: "/pickup-line", label: "Pickup Lines" },
  { href: "/roast-my-selfie", label: "Roast My Selfie" },
  { href: "/rate-my-crush", label: "Rate My Crush" },
  { href: "/hot-or-not", label: "Hot or Not" },
];

export function Navbar({ onOpenSettings }: NavbarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { currentLanguageOption } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`${styles.headerBar} ${isScrolled ? styles.headerBarScrolled : ""}`}
      >
        <div className="container-default w-full">
          <div className={styles.navInner}>
            {/* Top-Left Brand Logo */}
            <Link
              href="/"
              onClick={() => {
                playClickSound();
                setMobileMenuOpen(false);
              }}
              className={styles.brandLink}
              aria-label="Rizz AI Home"
            >
              <Image
                src="/images/rizz-logo.png"
                alt="Rizz AI logo"
                width={38}
                height={38}
                priority
                className={styles.brandIcon}
              />
              <span className={styles.brandText}>
                Rizz <span className={styles.brandAccent}>AI</span>
              </span>
            </Link>

            {/* Center Frosted Pill Dock (Desktop) */}
            <nav aria-label="Primary navigation" className={styles.desktopDock}>
              <Link
                href="/"
                onClick={() => playClickSound()}
                aria-current={pathname === "/" ? "page" : undefined}
                className={`${styles.navItem} ${pathname === "/" ? styles.navItemActive : ""}`}
              >
                Home
              </Link>
              <div
                className={styles.toolsMenu}
                onMouseEnter={() => setToolsOpen(true)}
                onMouseLeave={() => setToolsOpen(false)}
              >
                <button
                  type="button"
                  className={`${styles.navItem} ${AI_TOOLS.some((tool) => pathname === tool.href) ? styles.navItemActive : ""}`}
                  aria-expanded={toolsOpen}
                  aria-controls="ai-tools-menu"
                  onClick={() => setToolsOpen((open) => !open)}
                >
                  AI Tools
                  <ChevronDown size={14} aria-hidden="true" />
                </button>
                {toolsOpen && (
                  <div id="ai-tools-menu" className={styles.toolsPanel} role="menu">
                    {AI_TOOLS.map((tool) => (
                      <Link
                        key={tool.href}
                        href={tool.href}
                        role="menuitem"
                        onClick={() => {
                          playClickSound();
                          setToolsOpen(false);
                        }}
                        className={styles.toolsLink}
                        aria-current={pathname === tool.href ? "page" : undefined}
                      >
                        {tool.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              {NAV_LINKS.filter((link) => link.href !== "/").map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => playClickSound()}
                    aria-current={isActive ? "page" : undefined}
                    className={`${styles.navItem} ${isActive ? styles.navItemActive : ""}`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right Actions (Settings / Mobile Trigger) */}
            <div className={styles.rightActions}>
              {onOpenSettings && (
                <button
                  type="button"
                  onClick={() => {
                    playClickSound();
                    onOpenSettings();
                  }}
                  aria-label="Open settings"
                  title="Settings"
                  className={styles.iconTrigger}
                >
                  <Settings size={18} strokeWidth={2.1} aria-hidden="true" />
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  playClickSound();
                  setMobileMenuOpen((prev) => !prev);
                }}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
                className={`${styles.iconTrigger} ${styles.mobileMenuTrigger}`}
              >
                {mobileMenuOpen ? (
                  <X size={20} aria-hidden="true" />
                ) : (
                  <Menu size={20} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-40 lg:hidden flex flex-col justify-end"
        >
          <div
            onClick={() => setMobileMenuOpen(false)}
            className={styles.drawerBackdrop}
            aria-hidden="true"
          />

          <div className={styles.drawerSheet}>
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#e7ecf8]">
              <Link
                href="/"
                onClick={() => {
                  playClickSound();
                  setMobileMenuOpen(false);
                }}
                className="inline-flex items-center gap-2.5 text-decoration-none"
              >
                <Image
                  src="/images/rizz-logo.png"
                  alt="Rizz AI logo"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-[9px] object-contain"
                />
                <span className="font-extrabold text-[18px] tracking-tight text-[#17192e]">
                  Rizz <span className="text-[#e63e4e]">AI</span>
                </span>
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className={styles.iconTrigger}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile tools" className="flex flex-col gap-2 mb-5">
              {[...NAV_LINKS, ...AI_TOOLS].map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => {
                      playClickSound();
                      setMobileMenuOpen(false);
                    }}
                    aria-current={isActive ? "page" : undefined}
                    className={`${styles.drawerLink} ${
                      isActive ? styles.drawerLinkActive : ""
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowRight size={16} className="opacity-60" aria-hidden="true" />
                  </Link>
                );
              })}
            </nav>

            {onOpenSettings && (
              <button
                type="button"
                onClick={() => {
                  playClickSound();
                  setMobileMenuOpen(false);
                  onOpenSettings();
                }}
                className={`${styles.drawerLink} w-full cursor-pointer`}
              >
                <span className="inline-flex items-center gap-2">
                  <Globe size={16} className="text-[#565f7d]" aria-hidden="true" />
                  <span>Language</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-[#565f7d]">
                  <span aria-hidden="true">{currentLanguageOption.flag}</span>
                  <span>{currentLanguageOption.name}</span>
                </span>
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
