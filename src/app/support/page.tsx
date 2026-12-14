import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import SupportFaqExplorer from "@/components/SupportFaqExplorer";
import { HelpCircle, ShieldCheck, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Support & Help Center",
  description:
    "Find answers to frequently asked questions about K Chat accounts, messaging, user-triggered AI tools, calling, and privacy.",
};

export default function SupportPage() {
  return (
    <div className="bg-white pb-16 sm:pb-20">
      {/* Editorial Hero Header */}
      <section className="relative bg-gradient-to-b from-slate-50/90 to-white border-b border-slate-200/80 py-10 sm:py-14">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-arch-dots opacity-60 pointer-events-none"
        />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200/80 text-brand-700 text-xs font-semibold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5 text-brand-600" />
            <span>Help &amp; Knowledge Base</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight">
            K Chat Support
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Explore frequently asked questions regarding setup, messaging features, AI tools, voice &amp; video calls, and account security.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 space-y-14 sm:space-y-16">
        {/* Interactive Searchable FAQs (18 FAQs across 6 Categories) */}
        <SupportFaqExplorer />

        {/* Dedicated Contact Section (Aligned & Centered in max-w-7xl) */}
        <section id="contact" className="scroll-mt-24">
          <div className="rounded-3xl bg-navy-900 text-white p-8 sm:p-12 lg:p-14 border border-navy-800 shadow-xl space-y-8">
            <div className="max-w-2xl space-y-2 text-left">
              <span className="text-xs font-bold text-brand-300 uppercase tracking-widest">
                Direct Assistance
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Contact K Chat Support
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Have questions, feedback, or need manual assistance with your account? Reach out to our official support and privacy contact.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              {/* Card 1: Support & Inquiries */}
              <div className="flex flex-col justify-between h-full p-6 sm:p-7 rounded-2xl bg-navy-800/70 border border-white/10 space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-brand-500/20 text-brand-300 flex items-center justify-center">
                      <Mail className="w-4 h-4" />
                    </div>
                    <span className="text-xs uppercase tracking-wider text-slate-200 font-bold">
                      Support &amp; Inquiries
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    For help with app issues, messaging questions, or general support:
                  </p>
                  <a
                    href={`mailto:${siteConfig.supportEmail}`}
                    className="block font-mono text-sm sm:text-base text-brand-300 hover:text-brand-200 bg-navy-950/70 p-3 rounded-xl border border-white/10 select-all break-all transition-colors font-semibold"
                  >
                    {siteConfig.supportEmail}
                  </a>
                </div>
                <div className="pt-2 border-t border-white/10 text-xs text-slate-300">
                  Typical response time: 24–48 business hours
                </div>
              </div>

              {/* Card 2: Privacy & Data Inquiries */}
              <div className="flex flex-col justify-between h-full p-6 sm:p-7 rounded-2xl bg-navy-800/70 border border-white/10 space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <span className="text-xs uppercase tracking-wider text-slate-200 font-bold">
                      Privacy &amp; Data Inquiries
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    For data requests, privacy questions, or account verification:
                  </p>
                  <a
                    href={`mailto:${siteConfig.privacyEmail}`}
                    className="block font-mono text-sm sm:text-base text-brand-300 hover:text-brand-200 bg-navy-950/70 p-3 rounded-xl border border-white/10 select-all break-all transition-colors font-semibold"
                  >
                    {siteConfig.privacyEmail}
                  </a>
                </div>
                <div className="pt-2 border-t border-white/10 text-xs text-slate-300 flex items-center justify-between">
                  <span>Developer:</span>
                  <span className="font-semibold text-white">
                    {siteConfig.developerName}
                  </span>
                </div>
              </div>
            </div>

            {/* Links Footer Aligned */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-4 sm:gap-6 text-xs sm:text-sm text-slate-300">
              <Link href="/privacy" className="hover:text-white underline transition-colors">
                Privacy Policy
              </Link>
              <span className="text-slate-500">•</span>
              <Link href="/terms" className="hover:text-white underline transition-colors">
                Terms of Service
              </Link>
              <span className="text-slate-500">•</span>
              <Link href="/account-deletion" className="hover:text-white underline transition-colors">
                Account Deletion
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
