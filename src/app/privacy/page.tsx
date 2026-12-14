import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import {
  ShieldCheck,
  Mail,
  ExternalLink,
  ArrowRight,
  Lock,
  Sparkles,
  Trash2,
  Shield,
  Calendar,
  Smartphone,
  User,
  ListOrdered,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Official Privacy Policy for K Chat. Explains how information is collected, used, processed by user-triggered AI, and protected.",
};

const tocItems = [
  { id: "section-1", num: "01", title: "Introduction" },
  { id: "section-2", num: "02", title: "Information We Collect" },
  { id: "section-3", num: "03", title: "How We Use Information" },
  { id: "section-4", num: "04", title: "AI Features" },
  { id: "section-5", num: "05", title: "AI Service Provider" },
  { id: "section-6", num: "06", title: "Third-Party Services" },
  { id: "section-7", num: "07", title: "Information Sharing" },
  { id: "section-8", num: "08", title: "User-Controlled Content" },
  { id: "section-9", num: "09", title: "Data Security" },
  { id: "section-10", num: "10", title: "Data Retention" },
  { id: "section-11", num: "11", title: "Account & Data Deletion" },
  { id: "section-12", num: "12", title: "Children's Privacy" },
  { id: "section-13", num: "13", title: "Camera & Microphone" },
  { id: "section-14", num: "14", title: "File & Media Access" },
  { id: "section-15", num: "15", title: "Notifications" },
  { id: "section-16", num: "16", title: "Changes to Policy" },
  { id: "section-17", num: "17", title: "Privacy Contact" },
  { id: "section-18", num: "18", title: "Third-Party Policies" },
];

