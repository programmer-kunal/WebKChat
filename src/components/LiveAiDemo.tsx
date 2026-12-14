"use client";

import { useState } from "react";
import {
  Sparkles,
  FileText,
  Search,
  ShieldAlert,
  Phone,
  Video,
  CheckCheck,
  Send,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Lock,
} from "lucide-react";

type DemoMode = "smart-reply" | "thread-summary" | "context-search" | "scam-guard";

interface ChatMessage {
  id: string;
  sender: "contact" | "me";
  author: string;
  text: string;
  time: string;
}

const SMART_REPLY_MESSAGES: ChatMessage[] = [
  {
    id: "sr-1",
    sender: "contact",
    author: "Aarav",
    text: "Hey! The client asked if we can move today's prototype review to 4:30 PM instead of 3:00 PM.",
    time: "2:14 PM",
  },
  {
    id: "sr-2",
    sender: "me",
    author: "You",
    text: "Thanks for checking! Let me look at my afternoon schedule and get back to you in a minute.",
    time: "2:15 PM",
  },
  {
    id: "sr-3",
    sender: "contact",
    author: "Aarav",
    text: "Sure thing. Also let me know if you want Priya from design to join the call.",
    time: "2:16 PM",
  },
];

const SMART_REPLY_SUGGESTIONS = [
  {
    tone: "Confirm & Coordinate",
    text: "4:30 PM works great for me! Yes, please invite Priya too so we can finalize the UI flow together.",
  },
  {
    tone: "Quick & Direct",
    text: "Count me in for 4:30 PM. Adding Priya to the invite sounds good.",
  },
  {
    tone: "Alternative Time",
    text: "I have a quick conflict until 4:45 PM — could we start at 5:00 PM? Definitely loop Priya in.",
  },
];

const SUMMARY_THREADS = {
  launch: {
    label: "Product Release Chat",
    messages: [
      {
        id: "ts-1",
        sender: "contact" as const,
        author: "Rohan",
        text: "QA verified the Android media upload flow on Android 14 and 15 — zero crashes.",
        time: "10:05 AM",
      },
      {
        id: "ts-2",
        sender: "me" as const,
        author: "You",
        text: "Nice! Let's freeze features tonight and push the release checklist before Friday 5 PM.",
        time: "10:08 AM",
      },
      {
        id: "ts-3",
        sender: "contact" as const,
        author: "Meera",
        text: "I will update the changelog notes and double-check the privacy disclosures by Thursday 2 PM.",
        time: "10:12 AM",
      },
      {
        id: "ts-4",
        sender: "contact" as const,
        author: "Rohan",
        text: "Sounds locked. Also reminder: test push notifications on low-battery mode tomorrow morning.",
        time: "10:14 AM",
      },
    ],
    keyPoints: [
      "Android 14 & 15 media upload QA passed with zero crashes.",
      "Feature freeze scheduled for tonight prior to release checklist.",
      "Push notifications need low-battery verification tomorrow morning.",
    ],
    decisions: [
      "Freeze new features tonight and move directly to release stabilization.",
    ],
    deadlines: [
      "Thursday, 2:00 PM — Meera updates changelog & privacy disclosures",
      "Friday, 5:00 PM — Final release checklist sign-off",
    ],
  },
  meetup: {
    label: "Weekend Study Group",
    messages: [
      {
        id: "tm-1",
        sender: "contact" as const,
        author: "Kabir",
        text: "Library third floor reading room is booked for Saturday 11 AM.",
        time: "6:20 PM",
      },
      {
        id: "tm-2",
        sender: "me" as const,
        author: "You",
        text: "Awesome, I will bring the printed system architecture notes and marker pens.",
        time: "6:22 PM",
      },
      {
        id: "tm-3",
        sender: "contact" as const,
        author: "Neha",
        text: "Let's wrap up mock interviews by 1:30 PM so everyone can catch lunch nearby.",
        time: "6:25 PM",
      },
    ],
    keyPoints: [
      "Venue confirmed: Library third floor reading room.",
      "Session focuses on system architecture review and mock interviews.",
    ],
    decisions: [
      "Conclude mock interviews at 1:30 PM before lunch.",
    ],
    deadlines: [
      "Saturday, 11:00 AM — Meet at Library 3rd floor (bring architecture notes)",
    ],
  },
};

