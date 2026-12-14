import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import {
  FileText,
  ShieldAlert,
  Sparkles,
  Mail,
  Calendar,
  Smartphone,
  User,
  ListOrdered,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Official Terms of Service for K Chat. Understand the terms, acceptable use, AI content disclaimers, and service guidelines.",
};

const termsTocItems = [
  { id: "section-1", num: "01", title: "Acceptance of Terms" },
  { id: "section-2", num: "02", title: "Account Responsibility" },
  { id: "section-3", num: "03", title: "User-Generated Content" },
  { id: "section-4", num: "04", title: "Acceptable Use" },
  { id: "section-5", num: "05", title: "Prohibited Misuse" },
  { id: "section-6", num: "06", title: "Messaging & Communication" },
  { id: "section-7", num: "07", title: "AI-Generated Content" },
  { id: "section-8", num: "08", title: "Scam Guard Limitations" },
  { id: "section-9", num: "09", title: "Third-Party Services" },
  { id: "section-10", num: "10", title: "Service Availability" },
  { id: "section-11", num: "11", title: "Intellectual Property" },
  { id: "section-12", num: "12", title: "Account Termination" },
  { id: "section-13", num: "13", title: "Changes to the Service" },
  { id: "section-14", num: "14", title: "Changes to Terms" },
  { id: "section-15", num: "15", title: "Limitation of Liability" },
  { id: "section-16", num: "16", title: "Contact Information" },
];

