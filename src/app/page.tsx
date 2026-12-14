import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import PhoneMockup from "@/components/PhoneMockup";
import LiveAiDemo from "@/components/LiveAiDemo";
import Reveal from "@/components/Reveal";
import {
  Sparkles,
  ArrowRight,
  ShieldAlert,
  Search,
  FileText,
  MessageSquare,
  Users,
  Globe2,
  PhoneCall,
  Video,
  Mic,
  FileCheck,
  CheckCheck,
  Radio,
  Layers,
  ArrowDownToLine,
  ArrowRightCircle,
  CopyCheck,
  Lock,
  ShieldCheck,
  ArrowDown,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-16 sm:gap-20 lg:gap-24 pb-16 overflow-x-clip">
      {/* ========================================================================= */}
      {/* 1. FLAGSHIP LIGHT-FIRST HERO SECTION */}
      {/* ========================================================================= */}
      <section className="relative bg-gradient-to-b from-white via-slate-50/70 to-white pt-8 sm:pt-12 lg:pt-14 pb-4">
        {/* Ultra-subtle architectural grid canvas */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-arch-grid [mask-image:linear-gradient(to_bottom,white_65%,transparent)] pointer-events-none"
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Column: Hero Copy */}
            <div className="lg:col-span-7 flex flex-col items-start space-y-5 sm:space-y-6 text-left animate-fade-up">
              {/* Live Product Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200/80 text-brand-700 text-[11px] sm:text-xs font-bold tracking-wider uppercase shadow-tactile">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>LIVE ON GOOGLE PLAY • BY KAVTORS</span>
              </div>

              {/* Bold Editorial Headline + Capability Strip */}
              <div className="space-y-3">
                <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-navy-900 tracking-tight leading-[1.08]">
                  {siteConfig.name}
                  <span className="block mt-1.5 text-brand-600 font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15]">
                    {siteConfig.tagline}
                  </span>
                </h1>

                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 pt-1">
                  Direct &amp; Group • Voice &amp; Video • User-Controlled AI • Extension
                </p>
              </div>

              {/* Secondary Description */}
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl font-normal">
                {siteConfig.description}
              </p>

              {/* Dual Pill CTAs */}
              <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
                <Link
                  href={siteConfig.googlePlayUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-navy-900 px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-navy-900/15 hover:bg-brand-600 hover:-translate-y-0.5 active:translate-y-0 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
                >
                  <ArrowDownToLine className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Download on Google Play</span>
                </Link>

                <a
                  href="#live-demo"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white border border-slate-300 px-6 py-3.5 text-sm sm:text-base font-semibold text-navy-900 hover:border-navy-900 hover:bg-slate-50 shadow-tactile transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
                >
                  <span>Try Live AI Preview</span>
                  <ArrowDown className="w-4 h-4 text-brand-600" />
                </a>
              </div>

              {/* Trust Strip */}
              <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500 font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Zero background chat scanning</span>
                </span>
                <span className="hidden sm:inline text-slate-300">•</span>
                <span>100% user-triggered AI</span>
                <span className="hidden sm:inline text-slate-300">•</span>
                <span>Free on Android</span>
              </div>
            </div>

            {/* Right Column: Dynamic Phone Showcase with Floating Crisp-White Cards */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
              {/* Soft radial blue tint strictly behind phone mockup */}
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
              >
                <div className="w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-brand-100/55 blur-3xl" />
              </div>

              <div className="relative w-full max-w-[300px] sm:max-w-[320px] flex flex-col items-center">
                <PhoneMockup
                  src="/images/ChattingScreen.jpg"
                  alt="K Chat Live Chat Interface"
                  priority
                  caption="K Chat Real-Time Chat & AI Actions"
                  maxWidthClassName="max-w-[270px] sm:max-w-[295px]"
                />

                {/* Desktop/Tablet Floating Card 1 (Top-Left) */}
                <div className="hidden md:flex items-center gap-2.5 absolute -left-10 lg:-left-12 top-16 z-30 bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-2xl px-3.5 py-2.5 shadow-lg animate-float max-w-[215px]">
                  <div className="w-8 h-8 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-navy-900 block leading-tight">
                      Smart Reply Ready
                    </span>
                    <span className="text-[11px] text-slate-500 block leading-tight mt-0.5">
                      Drafts generated on demand
                    </span>
                  </div>
                </div>

                {/* Desktop/Tablet Floating Card 2 (Bottom-Right) */}
                <div className="hidden md:flex items-center gap-2.5 absolute -right-6 lg:-right-10 bottom-20 z-30 bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-2xl px-3.5 py-2.5 shadow-lg animate-float-delayed max-w-[215px]">
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-navy-900 block leading-tight">
                      User-Controlled AI
                    </span>
                    <span className="text-[11px] text-slate-500 block leading-tight mt-0.5">
                      Zero background scanning
                    </span>
                  </div>
                </div>

                {/* Clean Mobile Stacked Cards (visible < md) */}
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full md:hidden">
                  <div className="bg-white/95 border border-slate-200/90 rounded-2xl p-3 shadow-tactile flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-navy-900 block leading-tight">
                        Smart Reply Ready
                      </span>
                      <span className="text-[11px] text-slate-500 block leading-tight mt-0.5">
                        Drafts on demand
                      </span>
                    </div>
                  </div>
                  <div className="bg-white/95 border border-slate-200/90 rounded-2xl p-3 shadow-tactile flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-navy-900 block leading-tight">
                        User-Controlled AI
                      </span>
                      <span className="text-[11px] text-slate-500 block leading-tight mt-0.5">
                        Zero background scan
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. ARCHITECTURAL PRINCIPLE SECTION (Deep Navy Contrast Band) */}
      {/* ========================================================================= */}
      <section id="why-kchat" className="scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-3xl bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 text-white p-8 sm:p-12 lg:p-14 shadow-xl border border-navy-800">
              <div className="max-w-3xl space-y-4">
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-300">
                  Architectural Principle
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
                  Designed to make conversations smarter, more meaningful, and secure.
                </h2>
                <p className="text-slate-300 text-base sm:text-lg leading-relaxed pt-1">
                  Traditional messaging apps either distract with bloated feeds or stay completely passive. K Chat introduces intentional intelligence: modern real-time messaging paired with AI tools that run only when you ask them to, giving you instant clarity without compromising privacy.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-white/10">
                <div className="space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-brand-500/20 text-brand-300 flex items-center justify-center font-bold text-sm border border-brand-400/20">
                    01
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    Full-Fledged Messaging
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Instant direct chats, group conversations, World Chat, and voice/video calling.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-brand-500/20 text-brand-300 flex items-center justify-center font-bold text-sm border border-brand-400/20">
                    02
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    Intentional AI
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Summarize lengthy discussions, compose contextual replies, and inspect suspicious links on demand.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-brand-500/20 text-brand-300 flex items-center justify-center font-bold text-sm border border-brand-400/20">
                    03
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    User-Controlled AI
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    AI tools run when you choose to use them. K Chat does not continuously scan conversations in the background for AI analysis.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. INTERACTIVE CLIENT-SIDE LIVE AI PREVIEW */}
      {/* ========================================================================= */}
      <Reveal>
        <LiveAiDemo />
      </Reveal>

      {/* ========================================================================= */}
      {/* 4. AI SECTION — THE MAIN USP (4 Major Feature Cards) */}
      {/* ========================================================================= */}
      <section className="scroll-mt-24 bg-slate-50/70 border-y border-slate-200/70 py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Section Header */}
          <Reveal>
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-50 border border-brand-200/80 text-brand-700 text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-brand-600" />
                <span>Core Innovation</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight">
                More Than a Chat App
              </h2>
              <p className="text-base sm:text-xl text-slate-600">
                Intelligent tools that help you understand, respond to, and manage conversations.
              </p>
            </div>
          </Reveal>

          {/* 4 Major Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {/* Card 1: SMART REPLY */}
            <Reveal delayMs={40}>
              <div className="group h-full rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile hover:-translate-y-1 hover:shadow-tactile-hover hover:border-brand-200 transition-all flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center border border-brand-100">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-brand-600 uppercase tracking-wider">
                      Context-Aware Responses
                    </span>
                    <h3 className="text-2xl font-bold text-navy-900 mt-1">
                      Smart Reply
                    </h3>
                  </div>
                  <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                    Generate natural replies based on conversation context, tone, sentiment, intent, and urgency.
                  </p>

                  <ul className="space-y-2.5 pt-2 text-sm text-slate-700">
                    <li className="flex items-center gap-2.5">
                      <CheckCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>
                        <strong>User-triggered:</strong> Only activated when you request suggestions
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>
                        <strong>Review before sending:</strong> Edit or discard any suggested draft
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>
                        <strong>Natural suggestions:</strong> Matches conversation mood and tone
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>
                        <strong>Scoped context:</strong> Works strictly with selected conversation content
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Screenshot Preview */}
                <div className="mt-6 pt-6 border-t border-slate-100 flex justify-center">
                  <div className="relative w-full max-w-[240px] rounded-2xl overflow-hidden shadow-md border border-slate-200 group-hover:scale-[1.02] transition-transform">
                    <Image
                      src="/images/SmartReplyUI.jpg"
                      alt="K Chat Smart Reply Interface"
                      width={400}
                      height={800}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Card 2: THREAD SUMMARY */}
            <Reveal delayMs={100}>
              <div className="group h-full rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile hover:-translate-y-1 hover:shadow-tactile-hover hover:border-brand-200 transition-all flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider">
                      Instant Condensation
                    </span>
                    <h3 className="text-2xl font-bold text-navy-900 mt-1">
                      Thread Summary
                    </h3>
                  </div>
                  <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                    Turn long conversations into key points, decisions, action items, deadlines, and important details.
                  </p>

                  <ul className="space-y-2.5 pt-2 text-sm text-slate-700">
                    <li className="flex items-center gap-2.5">
                      <CheckCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>
                        <strong>Structured takeaways:</strong> Key points grouped cleanly
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>
                        <strong>Decision &amp; deadline tracking:</strong> Highlight critical commitments
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>
                        <strong>Fast catch-up:</strong> Review dozens of messages in seconds
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>
                        <strong>Zero clutter:</strong> Ephemeral output designed for quick reading
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Screenshot Preview */}
                <div className="mt-6 pt-6 border-t border-slate-100 flex justify-center">
                  <div className="relative w-full max-w-[240px] rounded-2xl overflow-hidden shadow-md border border-slate-200 group-hover:scale-[1.02] transition-transform">
                    <Image
                      src="/images/ThreadSummaryUI.jpg"
                      alt="K Chat Thread Summary Interface"
                      width={400}
                      height={800}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Card 3: CONTEXT SEARCH */}
            <Reveal delayMs={40}>
              <div className="group h-full rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile hover:-translate-y-1 hover:shadow-tactile-hover hover:border-brand-200 transition-all flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-50 text-cyan-600 flex items-center justify-center border border-cyan-100">
                    <Search className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-cyan-600 uppercase tracking-wider">
                      Natural Language Retrieval
                    </span>
                    <h3 className="text-2xl font-bold text-navy-900 mt-1">
                      Context Search
                    </h3>
                  </div>
                  <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                    Search conversations using natural language and quickly find the messages that contain the information you need.
                  </p>

                  <ul className="space-y-2.5 pt-2 text-sm text-slate-700">
                    <li className="flex items-center gap-2.5">
                      <CheckCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>
                        <strong>Semantic matching:</strong> Search by meaning, not just exact keywords
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>
                        <strong>Conversational queries:</strong> Ask questions like &ldquo;where did we agree to meet?&rdquo;
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>
                        <strong>Jump to original context:</strong> Directly locate the target message
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>
                        <strong>Fast &amp; targeted:</strong> Operates strictly over chosen chat logs
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Screenshot Preview */}
                <div className="mt-6 pt-6 border-t border-slate-100 flex justify-center">
                  <div className="relative w-full max-w-[240px] rounded-2xl overflow-hidden shadow-md border border-slate-200 group-hover:scale-[1.02] transition-transform">
                    <Image
                      src="/images/ContextSearchResultUI.jpg"
                      alt="K Chat Context Search Results Interface"
                      width={400}
                      height={800}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Card 4: SCAM GUARD */}
            <Reveal delayMs={100}>
              <div className="group h-full rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-tactile hover:-translate-y-1 hover:shadow-tactile-hover hover:border-brand-200 transition-all flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-100">
                    <ShieldAlert className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-amber-600 uppercase tracking-wider">
                      Threat &amp; Deception Analysis
                    </span>
                    <h3 className="text-2xl font-bold text-navy-900 mt-1">
                      Scam Guard
                    </h3>
                  </div>
                  <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                    Analyze selected messages for phishing, fraud, impersonation, suspicious links, and other scam indicators.
                  </p>

                  <ul className="space-y-2.5 pt-2 text-sm text-slate-700">
                    <li className="flex items-center gap-2.5">
                      <CheckCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>
                        <strong>Selected message scanning:</strong> Inspects content you submit
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>
                        <strong>Phishing &amp; link alerts:</strong> Flags deceptive domains and urgency tricks
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>
                        <strong>Clear advisory:</strong> Explains why a message looks suspicious
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCheck className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>
                        <strong>Assistance disclaimer:</strong> Does not guarantee detection or 100% protection
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Screenshot Preview */}
                <div className="mt-6 pt-6 border-t border-slate-100 flex justify-center">
                  <div className="relative w-full max-w-[240px] rounded-2xl overflow-hidden shadow-md border border-slate-200 group-hover:scale-[1.02] transition-transform">
                    <Image
                      src="/images/ScamGuardUI.jpg"
                      alt="K Chat Scam Guard Interface"
                      width={400}
                      height={800}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Deep-dive Link */}
          <div className="text-center pt-2">
            <Link
              href="/ai"
              className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-5 py-2.5 text-brand-600 font-semibold text-sm sm:text-base hover:border-brand-300 hover:bg-brand-50/50 shadow-tactile transition-all"
            >
              <span>Explore full K Chat AI details &amp; architecture</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. K CHAT EXTENSION SECTION */}
      {/* ========================================================================= */}
      <section className="scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-3xl bg-navy-900 text-white p-8 sm:p-12 lg:p-14 border border-navy-800 shadow-xl overflow-hidden relative">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                {/* Text & Workflow */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 text-brand-300 text-xs font-semibold uppercase tracking-wider border border-brand-400/20">
                    <Layers className="w-3.5 h-3.5" />
                    <span>K Chat Extension</span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                    AI Beyond Your Chat
                  </h2>

                  <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                    K Chat Extension lets you bring K Chat&apos;s AI capabilities to messages and screenshots from other applications.
                  </p>

                  {/* What user can provide */}
                  <div className="pt-2">
                    <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3">
                      Content you can provide:
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="p-3.5 rounded-xl bg-navy-800/80 border border-white/10 text-sm">
                        <span className="block font-semibold text-white">
                          Pasted Messages
                        </span>
                        <span className="text-xs text-slate-300">
                          Copied text from any app
                        </span>
                      </div>
                      <div className="p-3.5 rounded-xl bg-navy-800/80 border border-white/10 text-sm">
                        <span className="block font-semibold text-white">
                          Imported Text
                        </span>
                        <span className="text-xs text-slate-300">
                          Notes or external snippets
                        </span>
                      </div>
                      <div className="p-3.5 rounded-xl bg-navy-800/80 border border-white/10 text-sm">
                        <span className="block font-semibold text-white">
                          Screenshots
                        </span>
                        <span className="text-xs text-slate-300">
                          Images of external chats
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Workflow Steps */}
                  <div className="pt-2 space-y-3">
                    <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                      How it works:
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                      <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                        <span className="text-xs font-bold text-brand-300 block mb-1">
                          Step 1
                        </span>
                        <span className="text-xs font-medium text-slate-100">
                          Paste or capture
                        </span>
                      </div>
                      <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                        <span className="text-xs font-bold text-brand-300 block mb-1">
                          Step 2
                        </span>
                        <span className="text-xs font-medium text-slate-100">
                          Choose AI feature
                        </span>
                      </div>
                      <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                        <span className="text-xs font-bold text-brand-300 block mb-1">
                          Step 3
                        </span>
                        <span className="text-xs font-medium text-slate-100">
                          Analyze
                        </span>
                      </div>
                      <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                        <span className="text-xs font-bold text-brand-300 block mb-1">
                          Step 4
                        </span>
                        <span className="text-xs font-medium text-slate-100">
                          Review result
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Explicit Transparency Notice */}
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-300 leading-relaxed">
                    <strong className="text-white block mb-1">
                      Important Transparency:
                    </strong>
                    K Chat does not directly read other apps automatically. You maintain full control by explicitly pasting text or selecting screenshots to share with K Chat Extension.
                  </div>
                </div>

                {/* Extension Visual Showcase */}
                <div className="lg:col-span-5 flex justify-center items-center">
                  <div className="relative w-full max-w-[280px] sm:max-w-[310px]">
                    <PhoneMockup
                      src="/images/KChatExtensionUI.jpg"
                      alt="K Chat Extension Interface"
                      caption="K Chat Extension: AI on external content"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. COMMUNICATION FEATURES SECTION */}
      {/* ========================================================================= */}
      <section className="scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Section Header */}
          <Reveal>
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 border border-slate-200/80 text-slate-700 text-xs font-semibold uppercase tracking-wider">
                <MessageSquare className="w-3.5 h-3.5 text-brand-600" />
                <span>Full Communication Suite</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy-900 tracking-tight">
                Everything You Need to Communicate
              </h2>
              <p className="text-base sm:text-lg text-slate-600">
                A comprehensive real-time chat platform engineered for speed, clarity, and dependable connectivity.
              </p>
            </div>
          </Reveal>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Direct Messaging */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-tactile hover:-translate-y-1 hover:border-brand-200 hover:shadow-tactile-hover transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-navy-900">
                Real-Time Direct Messaging
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Instant one-on-one text chats with real-time delivery and responsive conversation feeds.
              </p>
            </div>

            {/* Group Conversations */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-tactile hover:-translate-y-1 hover:border-brand-200 hover:shadow-tactile-hover transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-navy-900">
                Group Conversations
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Collaborate with friends and teams with custom group names, icons, and member controls.
              </p>
            </div>

            {/* World Chat */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-tactile hover:-translate-y-1 hover:border-brand-200 hover:shadow-tactile-hover transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                <Globe2 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-navy-900">World Chat</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Discover and connect with the broader K Chat global public community in open discussions.
              </p>
            </div>

            {/* Voice Calling */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-tactile hover:-translate-y-1 hover:border-brand-200 hover:shadow-tactile-hover transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                <PhoneCall className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-navy-900">Voice Calling</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Direct peer-to-peer audio calls powered by ZEGOCLOUD infrastructure for low-latency voice.
              </p>
            </div>

            {/* Video Calling */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-tactile hover:-translate-y-1 hover:border-brand-200 hover:shadow-tactile-hover transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                <Video className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-navy-900">Video Calling</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Seamless real-time video calls with crisp video streams and reliable peer connectivity.
              </p>
            </div>

            {/* Media Sharing: Image & Video */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-tactile hover:-translate-y-1 hover:border-brand-200 hover:shadow-tactile-hover transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                <CopyCheck className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-navy-900">
                Image &amp; Video Sharing
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Send photos and video clips with support for multiple media selection at once.
              </p>
            </div>

            {/* Audio Messages */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-tactile hover:-translate-y-1 hover:border-brand-200 hover:shadow-tactile-hover transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                <Mic className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-navy-900">Audio Messages</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Record and exchange voice notes quickly when typing isn&apos;t convenient.
              </p>
            </div>

            {/* Documents & Files */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-tactile hover:-translate-y-1 hover:border-brand-200 hover:shadow-tactile-hover transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                <FileCheck className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-navy-900">
                Documents and Files
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Share PDFs, spreadsheets, and files directly within any direct or group conversation.
              </p>
            </div>

            {/* Message Replies */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-tactile hover:-translate-y-1 hover:border-brand-200 hover:shadow-tactile-hover transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                <ArrowRightCircle className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-navy-900">
                Message Replies
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Quote and reply directly to specific messages to maintain clear context in busy chats.
              </p>
            </div>

            {/* Saved Messages */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-tactile hover:-translate-y-1 hover:border-brand-200 hover:shadow-tactile-hover transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-navy-900">Saved Messages</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Bookmark important notes, reminders, or crucial files into your private personal space.
              </p>
            </div>

            {/* Read & Delivery Receipts */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-tactile hover:-translate-y-1 hover:border-brand-200 hover:shadow-tactile-hover transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                <CheckCheck className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-navy-900">
                Read &amp; Delivery Receipts
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Clear visual indicators for when messages are sent, received, and read by your recipients.
              </p>
            </div>

            {/* Presence & Notifications */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-tactile hover:-translate-y-1 hover:border-brand-200 hover:shadow-tactile-hover transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                <Radio className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-navy-900">
                Presence &amp; Notifications
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Real-time online status, last-seen timestamps, and instant Firebase push notifications.
              </p>
            </div>
          </div>

          <div className="text-center pt-2">
            <Link
              href="/features"
              className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-5 py-2.5 text-brand-600 font-semibold text-sm sm:text-base hover:border-brand-300 hover:bg-brand-50/50 shadow-tactile transition-all"
            >
              <span>View full feature list and details</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. PRIVACY SECTION */}
      {/* ========================================================================= */}
      <section className="scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-3xl bg-slate-50/80 border border-slate-200/90 p-8 sm:p-12 shadow-tactile">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/70 text-emerald-700 text-xs font-semibold uppercase tracking-wider">
                    <Lock className="w-3.5 h-3.5" />
                    <span>Privacy-Conscious Architecture</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-900 tracking-tight">
                    Privacy-Conscious AI
                  </h2>

                  <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium">
                    K Chat&apos;s AI features are user-triggered. K Chat does not continuously scan conversations in the background for AI analysis.
                  </p>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    Relevant content is processed only when you explicitly invoke an AI feature (such as Smart Reply, Thread Summary, Context Search, or Scam Guard). Once the requested result is generated, the output is temporary and not intentionally stored as a permanent conversation message unless you choose to send or save it.
                  </p>

                  <div className="pt-2">
                    <Link
                      href="/privacy"
                      className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-300 hover:border-navy-900 px-5 py-2.5 text-sm font-semibold text-navy-900 shadow-tactile transition-all"
                    >
                      <span>Read Privacy Policy</span>
                      <ArrowRight className="w-4 h-4 text-brand-600" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-200/90 shadow-tactile space-y-3 text-xs text-slate-600">
                  <h3 className="font-bold text-navy-900 text-sm">
                    Key Privacy Guarantees
                  </h3>
                  <div className="space-y-2.5">
                    <div className="flex items-start gap-2">
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span>100% user-directed activation</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span>No automated background conversation analysis</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span>Secure transmission via HTTPS/TLS</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span>Firebase AI Logic &amp; Google Gemini Developer API</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. BOTTOM CTA SECTION (Deep Navy Contrast Band) */}
      {/* ========================================================================= */}
      <section>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-navy-900 text-white p-8 sm:p-12 lg:p-14 text-center space-y-6 shadow-xl border border-navy-800 relative overflow-hidden">
            <div className="max-w-2xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
                Experience Smarter Conversations with K Chat
              </h2>
              <p className="text-slate-300 text-sm sm:text-base">
                Download the official Android app and explore user-triggered intelligence designed for everyday communication.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                href={siteConfig.googlePlayUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm sm:text-base font-semibold text-navy-900 hover:bg-brand-50 transition-all shadow-sm hover:-translate-y-0.5"
              >
                <ArrowDownToLine className="w-5 h-5 text-brand-600" />
                <span>Download on Google Play</span>
              </Link>
              <Link
                href="/features"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-white/15 transition-all"
              >
                <span>View All Features</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