const SEARCH_MESSAGES: ChatMessage[] = [
  {
    id: "cs-1",
    sender: "contact",
    author: "Ananya",
    text: "For the offsite dinner, let's book Olive Bistro near Central Park at 7:30 PM.",
    time: "Mon, 4:10 PM",
  },
  {
    id: "cs-2",
    sender: "me",
    author: "You",
    text: "Booked a table for 6 people! Parking is behind Gate B.",
    time: "Mon, 4:18 PM",
  },
  {
    id: "cs-3",
    sender: "contact",
    author: "Ananya",
    text: "Also uploaded the updated invoice PDF to our shared folder — reference #INV-4082.",
    time: "Tue, 11:42 AM",
  },
  {
    id: "cs-4",
    sender: "me",
    author: "You",
    text: "Got it, and Dev is bringing the projector adapter for Thursday's demo.",
    time: "Tue, 12:05 PM",
  },
];

const SEARCH_PRESETS = [
  {
    query: "Where are we meeting for dinner?",
    matchId: "cs-1",
    summary: "Olive Bistro near Central Park at 7:30 PM",
  },
  {
    query: "What is the invoice number?",
    matchId: "cs-3",
    summary: "Updated invoice PDF reference #INV-4082",
  },
  {
    query: "Who is bringing the adapter?",
    matchId: "cs-4",
    summary: "Dev is bringing the projector adapter for Thursday",
  },
];

const SCAM_SAMPLES = {
  bank: {
    label: "Suspicious Bank Alert",
    senderName: "Unknown (+91 •••• 4821)",
    messages: [
      {
        id: "sg-1",
        sender: "contact" as const,
        author: "Unknown",
        text: "URGENT: Your bank account will be frozen in 2 hours due to incomplete KYC. Verify OTP & card PIN immediately at http://secure-verify-alert.top/kyc",
        time: "1:04 PM",
      },
      {
        id: "sg-2",
        sender: "me" as const,
        author: "You",
        text: "(Selected message for Scam Guard inspection)",
        time: "1:05 PM",
      },
    ],
    riskLevel: "High Scam Indicators Detected",
    indicators: [
      "Spoofed external domain (`secure-verify-alert.top`) not matching any official banking domain",
      "Artificial 2-hour freeze deadline creating false panic",
      "Requests sensitive OTP and card PIN credentials via a link",
    ],
    guidance:
      "Do not open the link or share OTP/PIN details. Contact your bank directly through its official app or published helpline.",
  },
  prize: {
    label: "Fake Giveaway Claim",
    senderName: "Promo Desk (Unverified)",
    messages: [
      {
        id: "sg-3",
        sender: "contact" as const,
        author: "Promo Desk",
        text: "Congratulations! Your number won a ₹50,000 reward voucher. Pay a refundable ₹199 processing fee at bit-claim-bonus[.]xyz to unlock!",
        time: "3:40 PM",
      },
      {
        id: "sg-4",
        sender: "me" as const,
        author: "You",
        text: "(Selected message for Scam Guard inspection)",
        time: "3:41 PM",
      },
    ],
    riskLevel: "Suspicious Fraud Pattern Detected",
    indicators: [
      "Advance-fee demand (`₹199 processing fee`) to claim an unsolicited prize",
      "Unverified short/lookalike claim URL",
      "Generic mass-broadcast congratulatory phrasing",
    ],
    guidance:
      "Legitimate promotions do not require upfront processing fees to release rewards. Avoid clicking unverified claim links.",
  },
};

const MODES: {
  id: DemoMode;
  label: string;
  icon: typeof Sparkles;
  shortDesc: string;
}[] = [
  {
    id: "smart-reply",
    label: "Smart Reply",
    icon: Sparkles,
    shortDesc: "Tap a suggested draft",
  },
  {
    id: "thread-summary",
    label: "Thread Summary",
    icon: FileText,
    shortDesc: "Extract key decisions",
  },
  {
    id: "context-search",
    label: "Context Search",
    icon: Search,
    shortDesc: "Ask natural questions",
  },
  {
    id: "scam-guard",
    label: "Scam Guard",
    icon: ShieldAlert,
    shortDesc: "Inspect risky messages",
  },
];

