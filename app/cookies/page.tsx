import { Cookie, HardDrive, Settings } from "lucide-react";
import Link from "next/link";
import { PageLayout } from "@/components/PageLayout";

export default function CookiesPage() {
  return (
    <PageLayout
      showBack
      backHref="/"
      backLabel="Home"
      narrow
      title="Cookie Policy"
      subtitle="How RizzAI handles cookies and browser local storage"
    >
      <div className="flex flex-col gap-6 pb-12 text-[14px] text-[var(--foreground-secondary)] leading-relaxed">
        <div className="bg-white border border-[var(--border)] rounded-3xl p-6 sm:p-10 shadow-xs flex flex-col gap-6">
          <div className="flex items-center gap-3 pb-4 border-b border-[var(--border)]">
            <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] text-[#F59E0B] flex items-center justify-center">
              <Cookie size={22} aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-[17px] font-bold text-[var(--foreground)] m-0">Cookie & Storage Information</h2>
              <span className="text-[12px] text-[var(--muted)]">Last updated: 2026</span>
            </div>
          </div>

          <section className="flex flex-col gap-2">
            <h3 className="flex items-center gap-2 text-[16px] font-bold text-[var(--foreground)] m-0">
              <Cookie size={16} className="text-[#F59E0B]" aria-hidden="true" />
              <span>Cookies used by Rizz AI</span>
            </h3>
            <p className="m-0 text-[13.5px]">
              The Rizz AI application does not set intrusive cookies for advertising, analytics tracking, or cross-site monitoring. The site is built for immediate privacy and high performance.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h3 className="flex items-center gap-2 text-[16px] font-bold text-[var(--foreground)] m-0">
              <HardDrive size={16} className="text-[#3B82F6]" aria-hidden="true" />
              <span>Browser Local Storage</span>
            </h3>
            <p className="m-0 text-[13.5px]">
              Certain non-sensitive user settings (such as your chosen language code and locally saved high scores or history) are held in your device&apos;s <code>localStorage</code>. This ensures a seamless return experience without sending your preferences to third-party databases.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h3 className="flex items-center gap-2 text-[16px] font-bold text-[var(--foreground)] m-0">
              <Settings size={16} className="text-[#A18BFF]" aria-hidden="true" />
              <span>Your Controls & Clearing Data</span>
            </h3>
            <p className="m-0 text-[13.5px]">
              You can clear locally stored information anytime directly from your browser&apos;s site data settings. Clearing local data simply resets your language to English and clears local score logs.
            </p>
          </section>

          <p className="m-0 pt-2 border-t border-[var(--border)] text-[13px] text-[var(--muted)]">
            For more details regarding our privacy-first architecture, read our{" "}
            <Link className="font-bold text-[#FF5B72] hover:underline" href="/privacy">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </PageLayout>
  );
}
