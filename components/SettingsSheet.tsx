"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useLanguage, LANGUAGES, LanguageCode } from "@/context/LanguageContext";
import { TRANSLATIONS } from "@/data/translations";
import { Globe, ChevronRight, Check, X, Search, Sparkles, Shield, Heart } from "lucide-react";
import { CountryFlag } from "./CountryFlag";

export interface SettingsSheetProps {
  isOpen: boolean;
  onCloseAction?: () => void;
  onClose?: () => void;
}

export function SettingsSheet({
  isOpen,
  onCloseAction,
  onClose,
}: SettingsSheetProps) {
  const handleClose = onCloseAction || onClose || (() => {});
  const { language, setLanguage, currentLanguageOption } = useLanguage();
  const [langPickerOpen, setLangPickerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const handleSelectLanguage = (code: LanguageCode) => {
    setLanguage(code);
    setLangPickerOpen(false);
    setSearchQuery("");
  };

  const filteredLanguages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return LANGUAGES;
    return LANGUAGES.filter(
      (lang) =>
        lang.name.toLowerCase().includes(q) ||
        lang.nativeName.toLowerCase().includes(q) ||
        lang.code.toLowerCase().includes(q) ||
        lang.countryCode.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={() => {
          setLangPickerOpen(false);
          handleClose();
        }}
        aria-hidden="true"
        className={`fixed inset-0 bg-black/40 z-[998] transition-opacity duration-300 backdrop-blur-sm ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Main Settings Dialog / Sheet */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t.settings || "Settings"}
        className={`fixed bottom-0 sm:bottom-auto sm:top-1/2 left-1/2 -translate-x-1/2 z-[999] w-full sm:w-[480px] max-w-[100vw] sm:max-w-[480px] bg-white border border-[var(--border)] rounded-t-3xl sm:rounded-3xl shadow-[0_20px_60px_rgba(25,24,29,0.18)] transition-all duration-300 overflow-hidden ${
          isOpen
            ? "translate-y-0 sm:-translate-y-1/2 opacity-100 scale-100"
            : "translate-y-full sm:translate-y-[-40%] opacity-0 sm:scale-95 pointer-events-none"
        }`}
      >
        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-[var(--border)] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#FFF0F2] flex items-center justify-center text-[#FF5B72]">
              <Sparkles size={18} />
            </div>
            <div>
              <h3 className="text-[17px] font-extrabold text-[var(--foreground)] m-0">
                {t.settings || "Preferences & Settings"}
              </h3>
              <p className="text-[12px] text-[var(--muted)] m-0">
                Customize language & experience
              </p>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-lg hover:bg-[var(--background)] flex items-center justify-center text-[var(--muted)] hover:text-[var(--foreground)] transition-colors cursor-pointer"
            aria-label="Close settings"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col gap-3.5">
          {/* Language selector */}
          <button
            onClick={() => setLangPickerOpen(true)}
            className="flex items-center justify-between p-3.5 rounded-2xl bg-[var(--background)] border border-[var(--border)] hover:border-[#FF5B72]/50 transition-all cursor-pointer group text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#FF5B72] shadow-sm">
                <Globe size={18} />
              </div>
              <div>
                <div className="text-[13.5px] font-bold text-[var(--foreground)]">
                  {t.chooseLanguage || "Language"}
                </div>
                <div className="text-[11.5px] text-[var(--muted)]">
                  Switch app translation
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <CountryFlag countryCode={currentLanguageOption.countryCode} size={18} />
              <span className="text-[13px] font-semibold text-[var(--foreground)]">
                {currentLanguageOption.nativeName}
              </span>
              <ChevronRight size={16} className="text-[var(--muted)] group-hover:translate-x-0.5 transition-transform" />
            </div>
          </button>

          {/* Contact / Feedback */}
          <a
            href="mailto:vijayj6372@gmail.com"
            className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-[var(--border)] hover:bg-[var(--background)] transition-all text-decoration-none"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#FAF9F7] flex items-center justify-center text-[var(--foreground)]">
                <Heart size={18} className="text-[#FF5B72]" />
              </div>
              <div>
                <div className="text-[13.5px] font-bold text-[var(--foreground)]">
                  {t.sendEmail || "Send Feedback"}
                </div>
                <div className="text-[11.5px] text-[var(--muted)]">
                  Questions, suggestions, or bug reports
                </div>
              </div>
            </div>
            <ChevronRight size={16} className="text-[var(--muted)]" />
          </a>

          {/* Social */}
          <a
            href="https://x.com/Vijay_Jadav_7"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-[var(--border)] hover:bg-[var(--background)] transition-all text-decoration-none"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#FAF9F7] flex items-center justify-center text-[var(--foreground)]">
                <Shield size={18} className="text-[#A18BFF]" />
              </div>
              <div>
                <div className="text-[13.5px] font-bold text-[var(--foreground)]">
                  {t.aboutMe || "Creator Updates"}
                </div>
                <div className="text-[11.5px] text-[var(--muted)]">
                  Follow development on Twitter / X
                </div>
              </div>
            </div>
            <ChevronRight size={16} className="text-[var(--muted)]" />
          </a>
        </div>

        {/* Footer links */}
        <div className="px-6 py-4 bg-[var(--background)] border-t border-[var(--border)] flex items-center justify-center gap-6 text-[12px] text-[var(--muted)]">
          <Link href="/privacy" onClick={handleClose} className="hover:text-[var(--foreground)] transition-colors text-decoration-none">
            {t.privacyPolicy || "Privacy Policy"}
          </Link>
          <span className="text-gray-300">•</span>
          <Link href="/terms" onClick={handleClose} className="hover:text-[var(--foreground)] transition-colors text-decoration-none">
            Terms of Service
          </Link>
          <span className="text-gray-300">•</span>
          <Link href="/cookies" onClick={handleClose} className="hover:text-[var(--foreground)] transition-colors text-decoration-none">
            Cookie Policy
          </Link>
        </div>
      </div>

      {/* Modern Language Picker Sub-Modal */}
      {langPickerOpen && (
        <div
          className="fixed inset-0 z-[1001] bg-black/50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-150"
          onClick={() => {
            setLangPickerOpen(false);
            setSearchQuery("");
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[420px] max-h-[85vh] bg-white rounded-3xl p-5 flex flex-col shadow-[0_24px_60px_rgba(0,0,0,0.25)] border border-[var(--border)] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border)] mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#FFF0F2] flex items-center justify-center text-[#FF5B72]">
                  <Globe size={18} />
                </div>
                <div>
                  <h4 className="text-[16px] font-extrabold text-[var(--foreground)] m-0">
                    {t.selectLanguageTitle || "Select Language"}
                  </h4>
                  <span className="text-[11px] text-[var(--muted)]">10 languages supported</span>
                </div>
              </div>
              <button
                onClick={() => {
                  setLangPickerOpen(false);
                  setSearchQuery("");
                }}
                className="w-8 h-8 rounded-lg hover:bg-[var(--background)] flex items-center justify-center text-[var(--muted)] cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Search Input */}
            <div className="relative mb-3">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
              <input
                type="text"
                placeholder={(t as unknown as { searchLanguagesPlaceholder?: string }).searchLanguagesPlaceholder || "Search language or country..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] text-[13.5px] text-[var(--foreground)] focus:outline-none focus:border-[#FF5B72]"
              />
            </div>

            {/* Language list */}
            <div className="overflow-y-auto max-h-[360px] flex flex-col gap-1 pr-1">
              {filteredLanguages.map((lang) => {
                const isSelected = language === lang.code;
                return (
                  <button
                    key={lang.code}
                    onClick={() => handleSelectLanguage(lang.code)}
                    className={`flex items-center justify-between p-3 rounded-xl transition-all cursor-pointer text-left ${
                      isSelected
                        ? "bg-[#FFF0F2] text-[#FF5B72] border border-[#FFE0E5]"
                        : "hover:bg-[var(--background)] text-[var(--foreground)]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <CountryFlag countryCode={lang.countryCode} size={22} />
                      <div>
                        <div className="text-[13.5px] font-bold leading-tight">
                          {lang.nativeName}
                        </div>
                        <div className="text-[11px] text-[var(--muted)]">
                          {lang.name}
                        </div>
                      </div>
                    </div>
                    {isSelected && <Check size={16} className="text-[#FF5B72]" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