export default function LiveAiDemo() {
  const [mode, setMode] = useState<DemoMode>("smart-reply");

  // Smart Reply interactive state
  const [draftReply, setDraftReply] = useState("");
  const [sentReplies, setSentReplies] = useState<ChatMessage[]>([]);

  // Thread Summary state
  const [summaryKey, setSummaryKey] = useState<"launch" | "meetup">("launch");

  // Context Search state
  const [selectedQueryIdx, setSelectedQueryIdx] = useState(0);

  // Scam Guard state
  const [scamKey, setScamKey] = useState<"bank" | "prize">("bank");

  const handleSendDraft = () => {
    const trimmed = draftReply.trim();
    if (!trimmed) return;
    setSentReplies((prev) => [
      ...prev,
      {
        id: `sent-${prev.length + 1}`,
        sender: "me",
        author: "You",
        text: trimmed,
        time: "Just now",
      },
    ]);
    setDraftReply("");
  };

  const currentSummary = SUMMARY_THREADS[summaryKey];
  const currentSearch = SEARCH_PRESETS[selectedQueryIdx];
  const currentScam = SCAM_SAMPLES[scamKey];

  const activeMessages: ChatMessage[] =
    mode === "smart-reply"
      ? [...SMART_REPLY_MESSAGES, ...sentReplies]
      : mode === "thread-summary"
      ? currentSummary.messages
      : mode === "context-search"
      ? SEARCH_MESSAGES
      : currentScam.messages;

  const activeHeaderTitle =
    mode === "smart-reply"
      ? "Aarav"
      : mode === "thread-summary"
      ? currentSummary.label
      : mode === "context-search"
      ? "Ananya"
      : currentScam.senderName;

  const activeHeaderStatus =
    mode === "scam-guard" ? "Unverified sender" : "online";

  return (
    <section id="live-demo" className="scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200/80 text-brand-700 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-brand-600" />
            <span>Interactive AI Preview</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 tracking-tight">
            Try K Chat AI in Your Browser
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Switch between modes below to preview how user-triggered AI tools work inside a K Chat conversation. Simulated local preview — no network calls or data sent.
          </p>
        </div>

        {/* Segmented Mode Tabs */}
        <div
          role="tablist"
          aria-label="K Chat AI Preview Modes"
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
        >
          {MODES.map((m) => {
            const Icon = m.icon;
            const selected = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setMode(m.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                  selected
                    ? "bg-navy-900 text-white shadow-sm"
                    : "bg-white text-slate-700 border border-slate-200/90 hover:border-brand-300 hover:text-brand-700 shadow-tactile"
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${
                    selected ? "text-brand-300" : "text-brand-600"
                  }`}
                />
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>

        {/* Split App Window */}
        <div className="rounded-3xl bg-white border border-slate-200/90 shadow-[0_14px_45px_rgba(11,19,43,0.07)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* LEFT PANE: Light-Mode K Chat Conversation Window */}
          <div className="lg:col-span-6 flex flex-col bg-slate-50/60 border-b lg:border-b-0 lg:border-r border-slate-200/80">
            {/* In-App Top Bar */}
            <div className="bg-white px-4 sm:px-5 py-3.5 border-b border-slate-200/80 flex items-center justify-between">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-navy-900 text-white text-xs font-bold flex items-center justify-center shrink-0">
                  {activeHeaderTitle.charAt(0)}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-navy-900 truncate">
                    {activeHeaderTitle}
                  </div>
                  <div
                    className={`text-[11px] font-medium ${
                      mode === "scam-guard"
                        ? "text-amber-600"
                        : "text-emerald-600"
                    }`}
                  >
                    {activeHeaderStatus}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 text-brand-600">
                <Video className="w-4 h-4 opacity-80" aria-hidden="true" />
                <Phone className="w-4 h-4 opacity-80" aria-hidden="true" />
              </div>
            </div>

            {/* Messages Feed */}
            <div className="flex-1 p-4 sm:p-5 space-y-3.5 min-h-[300px] sm:min-h-[340px] flex flex-col justify-end">
              {activeMessages.map((msg) => {
                const isMe = msg.sender === "me";
                const isSearchMatch =
                  mode === "context-search" && msg.id === currentSearch.matchId;
                const isScamTarget =
                  mode === "scam-guard" && msg.sender === "contact";

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      isMe ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm leading-relaxed transition-all ${
                        isMe
                          ? "bg-brand-600 text-white rounded-br-md shadow-sm"
                          : "bg-white text-slate-800 border border-slate-200/90 rounded-bl-md shadow-tactile"
                      } ${
                        isSearchMatch
                          ? "ring-2 ring-brand-500 ring-offset-2 ring-offset-slate-50"
                          : ""
                      } ${
                        isScamTarget
                          ? "ring-2 ring-amber-400 bg-amber-50/60 border-amber-200 text-slate-900"
                          : ""
                      }`}
                    >
                      {!isMe && mode === "thread-summary" && (
                        <span className="block text-[10px] font-bold text-brand-600 mb-0.5">
                          {msg.author}
                        </span>
                      )}
                      <p>{msg.text}</p>
                      <div
                        className={`mt-1 flex items-center justify-end gap-1 text-[10px] ${
                          isMe ? "text-blue-100" : "text-slate-400"
                        }`}
                      >
                        <span>{msg.time}</span>
                        {isMe && <CheckCheck className="w-3 h-3" />}
                      </div>
                    </div>

                    {isSearchMatch && (
                      <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-brand-700 bg-brand-50 px-2 py-0.5 rounded-full border border-brand-200/80">
                        <Search className="w-2.5 h-2.5" />
                        <span>Matched by Context Search</span>
                      </span>
                    )}
                    {isScamTarget && (
                      <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                        <AlertTriangle className="w-2.5 h-2.5" />
                        <span>Selected for Scam Guard review</span>
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Interactive Composer Bar */}
            <div className="bg-white px-4 py-3 border-t border-slate-200/80 flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <input
                type="text"
                aria-label="Preview message input"
                value={draftReply}
                onChange={(e) => setDraftReply(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && mode === "smart-reply") {
                    handleSendDraft();
                  }
                }}
                placeholder={
                  mode === "smart-reply"
                    ? "Tap a Smart Reply chip on the right or type..."
                    : "AI runs only when triggered by you..."
                }
                readOnly={mode !== "smart-reply"}
                className="flex-1 bg-slate-50 border border-slate-200/90 rounded-full px-4 py-2 text-xs sm:text-sm text-navy-900 placeholder-slate-400 focus:outline-none focus:border-brand-500"
              />
              {mode === "smart-reply" && (
                <button
                  type="button"
                  onClick={handleSendDraft}
                  disabled={!draftReply.trim()}
                  aria-label="Send preview reply"
                  className="w-9 h-9 rounded-full bg-navy-900 text-white flex items-center justify-center hover:bg-brand-600 disabled:opacity-40 disabled:hover:bg-navy-900 transition-colors shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* RIGHT PANE: User-Triggered AI Assistant Panel */}
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between bg-white space-y-6">
            {mode === "smart-reply" && (
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-semibold">
                    <Sparkles className="w-3.5 h-3.5 text-brand-600" />
                    <span>Smart Reply Suggestions</span>
                  </div>
                  {sentReplies.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setSentReplies([]);
                        setDraftReply("");
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-navy-900"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Reset chat</span>
                    </button>
                  )}
                </div>

                <div className="space-y-1">
                  <h3 className="text-lg sm:text-xl font-bold text-navy-900">
                    Review & Choose a Reply Draft
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Tap any suggestion to insert it into your input bar. You stay in control to edit or send.
                  </p>
                </div>

                <div className="space-y-2.5">
                  {SMART_REPLY_SUGGESTIONS.map((item) => {
                    const isPicked = draftReply === item.text;
                    return (
                      <button
                        key={item.tone}
                        type="button"
                        onClick={() => setDraftReply(item.text)}
                        className={`w-full text-left p-3.5 rounded-2xl border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                          isPicked
                            ? "border-brand-500 bg-brand-50/70 shadow-sm"
                            : "border-slate-200/90 bg-slate-50/50 hover:border-brand-300 hover:bg-brand-50/30"
                        }`}
                      >
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-600 block mb-1">
                          {item.tone}
                        </span>
                        <span className="text-xs sm:text-sm text-navy-900 font-medium leading-snug block">
                          {item.text}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {mode === "thread-summary" && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                    <FileText className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Ephemeral Thread Digest</span>
                  </div>
                  <div className="inline-flex rounded-full bg-slate-100 p-0.5 border border-slate-200/70">
                    {(["launch", "meetup"] as const).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setSummaryKey(key)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                          summaryKey === key
                            ? "bg-white text-navy-900 shadow-sm"
                            : "text-slate-500 hover:text-navy-900"
                        }`}
                      >
                        {key === "launch" ? "Release Thread" : "Study Group"}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-navy-900">
                      Key Points
                    </h4>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600">
                      {currentSummary.keyPoints.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-2xl bg-brand-50/60 border border-brand-200/70 space-y-1.5">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-brand-800">
                        Decisions
                      </h4>
                      {currentSummary.decisions.map((d, i) => (
                        <p key={i} className="text-xs text-slate-700 leading-relaxed">
                          {d}
                        </p>
                      ))}
                    </div>

                    <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-navy-900">
                        Deadlines & Actions
                      </h4>
                      <ul className="space-y-1 text-xs text-slate-600">
                        {currentSummary.deadlines.map((dl, i) => (
                          <li key={i}>• {dl}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {mode === "context-search" && (
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-cyan-50 text-cyan-700 text-xs font-semibold">
                  <Search className="w-3.5 h-3.5 text-cyan-600" />
                  <span>Natural Language Lookup</span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-lg sm:text-xl font-bold text-navy-900">
                    Click a Question to Jump to Context
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Ask in plain language — Context Search matches meaning, not just exact keywords.
                  </p>
                </div>

                <div className="space-y-2.5">
                  {SEARCH_PRESETS.map((preset, idx) => {
                    const active = selectedQueryIdx === idx;
                    return (
                      <button
                        key={preset.query}
                        type="button"
                        onClick={() => setSelectedQueryIdx(idx)}
                        className={`w-full text-left p-3.5 rounded-2xl border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                          active
                            ? "border-brand-500 bg-brand-50/70 shadow-sm"
                            : "border-slate-200/90 bg-slate-50/50 hover:border-brand-300"
                        }`}
                      >
                        <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-navy-900">
                          <Search className="w-3.5 h-3.5 text-brand-600 shrink-0" />
                          <span>&ldquo;{preset.query}&rdquo;</span>
                        </div>
                        {active && (
                          <p className="mt-1.5 pl-5 text-xs text-brand-700 font-medium">
                            Found: {preset.summary}
                          </p>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {mode === "scam-guard" && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-semibold border border-amber-200/70">
                    <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
                    <span>{currentScam.riskLevel}</span>
                  </div>
                  <div className="inline-flex rounded-full bg-slate-100 p-0.5 border border-slate-200/70">
                    {(["bank", "prize"] as const).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setScamKey(key)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                          scamKey === key
                            ? "bg-white text-navy-900 shadow-sm"
                            : "text-slate-500 hover:text-navy-900"
                        }`}
                      >
                        {key === "bank" ? "Bank Phishing" : "Prize Scam"}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200/80 space-y-2.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900">
                    Detected Indicators
                  </h4>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                    {currentScam.indicators.map((ind, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>{ind}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-200/80">
                  <strong className="text-navy-900">Advisory Notice:</strong>{" "}
                  {currentScam.guidance} Scam Guard is an advisory assistance feature and does not guarantee complete scam detection or absolute safety.
                </p>
              </div>
            )}

            {/* Panel Footer */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3 text-[11px] text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Simulated preview • User-triggered only</span>
              </span>
              <span className="font-medium text-slate-400">
                No messages sent
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
