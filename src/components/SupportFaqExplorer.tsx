"use client";

import { useMemo, useState } from "react";
import {
  MessageSquare,
  Sparkles,
  PhoneCall,
  ShieldCheck,
  Trash2,
  User,
  Search,
  X,
} from "lucide-react";

const FAQ_CATEGORIES = [
  {
    id: "account-login",
    title: "Account & Login",
    icon: User,
    faqs: [
      {
        question: "How do I sign in to K Chat?",
        answer:
          "K Chat uses Google Sign-In for streamlined and secure authentication. Simply tap 'Sign in with Google' on the welcome screen and select your verified Google Account.",
      },
      {
        question: "How can I customize my profile name, bio, and picture?",
        answer:
          "Navigate to the Profile screen inside K Chat. You can update your display name, edit your about/motto status, and upload a new profile picture.",
      },
      {
        question: "Can I use K Chat on multiple devices?",
        answer:
          "You can log in to your Google Account on supported Android devices. Your conversations and profile synchronize in real time through Firebase.",
      },
    ],
  },
  {
    id: "messaging",
    title: "Messaging & Conversations",
    icon: MessageSquare,
    faqs: [
      {
        question: "How does real-time messaging work in K Chat?",
        answer:
          "K Chat utilizes Firebase's real-time database to sync direct messages, replies, read receipts, and presence indicators immediately across devices.",
      },
      {
        question: "How do I reply to a specific message?",
        answer:
          "Long-press or select any message in a chat and choose 'Reply'. The original message snippet will be quoted above your draft text.",
      },
      {
        question: "Can I share multiple photos and documents?",
        answer:
          "Yes. The attachment menu allows you to select multiple images from your gallery at once, or attach documents (PDFs, files) stored on your device. Uploaded media is securely stored in Supabase.",
      },
      {
        question: "What is World Chat?",
        answer:
          "World Chat is K Chat's global community conversation room where members can meet and converse openly with users worldwide.",
      },
    ],
  },
  {
    id: "ai-features",
    title: "AI Features",
    icon: Sparkles,
    faqs: [
      {
        question: "How do I trigger Smart Reply?",
        answer:
          "Smart Reply is completely user-triggered. In any chat, tap the AI menu and select Smart Reply. K Chat analyzes the context of recent messages and provides natural reply options that you can edit before sending.",
      },
      {
        question: "What does Thread Summary do?",
        answer:
          "Thread Summary reads selected message threads and condenses long back-and-forth exchanges into key decisions, action items, deadlines, and core takeaways.",
      },
      {
        question: "How is Context Search different from keyword search?",
        answer:
          "Context Search uses natural language understanding. Rather than matching exact spelling, you can ask conceptual questions (e.g., 'What time did we agree to meet tomorrow?') to locate relevant messages.",
      },
      {
        question: "What is Scam Guard and what are its limitations?",
        answer:
          "Scam Guard analyzes selected messages for phishing URLs, impersonation tactics, and suspicious fraud patterns. Please note: Scam Guard is an assistance feature and does not guarantee detection or guarantee 100% protection.",
      },
      {
        question: "How do I use K Chat Extension with other apps?",
        answer:
          "Open K Chat Extension to paste text or upload screenshots from external apps. You can run Smart Reply, Thread Summary, or Scam Guard on external content without K Chat needing background access to other applications.",
      },
    ],
  },
  {
    id: "calls",
    title: "Voice & Video Calling",
    icon: PhoneCall,
    faqs: [
      {
        question: "How are calls powered in K Chat?",
        answer:
          "Direct audio and video calling is powered by ZEGOCLOUD infrastructure, delivering low-latency streams and clear audio across network conditions.",
      },
      {
        question: "What permissions are needed for calling?",
        answer:
          "K Chat requests microphone access for audio calls and camera access for video calls. These permissions are only used while an active call is underway.",
      },
    ],
  },
  {
    id: "privacy-data",
    title: "Privacy & Data",
    icon: ShieldCheck,
    faqs: [
      {
        question: "Does K Chat continuously scan my conversations in the background?",
        answer:
          "No. K Chat's AI features are strictly user-triggered. K Chat does not continuously scan conversations in the background for AI analysis. Relevant content is transmitted only when you explicitly invoke an AI tool.",
      },
      {
        question: "Which AI provider powers K Chat?",
        answer:
          "K Chat uses Firebase AI Logic with Google's Gemini Developer API to execute user-requested AI tasks.",
      },
      {
        question: "Does K Chat sell my personal data?",
        answer:
          "No. K Chat does not sell personal information to third parties or advertisers.",
      },
    ],
  },
  {
    id: "account-deletion",
    title: "Account Deletion",
    icon: Trash2,
    faqs: [
      {
        question: "How can I request deletion of my K Chat account?",
        answer:
          "You can submit a deletion request anytime on our dedicated Account Deletion page or by emailing our privacy contact. Our team will verify and process your request manually.",
      },
      {
        question: "What data is removed upon deletion?",
        answer:
          "Your Google authentication profile, display username, status motto, profile photo, and device tokens are removed. Mutual messages previously sent to other users remain in their chat history to maintain continuity.",
      },
    ],
  },
];