export default function TermsOfServicePage() {
  return (
    <div className="bg-white pb-16 sm:pb-20">
      {/* Editorial Hero Banner */}
      <section className="relative bg-gradient-to-b from-slate-50/90 to-white border-b border-slate-200/80 py-10 sm:py-14">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-arch-dots opacity-60 pointer-events-none"
        />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200/80 text-brand-700 text-xs font-semibold uppercase tracking-wider">
              <FileText className="w-3.5 h-3.5 text-brand-600" />
              <span>Terms &amp; Conditions</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight">
              K Chat Terms of Service
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Clear terms governing the use of {siteConfig.name}, acceptable conduct, user-triggered AI assistance disclaimers, and third-party infrastructure.
            </p>
          </div>

          {/* Metadata Pills */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs font-medium text-slate-700">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-tactile">
              <Calendar className="w-3.5 h-3.5 text-brand-600" />
              <span>Last Updated: 27 September 2026</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-tactile">
              <Smartphone className="w-3.5 h-3.5 text-brand-600" />
              <span>App: {siteConfig.name} (com.kunal.kchat)</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-tactile">
              <User className="w-3.5 h-3.5 text-brand-600" />
              <span>Developer: {siteConfig.developerName}</span>
            </span>
            <a
              href={`mailto:${siteConfig.supportEmail}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-tactile hover:border-brand-300 hover:text-brand-600 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-brand-600" />
              <span className="font-mono">{siteConfig.supportEmail}</span>
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 space-y-10 sm:space-y-12">
        {/* AI & Scam Guard Disclaimers Highlight */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-brand-50/70 border border-brand-200/80 text-xs sm:text-sm text-slate-700 space-y-1.5 shadow-tactile">
            <div className="flex items-center gap-2 text-brand-800 font-bold">
              <Sparkles className="w-4 h-4 text-brand-600" />
              <span>AI Content Advisory</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              AI-generated suggestions, summaries, and results are informational assistance only and may contain errors. You are responsible for reviewing content before sending.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200/80 text-xs sm:text-sm text-slate-700 space-y-1.5 shadow-tactile">
            <div className="flex items-center gap-2 text-amber-800 font-bold">
              <ShieldAlert className="w-4 h-4 text-amber-600" />
              <span>Scam Guard Limitation</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Scam Guard is an advisory analysis feature. It does not guarantee detection or guarantee that any message, link, or sender is safe or fraudulent.
            </p>
          </div>
        </div>

        {/* 2-Column Structured Legal Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Sticky Left Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="rounded-2xl bg-slate-50/80 border border-slate-200/90 p-5 shadow-tactile space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy-900 pb-2 border-b border-slate-200/80">
                <ListOrdered className="w-4 h-4 text-brand-600" />
                <span>Table of Contents</span>
              </div>
              <nav aria-label="Terms of Service Sections" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1">
                {termsTocItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs text-slate-600 hover:text-brand-700 hover:bg-brand-50/70 transition-colors"
                  >
                    <span className="font-mono text-[11px] font-semibold text-brand-600 w-5 shrink-0">
                      {item.num}
                    </span>
                    <span className="truncate font-medium">{item.title}</span>
                  </a>
                ))}
              </nav>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-tactile space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-navy-900">
                Related Documents
              </h3>
              <div className="flex flex-col space-y-2 text-xs font-semibold">
                <Link
                  href="/privacy"
                  className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 hover:bg-brand-50 text-slate-700 hover:text-brand-700 transition-colors"
                >
                  <span>Privacy Policy</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/account-deletion"
                  className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 hover:bg-brand-50 text-slate-700 hover:text-brand-700 transition-colors"
                >
                  <span>Account Deletion</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/support"
                  className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 hover:bg-brand-50 text-slate-700 hover:text-brand-700 transition-colors"
                >
                  <span>Support Center</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Right Column: All 16 Terms Sections */}
          <article className="lg:col-span-8 space-y-6 text-slate-600 text-sm sm:text-base leading-relaxed">
            <section
              id="section-1"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                1. Acceptance of Terms
              </h2>
              <p>
                By downloading, accessing, or using K Chat, you agree to be bound by these Terms of Service. If you do not agree to these terms, do not install or use the K Chat application.
              </p>
            </section>

            <section
              id="section-2"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                2. Account Responsibility
              </h2>
              <p>
                To use K Chat, you may authenticate through supported mechanisms such as Google Sign-In. You are responsible for maintaining the confidentiality of your credentials and account access. You agree to notify us immediately of any unauthorized use of your account.
              </p>
            </section>

            <section
              id="section-3"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                3. User-Generated Content
              </h2>
              <p>
                You retain ownership of the text messages, photos, videos, audio notes, and files you send through K Chat. You grant K Chat the technical license necessary to transmit, store, and display your content to your designated recipients to operate the service.
              </p>
              <p>
                You are solely responsible for all content you create, transmit, or share using the application.
              </p>
            </section>

            <section
              id="section-4"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                4. Acceptable Use
              </h2>
              <p>
                K Chat is intended for lawful personal and group communications. You agree to use K Chat in compliance with all applicable local, national, and international laws, regulations, and these terms.
              </p>
            </section>

            <section
              id="section-5"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                5. Prohibited Misuse
              </h2>
              <p>You agree not to engage in any of the following activities:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
                <li>Harassing, threatening, stalking, or defaming other individuals;</li>
                <li>Distributing malware, viruses, phishing payloads, or malicious links;</li>
                <li>Sending unsolicited bulk commercial messages (spam);</li>
                <li>Impersonating another person, organization, or K Chat entity;</li>
                <li>Attempting to bypass security controls, reverse-engineer, or disrupt servers;</li>
                <li>Using automated bots or scrapers without express written authorization.</li>
              </ul>
            </section>

            <section
              id="section-6"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                6. Messaging and Communication
              </h2>
              <p>
                K Chat provides direct messaging, group conversations, World Chat, and audio/video calling. Message delivery depends on active network conditions, third-party infrastructure (such as Google Firebase and ZEGOCLOUD), and recipient device availability.
              </p>
            </section>

            <section
              id="section-7"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                7. AI-Generated Content &amp; Limitations
              </h2>
              <p>
                K Chat incorporates AI features including Smart Reply, Thread Summary, Context Search, Scam Guard, and K Chat Extension.
              </p>
              <p>
                <strong className="text-navy-900">Important Notice:</strong> AI-generated outputs are informational and may contain errors, inaccuracies, or unexpected responses. AI suggestions do not replace human judgment. You are exclusively responsible for reviewing, editing, and verifying any AI-suggested text or action before relying on or sending it.
              </p>
            </section>

            <section
              id="section-8"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                8. Scam Guard Limitations
              </h2>
              <p>
                Scam Guard is an advisory feature provided to assist users in identifying common deception indicators in user-selected messages.
              </p>
              <p>
                <strong className="text-navy-900">Limitation:</strong> Scam Guard does not guarantee that analyzed content is safe, nor does it guarantee the detection of all fraudulent, phishing, or malicious communication. K Chat disclaims any liability arising from reliance on Scam Guard evaluations.
              </p>
            </section>

            <section
              id="section-9"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                9. Third-Party Services
              </h2>
              <p>K Chat integrates with third-party service providers:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
                <li>
                  <strong>Google / Firebase:</strong> Authentication, real-time database, cloud messaging, and AI logic;
                </li>
                <li>
                  <strong>Supabase:</strong> Storage of user-selected media and files;
                </li>
                <li>
                  <strong>ZEGOCLOUD:</strong> Voice and video calling infrastructure.
                </li>
              </ul>
              <p>
                Use of these features may be governed by the respective terms and privacy policies of these third parties.
              </p>
            </section>

            <section
              id="section-10"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                10. Service Availability
              </h2>
              <p>
                We strive for reliable service operations, but K Chat is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis. We do not warrant that service operations will be uninterrupted, error-free, or entirely bug-free.
              </p>
            </section>

            <section
              id="section-11"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                11. Intellectual Property
              </h2>
              <p>
                The K Chat name, brand logo, software code, design, and graphics are the intellectual property of {siteConfig.developerName} and K Chat. You may not copy, reproduce, distribute, or create derivative works without prior written consent.
              </p>
            </section>

            <section
              id="section-12"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                12. Account Termination &amp; Suspension
              </h2>
              <p>
                We reserve the right to suspend or terminate accounts that violate these Terms of Service or engage in malicious or abusive behavior. Users may also voluntarily request account deletion at any time via the{" "}
                <Link
                  href="/account-deletion"
                  className="text-brand-600 font-semibold underline hover:text-brand-700"
                >
                  Account Deletion page
                </Link>
                .
              </p>
            </section>

            <section
              id="section-13"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                13. Changes to the Service
              </h2>
              <p>
                We may introduce improvements, update features, or temporarily suspend certain functionality to conduct maintenance or comply with legal requirements.
              </p>
            </section>

            <section
              id="section-14"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                14. Changes to Terms
              </h2>
              <p>
                We may revise these Terms of Service periodically. The &ldquo;Last Updated&rdquo; date at the top of this document indicates the effective date of the latest revisions. Continued use of the application following updates constitutes acceptance of the amended terms.
              </p>
            </section>

            <section
              id="section-15"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                15. Limitation of Liability
              </h2>
              <p>
                To the maximum extent permitted by applicable law, K Chat and its developers shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of data, loss of profits, or service interruptions arising out of or related to your use of or inability to use K Chat.
              </p>
            </section>

            <section
              id="section-16"
              className="scroll-mt-24 rounded-2xl bg-slate-50/90 border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                16. Contact Information
              </h2>
              <p className="text-sm text-slate-700">
                If you have questions, inquiries, or notices regarding these Terms of Service, please contact:
              </p>
              <div className="text-sm text-slate-700 space-y-1.5">
                <p>
                  <strong>App Name:</strong> {siteConfig.name}
                </p>
                <p>
                  <strong>Developer:</strong> {siteConfig.developerName}
                </p>
                <p>
                  <strong>Contact Email:</strong>{" "}
                  <a
                    href={`mailto:${siteConfig.supportEmail}`}
                    className="inline-block px-2.5 py-0.5 rounded-md bg-white text-brand-700 border border-slate-200 font-mono text-xs font-semibold hover:border-brand-300"
                  >
                    {siteConfig.supportEmail}
                  </a>
                </p>
              </div>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