export default function PrivacyPolicyPage() {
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
              <ShieldCheck className="w-3.5 h-3.5 text-brand-600" />
              <span>Official Privacy Policy</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight">
              Privacy Policy
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Clear, transparent documentation explaining how {siteConfig.name} collects, uses, processes with user-triggered AI, and protects your information.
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
              href={`mailto:${siteConfig.privacyEmail}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-tactile hover:border-brand-300 hover:text-brand-600 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-brand-600" />
              <span className="font-mono">{siteConfig.privacyEmail}</span>
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 space-y-10 sm:space-y-12">
        {/* Privacy at a Glance Summary Grid */}
        <section aria-label="Privacy at a Glance" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-brand-50/70 border border-brand-200/80 space-y-2 shadow-tactile">
            <div className="w-9 h-9 rounded-xl bg-white text-brand-600 flex items-center justify-center border border-brand-100">
              <Sparkles className="w-4 h-4" />
            </div>
            <h2 className="text-sm font-bold text-navy-900">100% User-Triggered AI</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              No continuous background conversation scanning. Content is processed only when you explicitly invoke an AI tool.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200/90 space-y-2 shadow-tactile">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100">
              <Lock className="w-4 h-4" />
            </div>
            <h2 className="text-sm font-bold text-navy-900">HTTPS/TLS Encryption</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Data transmitted between K Chat and supported backend services uses HTTPS/TLS encryption where supported.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200/90 space-y-2 shadow-tactile">
            <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center border border-brand-100">
              <Shield className="w-4 h-4" />
            </div>
            <h2 className="text-sm font-bold text-navy-900">No Data Selling</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              K Chat does not sell personal information to advertisers, data brokers, or third parties.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200/90 space-y-2 shadow-tactile flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center border border-rose-100">
                <Trash2 className="w-4 h-4" />
              </div>
              <h2 className="text-sm font-bold text-navy-900">Account Deletion Control</h2>
              <p className="text-xs text-slate-600 leading-relaxed">
                Request permanent deletion of your K Chat account and personal data anytime.
              </p>
            </div>
            <Link
              href="/account-deletion"
              className="pt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700 hover:underline"
            >
              <span>Open Deletion Portal</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        {/* 2-Column Structured Legal Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Sticky Left Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="rounded-2xl bg-slate-50/80 border border-slate-200/90 p-5 shadow-tactile space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy-900 pb-2 border-b border-slate-200/80">
                <ListOrdered className="w-4 h-4 text-brand-600" />
                <span>Table of Contents</span>
              </div>
              <nav aria-label="Privacy Policy Sections" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1">
                {tocItems.map((item) => (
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
                Related Legal &amp; Support
              </h3>
              <div className="flex flex-col space-y-2 text-xs font-semibold">
                <Link
                  href="/terms"
                  className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 hover:bg-brand-50 text-slate-700 hover:text-brand-700 transition-colors"
                >
                  <span>Terms of Service</span>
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
                  <span>Support &amp; FAQ</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Right Column: All 18 Privacy Policy Sections */}
          <article className="lg:col-span-8 space-y-6 text-slate-600 text-sm sm:text-base leading-relaxed">
            {/* Section 1 */}
            <section
              id="section-1"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                1. INTRODUCTION
              </h2>
              <p>
                K Chat (&ldquo;K Chat&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) is an AI-powered real-time communication application that provides direct messaging, group conversations, media sharing, voice and video calling, and AI-powered conversation features.
              </p>
              <p>
                This Privacy Policy explains how K Chat accesses, collects, uses, stores, and shares information when you use the K Chat application.
              </p>
            </section>

            {/* Section 2 */}
            <section
              id="section-2"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-4"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                2. INFORMATION WE COLLECT
              </h2>
              <p>Depending on the features you use, K Chat may process:</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80">
                  <strong className="text-navy-900 font-semibold block text-sm">
                    Account Information:
                  </strong>
                  <ul className="list-disc pl-5 mt-1.5 space-y-1 text-xs sm:text-sm text-slate-600">
                    <li>Name</li>
                    <li>Email address</li>
                    <li>Profile picture</li>
                    <li>Google account identifier</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80">
                  <strong className="text-navy-900 font-semibold block text-sm">
                    Profile Information:
                  </strong>
                  <ul className="list-disc pl-5 mt-1.5 space-y-1 text-xs sm:text-sm text-slate-600">
                    <li>Username</li>
                    <li>Profile picture</li>
                    <li>About/motto information</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80">
                  <strong className="text-navy-900 font-semibold block text-sm">
                    Messages and Communication Content:
                  </strong>
                  <ul className="list-disc pl-5 mt-1.5 space-y-1 text-xs sm:text-sm text-slate-600">
                    <li>Text messages</li>
                    <li>Images</li>
                    <li>Videos</li>
                    <li>Audio messages</li>
                    <li>Documents and files</li>
                    <li>Reply information</li>
                    <li>Message timestamps</li>
                    <li>Delivery and read status</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80">
                  <strong className="text-navy-900 font-semibold block text-sm">
                    Group Information:
                  </strong>
                  <ul className="list-disc pl-5 mt-1.5 space-y-1 text-xs sm:text-sm text-slate-600">
                    <li>Group name</li>
                    <li>Group image</li>
                    <li>Group membership information</li>
                    <li>Group creator information</li>
                    <li>Group messages</li>
                    <li>Group message timestamps</li>
                    <li>Group online/read status information</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80">
                  <strong className="text-navy-900 font-semibold block text-sm">
                    Media and Files:
                  </strong>
                  <ul className="list-disc pl-5 mt-1.5 space-y-1 text-xs sm:text-sm text-slate-600">
                    <li>Photos</li>
                    <li>Videos</li>
                    <li>Audio recordings</li>
                    <li>Documents and files</li>
                    <li>Camera content when used</li>
                    <li>Microphone input when used for supported features</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80">
                  <strong className="text-navy-900 font-semibold block text-sm">
                    Presence:
                  </strong>
                  <ul className="list-disc pl-5 mt-1.5 space-y-1 text-xs sm:text-sm text-slate-600">
                    <li>Online status</li>
                    <li>Last-seen information</li>
                    <li>Message delivery status</li>
                    <li>Message read status</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 3 */}
            <section
              id="section-3"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                3. HOW WE USE INFORMATION
              </h2>
              <p>K Chat uses information to:</p>
              <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
                <li>Provide authentication and login</li>
                <li>Provide real-time messaging</li>
                <li>Deliver messages and notifications</li>
                <li>Display user profiles</li>
                <li>Provide direct and group conversations</li>
                <li>Upload and display user-selected media and files</li>
                <li>Provide voice and video calling</li>
                <li>Display online and last-seen status</li>
                <li>Provide delivery and read receipts</li>
                <li>Provide saved-message functionality</li>
                <li>Provide AI-powered communication features</li>
                <li>Detect potential scam indicators when Scam Guard is explicitly used</li>
                <li>Maintain and secure the application</li>
              </ul>
            </section>

            {/* Section 4 */}
            <section
              id="section-4"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                4. AI FEATURES
              </h2>
              <p>K Chat provides:</p>
              <ul className="list-disc pl-5 space-y-1 text-slate-600">
                <li>Smart Reply</li>
                <li>Thread Summary</li>
                <li>Context Search</li>
                <li>Scam Guard</li>
                <li>K Chat Extension</li>
              </ul>
              <p className="font-medium text-navy-900">
                AI features are user-triggered.
              </p>
              <p>
                K Chat does not continuously scan conversations in the background for AI analysis.
              </p>
              <p>
                When an AI feature is explicitly used, relevant content selected or provided by the user may be processed to generate the requested result.
              </p>
              <p className="text-slate-500 italic text-xs sm:text-sm bg-slate-50 p-3 rounded-xl border border-slate-200/70">
                AI-generated results may not always be accurate.
              </p>
            </section>

            {/* Section 5 */}
            <section
              id="section-5"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                5. AI SERVICE PROVIDER
              </h2>
              <p>
                K Chat uses Firebase AI Logic with Google&apos;s Gemini Developer API for AI-powered features.
              </p>
              <p>
                When an AI feature is used, relevant content and instructions required to generate the requested result may be transmitted through Firebase AI Logic to the selected Gemini service.
              </p>
            </section>

            {/* Section 6 */}
            <section
              id="section-6"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-4"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                6. THIRD-PARTY SERVICES
              </h2>
              <p>K Chat uses third-party services including:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
                <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80 space-y-1">
                  <strong className="text-navy-900 block">Google / Firebase:</strong>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Used for authentication, real-time database, notifications, and Firebase AI Logic.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80 space-y-1">
                  <strong className="text-navy-900 block">Google Sign-In:</strong>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Used for account authentication and may provide name, email address, profile picture, and account identifier.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80 space-y-1">
                  <strong className="text-navy-900 block">Supabase:</strong>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Used for storage of user-selected media and files.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80 space-y-1">
                  <strong className="text-navy-900 block">ZEGOCLOUD:</strong>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Used for supported voice and video calling functionality.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 7 */}
            <section
              id="section-7"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                7. INFORMATION SHARING
              </h2>
              <p>K Chat does not sell personal information.</p>
              <p>
                Information may be transmitted to service providers when necessary to provide requested functionality.
              </p>
              <p>
                K Chat may also disclose information when required by applicable law or legal process.
              </p>
            </section>

            {/* Section 8 */}
            <section
              id="section-8"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                8. USER-CONTROLLED CONTENT
              </h2>
              <p>
                Messages, profile information, media, files, and other content voluntarily provided may be visible to other users according to the application&apos;s functionality.
              </p>
            </section>

            {/* Section 9 */}
            <section
              id="section-9"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                9. DATA SECURITY
              </h2>
              <p>
                K Chat uses reasonable technical and organizational measures designed to protect user information.
              </p>
              <p>
                Data transmitted between the application and supported services is intended to use secure communication mechanisms such as HTTPS/TLS where supported.
              </p>
              <p className="text-slate-500 italic text-xs sm:text-sm">
                No internet-based service can guarantee absolute security.
              </p>
            </section>

            {/* Section 10 */}
            <section
              id="section-10"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                10. DATA RETENTION
              </h2>
              <p>
                K Chat retains information for as long as reasonably necessary to provide functionality and maintain accounts and communication history.
              </p>
              <p>
                AI results generated during an AI operation are designed to be temporary and are not intentionally stored as permanent K Chat conversation messages unless the user separately chooses to save or send content through normal application functionality.
              </p>
            </section>

            {/* Section 11 */}
            <section
              id="section-11"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                11. ACCOUNT AND DATA DELETION
              </h2>
              <p>
                Users may request deletion of their K Chat account and associated personal information.
              </p>
              <p>
                Deletion requests may be subject to technical limitations, legal requirements, legitimate security requirements, and information that must be retained where required by law.
              </p>
              <p>
                Users may use the{" "}
                <Link
                  href="/account-deletion"
                  className="text-brand-600 font-semibold underline hover:text-brand-700"
                >
                  Account Deletion page
                </Link>{" "}
                or contact the privacy contact listed by K Chat.
              </p>
            </section>

            {/* Section 12 */}
            <section
              id="section-12"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                12. CHILDREN&apos;S PRIVACY
              </h2>
              <p>K Chat is not specifically directed toward children.</p>
              <p>
                K Chat does not knowingly collect personal information from children in violation of applicable laws.
              </p>
            </section>

            {/* Section 13 */}
            <section
              id="section-13"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                13. CAMERA AND MICROPHONE
              </h2>
              <p>Camera access may be used for:</p>
              <ul className="list-disc pl-5 space-y-1 text-slate-600">
                <li>Profile pictures</li>
                <li>Photos</li>
                <li>Videos</li>
                <li>Other user-requested camera functionality</li>
              </ul>
              <p className="pt-2">Microphone access may be used for:</p>
              <ul className="list-disc pl-5 space-y-1 text-slate-600">
                <li>Audio messages</li>
                <li>Voice calls</li>
                <li>Video calls</li>
              </ul>
              <p className="pt-2 text-slate-600">
                K Chat does not intentionally use the camera or microphone for continuous background recording.
              </p>
            </section>

            {/* Section 14 */}
            <section
              id="section-14"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                14. FILE AND MEDIA ACCESS
              </h2>
              <p>
                K Chat accesses files and media when users voluntarily select or capture content for use within K Chat.
              </p>
            </section>

            {/* Section 15 */}
            <section
              id="section-15"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                15. NOTIFICATIONS
              </h2>
              <p>K Chat may use push notifications for:</p>
              <ul className="list-disc pl-5 space-y-1 text-slate-600">
                <li>New messages</li>
                <li>Media messages</li>
                <li>Calls</li>
                <li>Other relevant communication events</li>
              </ul>
            </section>

            {/* Section 16 */}
            <section
              id="section-16"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                16. CHANGES TO THIS PRIVACY POLICY
              </h2>
              <p>K Chat may update this Privacy Policy from time to time.</p>
              <p>
                The Last Updated date indicates the most recent update.
              </p>
            </section>

            {/* Section 17 */}
            <section
              id="section-17"
              className="scroll-mt-24 rounded-2xl bg-slate-50/90 border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                17. PRIVACY CONTACT
              </h2>
              <div className="text-sm text-slate-700 space-y-1.5">
                <p>
                  <strong>App Name:</strong> {siteConfig.name}
                </p>
                <p>
                  <strong>Developer:</strong> {siteConfig.developerName}
                </p>
                <p>
                  <strong>Privacy Contact Email:</strong>{" "}
                  <a
                    href={`mailto:${siteConfig.privacyEmail}`}
                    className="inline-block px-2.5 py-0.5 rounded-md bg-white text-brand-700 border border-slate-200 font-mono text-xs font-semibold hover:border-brand-300"
                  >
                    {siteConfig.privacyEmail}
                  </a>
                </p>
              </div>
            </section>

            {/* Section 18 */}
            <section
              id="section-18"
              className="scroll-mt-24 rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile space-y-3"
            >
              <h2 className="text-lg sm:text-xl font-bold text-navy-900">
                18. THIRD-PARTY PRIVACY POLICIES
              </h2>
              <p className="text-sm text-slate-600">
                For more information regarding third-party service providers used by K Chat, refer to their respective privacy statements:
              </p>
              <ul className="space-y-2.5 text-sm pt-1">
                <li>
                  <a
                    href={siteConfig.thirdPartyLinks.googlePrivacy}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-brand-600 font-medium hover:underline"
                  >
                    <span>Google Privacy Policy</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.thirdPartyLinks.supabasePrivacy}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-brand-600 font-medium hover:underline"
                  >
                    <span>Supabase Privacy Policy</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.thirdPartyLinks.zegoPrivacy}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-brand-600 font-medium hover:underline"
                  >
                    <span>ZEGOCLOUD Privacy Policy</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </li>
              </ul>
            </section>

            {/* Bottom Direct Privacy Contact CTA */}
            <div className="rounded-3xl bg-navy-900 text-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 shadow-lg">
              <div className="space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-300">
                  Questions or Account Requests?
                </span>
                <h3 className="text-lg sm:text-xl font-bold">
                  Direct Privacy Contact
                </h3>
                <p className="text-xs sm:text-sm text-slate-300">
                  Email{" "}
                  <a
                    href={`mailto:${siteConfig.privacyEmail}`}
                    className="font-mono text-white underline hover:text-brand-300"
                  >
                    {siteConfig.privacyEmail}
                  </a>{" "}
                  or manage account removal online.
                </p>
              </div>
              <Link
                href="/account-deletion"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-navy-900 hover:bg-brand-50 transition-colors shrink-0"
              >
                <span>Account Deletion Page</span>
                <ArrowRight className="w-4 h-4 text-brand-600" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