export default function SupportFaqExplorer() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_CATEGORIES.filter(
      (cat) => selectedCategory === "all" || cat.id === selectedCategory
    )
      .map((cat) => ({
        ...cat,
        faqs: cat.faqs.filter(
          (faq) =>
            !q ||
            faq.question.toLowerCase().includes(q) ||
            faq.answer.toLowerCase().includes(q) ||
            cat.title.toLowerCase().includes(q)
        ),
      }))
      .filter((cat) => cat.faqs.length > 0);
  }, [query, selectedCategory]);

  return (
    <div className="space-y-10">
      {/* Instant Search & Category Filters */}
      <div className="max-w-3xl mx-auto space-y-4">
        <div className="relative">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search help articles (e.g., Smart Reply, calls, privacy, account deletion)..."
            aria-label="Search K Chat FAQs"
            className="w-full rounded-full bg-white border border-slate-300 pl-11 pr-10 py-3 text-sm text-navy-900 placeholder-slate-400 shadow-tactile focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-navy-900 hover:bg-slate-100"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
              selectedCategory === "all"
                ? "bg-navy-900 text-white shadow-sm"
                : "bg-white text-slate-600 border border-slate-200 hover:border-brand-300 hover:text-navy-900"
            }`}
          >
            All Categories
          </button>
          {FAQ_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedCategory === cat.id
                  ? "bg-navy-900 text-white shadow-sm"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-brand-300 hover:text-navy-900"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      {/* Categorized FAQs */}
      {filteredCategories.length === 0 ? (
        <div className="rounded-3xl bg-slate-50 border border-slate-200 p-10 text-center space-y-3 max-w-xl mx-auto">
          <p className="text-base font-bold text-navy-900">
            No matching questions found
          </p>
          <p className="text-sm text-slate-600">
            Try clearing your search filter or email our support team directly below.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("all");
            }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-navy-900 text-white text-xs font-semibold hover:bg-brand-600 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-10 sm:space-y-12">
          {filteredCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <section key={cat.id} id={cat.id} className="scroll-mt-24 space-y-5">
                <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                  <div className="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center shrink-0 border border-brand-100">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-navy-900">
                    {cat.title}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {cat.faqs.map((faq, index) => (
                    <div
                      key={index}
                      className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/90 shadow-tactile hover:border-brand-200 hover:shadow-tactile-hover transition-all space-y-2 flex flex-col justify-between"
                    >
                      <div>
                        <h3 className="font-bold text-navy-900 text-base leading-snug">
                          {faq.question}
                        </h3>
                        <p className="text-slate-600 text-sm leading-relaxed mt-2">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
