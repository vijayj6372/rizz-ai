"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Globe, Menu, Settings, X } from "lucide-react";
import { stripLocalePrefix, useLanguage } from "@/context/LanguageContext";
import { playClickSound } from "@/lib/sound";
import { CountryFlag } from "./CountryFlag";
import { LanguageSelector } from "./LanguageSelector";
import styles from "./Navbar.module.css";

interface NavbarProps {
  onOpenSettings?: () => void;
}

export function Navbar({ onOpenSettings }: NavbarProps) {
  const pathname = usePathname();
  const cleanPath = stripLocalePrefix(pathname || "/");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { currentLanguageOption, messages, localizeHref } = useLanguage();

  const navLinks = [
    { href: "/", label: messages.nav.home },
    { href: "/looksmaxing", label: messages.nav.looksmaxing },
    { href: "/lovetest", label: messages.nav.loveTest },
    { href: "/couple-games", label: messages.nav.coupleGames },
  ];

  const aiTools = [
    { href: "/upload-screenshot", label: messages.nav.aiWingman },
    { href: "/pickup-line", label: messages.nav.pickupLines },
    { href: "/roast-my-selfie", label: messages.nav.roastMySelfie },
    { href: "/rate-my-crush", label: messages.nav.rateMyCrush },
    { href: "/hot-or-not", label: messages.nav.hotOrNot },
  ];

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
              href={localizeHref("/")}
              onClick={() => {
                playClickSound();
                setMobileMenuOpen(false);
              }}
              className={styles.brandLink}
              aria-label="Rizz AI"
            >
              <Image
                src="/images/rizz-logo.png"
                alt="Rizz AI"
                width={38}
                height={38}
                priority
                className={styles.brandIcon}
              />
              <span className={styles.brandText}>
                {messages.common.brandPrimary}{" "}
                <span className={styles.brandAccent}>{messages.common.brandAccent}</span>
              </span>
            </Link>

            {/* Center Frosted Pill Dock (Desktop) */}
            <nav aria-label={messages.nav.primaryNavAria} className={styles.desktopDock}>
              <Link
                href={localizeHref("/")}
                onClick={() => playClickSound()}
                aria-current={cleanPath === "/" ? "page" : undefined}
                className={`${styles.navItem} ${cleanPath === "/" ? styles.navItemActive : ""}`}
              >
                {messages.nav.home}
              </Link>
              <div
                className={styles.toolsMenu}
                onMouseEnter={() => setToolsOpen(true)}
                onMouseLeave={() => setToolsOpen(false)}
              >
                <button
                  type="button"
                  className={`${styles.navItem} ${aiTools.some((tool) => cleanPath === tool.href) ? styles.navItemActive : ""}`}
                  aria-expanded={toolsOpen}
                  aria-controls="ai-tools-menu"
                  onClick={() => setToolsOpen((open) => !open)}
                >
                  {messages.nav.aiTools}
                  <ChevronDown size={14} aria-hidden="true" />
                </button>
                {toolsOpen && (
                  <div id="ai-tools-menu" className={styles.toolsPanel} role="menu">
                    {aiTools.map((tool) => (
                      <Link
                        key={tool.href}
                        href={localizeHref(tool.href)}
                        role="menuitem"
                        onClick={() => {
                          playClickSound();
                          setToolsOpen(false);
                        }}
                        className={styles.toolsLink}
                        aria-current={cleanPath === tool.href ? "page" : undefined}
                      >
                        {tool.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              {navLinks
                .filter((link) => link.href !== "/")
                .map((link) => {
                  const isActive = cleanPath === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={localizeHref(link.href)}
                      onClick={() => playClickSound()}
                      aria-current={isActive ? "page" : undefined}
                      className={`${styles.navItem} ${isActive ? styles.navItemActive : ""}`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
            </nav>

            {/* Right Actions: Language Selector + Settings + Mobile Menu */}
            <div className={styles.rightActions}>
              <LanguageSelector variant="light" align="right" compact={false} hideLabel />

              {onOpenSettings && (
                <button
                  type="button"
                  onClick={() => {
                    playClickSound();
                    onOpenSettings();
                  }}
                  aria-label={messages.nav.openSettings}
                  title={messages.nav.settings}
                  className={`${styles.iconTrigger} hidden sm:inline-flex`}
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
                aria-label={mobileMenuOpen ? messages.nav.closeMenu : messages.nav.openMenu}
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
          aria-label={messages.nav.mobileNavAria}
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
                href={localizeHref("/")}
                onClick={() => {
                  playClickSound();
                  setMobileMenuOpen(false);
                }}
                className="inline-flex items-center gap-2.5 text-decoration-none"
              >
                <Image
                  src="/images/rizz-logo.png"
                  alt="Rizz AI"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-[9px] object-contain"
                />
                <span className="font-extrabold text-[18px] tracking-tight text-[#17192e]">
                  {messages.common.brandPrimary}{" "}
                  <span className="text-[#e63e4e]">{messages.common.brandAccent}</span>
                </span>
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label={messages.nav.closeMenu}
                className={styles.iconTrigger}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label={messages.nav.mobileToolsAria} className="flex flex-col gap-2 mb-5">
              {[...navLinks, ...aiTools].map((link) => {
                const isActive = cleanPath === link.href;
                return (
                  <Link
                    key={link.href}
                    href={localizeHref(link.href)}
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
                  <span>{messages.common.language}</span>
                </span>
                <span className="inline-flex items-center gap-2 text-xs font-bold text-[#565f7d]">
                  <CountryFlag countryCode={currentLanguageOption.countryCode} size={18} />
                  <span>{currentLanguageOption.nativeName}</span>
                </span>
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
