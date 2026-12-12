# K Chat Official Website — Project Master Documentation & AI Context Guide

> **Notice for AI Assistants & Prompt Generators (Gemini, Claude, ChatGPT, etc.):**  
> This file is the **definitive single source of truth (SSOT)** and **context engine** for the K Chat official website codebase (`D:\K Chat Web`). It contains the comprehensive product identity, technical architecture, component system, complete file map, route specifications, design system tokens, third-party integrations, verified current state, future roadmap, and strict negative constraints.  
> **When formulating prompts in Gemini to pass to Antigravity (or any coding agent), adhere strictly to the conventions, rules, and constraints documented herein.**

---

## Table of Contents
1. [Executive Summary & Brand Identity](#1-executive-summary--brand-identity)
2. [Core Architectural Philosophy: "User-Controlled AI"](#2-core-architectural-philosophy-user-controlled-ai)
3. [Technology Stack & Runtime Architecture](#3-technology-stack--runtime-architecture)
4. [Strict Project Boundaries & Negative Constraints](#4-strict-project-boundaries--negative-constraints)
5. [Design System & UI Tokens](#5-design-system--ui-tokens)
6. [Complete Directory & File Map](#6-complete-directory--file-map)
7. [Authentic Image Assets & Screenshots Inventory](#7-authentic-image-assets--screenshots-inventory)
8. [Page-by-Page Route Architecture & Specifications](#8-page-by-page-route-architecture--specifications)
9. [Third-Party Integrations & Technical Disclosures](#9-third-party-integrations--technical-disclosures)
10. [Current Codebase State & Build Verification](#10-current-codebase-state--build-verification)
11. [Future Roadmap & Planned Enhancements](#11-future-roadmap--planned-enhancements)
12. [How to Use This File to Generate Prompts in Gemini](#12-how-to-use-this-file-to-generate-prompts-in-gemini)

---

## 1. Executive Summary & Brand Identity

### 1.1 Product Vision
**K Chat** is an intelligent, real-time communication platform built for Android. It enhances traditional messaging by embedding context-aware, user-triggered artificial intelligence directly into personal and group conversations—without surveillance, continuous background scanning, or intrusive advertising feeds.

The official marketing website (`K Chat-Website`) serves as the central public portal for app downloads, feature discovery, AI capability showcases, privacy disclosures, Google Play policy-compliant account deletion, and user support.

### 1.2 Canonical Brand Assets & Metadata
* **Official Product Name:** `K Chat` *(Note: Always spaced as "K Chat" in visible copy, titles, and prose. Do NOT write "KChat" in visible text; technical identifiers such as package names, image files, or git URLs retain their historical names without breaking code).*
* **Primary App Title / Combined Brand:** `K Chat: Make Messaging Smarter`
* **Official Tagline:** `Make Messaging Smarter.`
* **Navbar Subtitle:** `BY KAVTORS` *(Rendered in uppercase below the brand mark with balanced typography to prevent wrapping).*
* **Secondary Description:**  
  `"K Chat is an AI-powered intelligent real-time communication platform designed to make conversations smarter, more meaningful, and secure."`
* **Developer Name:** `KUNAL` *(Must strictly be displayed as "KUNAL" in uppercase. Do NOT use "Kunal Gupta" or any other variation).*
* **Official Contact & Support Email:** `kchat.kavtors@gmail.com`
* **Official Privacy Email:** `kchat.kavtors@gmail.com`
* **Official Google Play Store URL:**  
  `https://play.google.com/store/apps/details?id=com.kunal.kchat`
* **Android Application ID (Package Name):** `com.kunal.kchat`
* **Canonical Website Domain:** `https://webkchat.vercel.app`
* **Copyright Notice:** `© 2026 K Chat. All rights reserved.`

---

## 2. Core Architectural Philosophy: "User-Controlled AI"

The fundamental distinction of K Chat compared to conventional messaging apps or intrusive social networks is its **User-Controlled AI** architecture:

1. **Strictly User-Triggered:**  
   AI tools in K Chat never operate automatically or autonomously in the background. K Chat **does not continuously monitor, listen to, or scan conversations**. Processing initiates *only* when the user explicitly taps an AI action (e.g., requesting a "Smart Reply", running a "Thread Summary", performing a "Context Search", or analyzing a suspect message via "Scam Guard").
2. **On-Demand & Scoped Context:**  
   When an AI feature is invoked, only the specific snippet, message sequence, or attachment explicitly selected or provided by the user is transmitted to the processing pipeline. Unrelated conversations and device data are never accessed.
3. **Ephemeral Output:**  
   Generated AI insights (summaries, suggested reply drafts, threat risk evaluations) are strictly temporary reading views. They are **not** permanently written to conversation logs or shared databases unless the user explicitly chooses to copy, edit, or send them as standard chat messages.
4. **Mandatory Wording Guideline:**  
   Always describe this security posture as **"User-Controlled AI"** or **"Privacy-Conscious AI"**. **Never use the term "Zero Surveillance"**.

---

## 3. Technology Stack & Runtime Architecture

### 3.1 Core Technologies & Versions
| Layer | Technology | Version | Purpose / Architecture Details |
| :--- | :--- | :--- | :--- |
| **Framework** | Next.js (App Router) | `15.5.26` | Modern React framework using React Server Components (RSC) for zero-JS static prerendering across all routes. |
| **UI Library** | React & React DOM | `19.3.0` | Latest React engine with native state hooks (`useState`, `useEffect`) and zero legacy class components. |
| **Language** | TypeScript | `5.9.3` | Strict type checking (`"strict": true`), ES2022 target, NodeNext module resolution, path alias `@/*` -> `./src/*`. |
| **Styling** | Tailwind CSS | `3.4.19` | Utility-first CSS engine with customized brand & navy color extensions, responsive breakpoints, and typography. |
| **Post-Processing** | PostCSS & Autoprefixer | `8.5.28` / `10.6.1` | Cross-browser CSS prefixing and optimizations. |
| **Icons** | Lucide React | `^1.48.0` | Lightweight, tree-shaken SVG icon set (`Sparkles`, `Lock`, `CheckCheck`, `ArrowDownToLine`, etc.). |
| **Typography** | `next/font/google` | Inter | Zero-layout-shift Google Font self-hosted via CSS variables (`--font-sans`). |
| **Package Format**| ECMAScript Modules | `"type": "module"` | Native Node.js ESM across all root configuration scripts. |
| **Hosting & CI/CD**| Vercel | Production | Direct GitHub integration (`main` branch) generating pure static HTML assets (SSG) with global edge caching. |

### 3.2 Architectural Principles
* **Zero Backend Overhead on the Website:**  
  The website contains **no server-side databases, no external auth endpoints, and no serverless function costs**. All forms (such as the Account Deletion portal) utilize client-side URI formatting (`mailto:`) and clipboard utilities.
* **Pure Static Prerendering (SSG):**  
  Every route compiles to pre-built static HTML (`○ (Static)` in Next.js build output). There are no dynamic server round-trips required at runtime, ensuring sub-100ms first-contentful paint worldwide.
* **Unoptimized Image Handling:**  
  Configured in `next.config.mjs` (`images: { unoptimized: true }`) to ensure lightweight, zero-compute image serving compatible with free static hosting without incurring Vercel Image Optimization quotas.

---

## 4. Strict Project Boundaries & Negative Constraints

When designing, updating, or generating prompts for this project, the following negative constraints **must never be violated**:

1. **NEVER touch or modify the Android project:**  
   The native Android mobile application lives in a separate workspace (`D:\K Chat`). The website repository (`D:\K Chat Web`) is completely independent. Never edit, move, delete, or inspect Android source files when working on the website.
2. **NO Fake Metrics or Deceptive Marketing:**  
   * NEVER invent fake download counts, user statistics (e.g., "Over 10M active users"), or fake app-store ratings.
   * NEVER include fabricated customer testimonials, fake user reviews, or fictional quotes.
   * NEVER display counterfeit awards, security compliance badges (e.g., fake "ISO 27001", "SOC2 certified"), or fake investor/partner logos.
   * The Account Deletion portal must remain an honest, transparent `mailto:` and template generator—never simulate a fake automated backend database deletion progress bar.
3. **NO Generic AI Tropes or Sci-Fi Cliches:**  
   * NO flying cyborgs, cartoon robots, floating holographic androids, or glowing cybernetic brains.
   * NO excessive neon glows, cyberpunk gradients, or unreadable glassmorphism effects.
   * Maintain a grounded, clean, professional SaaS aesthetic (clean white/slate surfaces, rich navy contrasts, crisp typography, and authentic mobile phone mockups).
4. **NO Unsupported Security Claims:**  
   * Do NOT claim "End-to-End Encryption" (E2EE) unless explicitly implemented and verified in the Android client. K Chat utilizes industry-standard HTTPS/TLS encrypted transmission to Firebase, Supabase, and ZEGOCLOUD.
   * Do NOT claim Scam Guard "guarantees" 100% scam detection or absolute safety. It is an advisory assistance tool designed to identify common deception patterns.
   * Do NOT claim AI results are always 100% accurate. AI outputs are informational assistance drafts that require human review before sending.
5. **NO "HD Calling" Claims:**  
   Describe voice and video features simply as **"Voice Calling"** and **"Voice & Video Calling"** without unverified "Ultra HD" or "Studio Quality" hype.
6. **NO Accidental Renaming of Technical Identifiers:**  
   While user-facing copy is strictly `K Chat`, do NOT rename project directories, React components (`PhoneMockup`), image asset filenames (`KChatLogo.png`, `KChatExtensionUI.jpg`), package name (`kchat-website`), or Git repository remotes.
7. **NO Git Operations Without User Authorization:**  
   Do not commit, push, or trigger deployment pipelines unless explicitly commanded by the user.

---

## 5. Design System & UI Tokens

### 5.1 Color Palette (`tailwind.config.ts`)
```typescript
colors: {
  brand: {
    50:  "#f0f7ff", // Subtle pill badges, card highlights
    100: "#e0effe", // Soft hover states, borders
    200: "#bae0fd", // Pill borders, accent outlines
    300: "#7cc4fb", // High-contrast subheadings on dark cards
    400: "#36a3f6", // Accents, step badges on dark surfaces
    500: "#1a85ed", // Vibrant icons, active indicators
    600: "#1967d2", // CORE BRAND PRIMARY (Buttons, text links, hero brand text)
    700: "#1451a8", // Primary button hover states
    800: "#164588",
    900: "#163c71",
  },
  navy: {
    800: "#162542", // Intermediate gradient tones
    900: "#0b132b", // CORE DARK ACCENT (Dark hero cards, primary buttons, footers)
    950: "#060a17", // Punch-hole cameras, high-contrast borders
  },
}
```
* **Neutral Canvas:**  
  * Background: `bg-slate-50` (`#f8fafc`)
  * Surface Card: `bg-white` (`#ffffff`) with border `border-slate-200/90`
  * Text Primary: `text-navy-900` (`#0b132b`) / `text-slate-900`
  * Text Secondary: `text-slate-600` (`#475569`)
  * Text Muted: `text-slate-500` (`#64748b`)
* **Semantic Status Accents:**  
  * `emerald-500` / `emerald-600`: Verified guarantees, privacy highlights, successful copy feedback.
  * `amber-500` / `amber-600`: Threat analysis, Scam Guard warnings, advisory limitation callouts.
  * `rose-500` / `rose-600`: Account Deletion portal, destructive actions, required form asterisks.
  * `indigo-50` / `indigo-600`: Thread Summary feature card accents.
  * `cyan-50` / `cyan-600`: Context Search feature card accents.

### 5.2 Standard Layout Container System
Every page section, header, and footer adheres to a standardized containment rule:
```tsx
<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
  {/* Content */}
</div>
```
* **Section Vertical Spacing:** `gap-14 sm:gap-20 lg:gap-24` on page containers; `py-10 sm:py-14 lg:py-16` within sections.
* **Content Narrow Reading Columns:**  
  * Legal documents (`/privacy`, `/terms`): `max-w-4xl mx-auto`.
  * Forms & Help Centers (`/account-deletion`, `/support` hero): `max-w-3xl mx-auto`.

### 5.3 Phone Mockup Component (`src/components/PhoneMockup.tsx`)
A custom, zero-dependency mobile phone container designed to showcase authentic Android app screenshots:
* **Geometry:** Aspect ratio `aspect-[9/19.5]` with rounded borders (`rounded-[36px]` on mobile, `rounded-[40px]` on desktop).
* **Hardware Details:** Realistically placed camera punch hole at the top (`w-3.5 h-3.5 rounded-full bg-navy-950`) and bottom home navigation indicator bar (`w-28 h-1 bg-slate-300 rounded-full`).
* **Viewport Safety:** Constrained by `maxWidthClassName` (typically `max-w-[280px]` to `max-w-[340px]`). **Never use negative margins or arbitrary scale transforms that cause horizontal scroll on mobile devices.**
* **Next.js Image integration:** Uses `fill`, `sizes="(max-width: 640px) 280px, 340px"`, with `className="object-cover object-top"`.

---

## 6. Complete Directory & File Map

```
D:\K Chat Web\
├── .gitignore                     # Git ignore rules (node_modules, .next, tsbuildinfo, *.env)
├── next-env.d.ts                  # TypeScript declaration file generated by Next.js
├── next.config.mjs                # Next.js configuration (unoptimized images, path alias @)
├── package.json                   # Dependencies, build scripts, ESM declaration
├── package-lock.json              # Deterministic npm package lock
├── postcss.config.mjs             # PostCSS plugins (tailwindcss, autoprefixer)
├── tailwind.config.ts             # Tailwind CSS theme extension (brand & navy tokens)
├── tsconfig.json                  # Strict TypeScript configuration with baseUrl & @/* paths
├── tsconfig.tsbuildinfo           # Incremental TypeScript compilation cache (ignored)
├── README.md                      # Definitive Master Documentation & AI Context Engine (this file)
├── public/                        # Static static assets directly served by Next.js
│   ├── favicon.png                # App icon favicon (512x512)
│   ├── logo.png                   # Official K Chat square brand mark (512x512)
│   └── images/                    # Authentic Android screenshots & architecture diagrams (see Section 7)
└── src/                           # Application source code
    ├── config/
    │   └── site.ts                # Central single source of truth for metadata, links, emails, and routes
    ├── types/
    │   └── global.d.ts            # CSS module and ambient TypeScript declarations
    ├── components/
    │   ├── Navbar.tsx             # Sticky responsive top navigation with mobile drawer
    │   ├── Footer.tsx             # 4-column footer with legal, product, and developer credits
    │   └── PhoneMockup.tsx        # Responsive Android mobile device frame with punch hole
    └── app/
        ├── layout.tsx             # Root layout: Inter font, SEO tags, OpenGraph, Twitter cards
        ├── globals.css            # Base Tailwind layers, custom scrollbars, glass utilities
        ├── page.tsx               # Route: / (Homepage)
        ├── features/
        │   └── page.tsx           # Route: /features (14-Feature Directory & 4-Screen Showcase)
        ├── ai/
        │   └── page.tsx           # Route: /ai (AI Suite deep-dives & Extension workflow)
        ├── privacy/
        │   └── page.tsx           # Route: /privacy (18-section official Privacy Policy)
        ├── terms/
        │   └── page.tsx           # Route: /terms (16-section official Terms of Service)
        ├── account-deletion/
        │   └── page.tsx           # Route: /account-deletion (Google Play deletion portal & mailto)
        └── support/
            └── page.tsx           # Route: /support (6 FAQ categories with 18 FAQs & direct contact)
```

---

## 7. Authentic Image Assets & Screenshots Inventory

All visual assets reside in `public/images/` and depict actual Android production screens from `D:\K Chat`:

| Asset File | Content & Visual Subject | Used In Route |
| :--- | :--- | :--- |
| `KChatLogo.png` | Official high-resolution 512x512 K Chat brand mark logo. | Metadata / SEO / Favicons |
| `ChattingScreen.jpg` | Real-time direct conversation view showing speech bubbles, timestamps, and input bar. | `/` (Hero Mockup) |
| `DirectChatHomeScreen.jpg` | Primary inbox showing direct conversations, recent messages, and unread badges. | `/features` (Showcase 1) |
| `GroupChatHomeScreen.jpg` | Group conversation directory showing group names, icons, and member counts. | `/features` (Showcase 2) |
| `GroupChattingScreen.jpg` | Multi-user group chat feed with sender attribution and real-time replies. | `/features` (Showcase 3) |
| `ProfileScreen.jpg` | User profile management screen showing avatar, display name, and about/motto status. | `/features` (Showcase 4) |
| `SmartReplyUI.jpg` | In-chat AI action modal showing 3 user-triggered context-aware reply suggestions. | `/` (AI Card 1), `/ai` |
| `ThreadSummaryUI.jpg` | AI Thread Summary sheet condensing a lengthy conversation into decisions & action items. | `/` (AI Card 2), `/ai` |
| `ContextSearchUI.jpg` | Context Search modal with natural-language query input field. | `/ai` (Context Search input) |
| `ContextSearchResultUI.jpg`| Context Search results feed highlighting semantic matches and direct jump links. | `/` (AI Card 3), `/ai` |
| `ScamGuardUI.jpg` | Scam Guard analysis card highlighting suspicious urgency tricks and link risks. | `/` (AI Card 4), `/ai` |
| `KChatExtensionUI.jpg` | K Chat Extension home view showing pasted text and screenshot input options. | `/` (Extension), `/ai` |
| `KChatExtensionSR.jpg` | K Chat Extension generating Smart Replies for an external chat screenshot. | `/ai` (Extension gallery 2) |
| `KChatExtensionTS.jpg` | K Chat Extension generating Thread Summaries for an external chat screenshot. | `/ai` (Extension gallery 3) |
| `KChatExtensionSRR.jpg` | Alternative Smart Reply result view within the Extension. | Asset reserve |
| `LoginScreen.jpg` | Streamlined Google Sign-In authentication screen. | Asset reserve |
| `AddFriendUI.jpg` | User discovery and friend connection interface. | Asset reserve |
| `ApplicationArchitecture.png`| High-level system architecture diagram for K Chat. | Technical documentation |
| `AIArchitecture.png` | Firebase AI Logic and Google Gemini API integration flow diagram. | Technical documentation |

---

## 8. Page-by-Page Route Architecture & Specifications

### 8.1 Central Configuration (`src/config/site.ts`)
The entire website reads its canonical variables from a single exported object:
* `name`: `"K Chat"`
* `tagline`: `"Make Messaging Smarter."`
* `title`: `"K Chat: Make Messaging Smarter"`
* `description`: Comprehensive product summary.
* `developerName`: `"KUNAL"`
* `copyrightYear`: `2026`
* `supportEmail` & `privacyEmail`: `"kchat.kavtors@gmail.com"`
* `googlePlayUrl`: `"https://play.google.com/store/apps/details?id=com.kunal.kchat"`
* `thirdPartyLinks`: Direct links to official privacy policies for Google, Supabase, and ZEGOCLOUD.
* `navLinks` & `footerLinks`: Centralized navigation tree ensuring zero broken internal links.

### 8.2 Root Layout (`src/app/layout.tsx`)
* **Metadata & Social Sharing:** Fully configured with `title.default: "K Chat: Make Messaging Smarter"`, `title.template: "%s | K Chat"`, complete keywords array, OpenGraph cards (`og:image: /images/KChatLogo.png`), Twitter `summary_large_image`, and mobile theme color `#0b132b`.
* **Clean DOM Structure:** Zero extraneous body wrappers. Tested and confirmed clean against browser hydration warnings.

### 8.3 Top Navigation Bar (`src/components/Navbar.tsx`)
* **Sticky Header:** Sticky positioning (`sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80`).
* **Brand Identity:** High-res logo accompanied by `K Chat` brand title and the subtitle `BY KAVTORS` (`text-[9px] sm:text-[10px] font-semibold text-slate-500 tracking-wide uppercase mt-0.5 whitespace-nowrap`).
* **Navigation Links:** Features, AI, Why K Chat (`/#why-kchat`), Support.
* **Direct Download CTA:** High-contrast navy button opening Google Play with `target="_blank" rel="noopener noreferrer"`.
* **Mobile Drawer:** Animated mobile hamburger menu with full navigation links and direct Google Play download CTA.

### 8.4 Footer (`src/components/Footer.tsx`)
* 4-column responsive grid: Brand summary & tagline, Product links, Legal links, and Support & Developer attribution with a clickable KAVTORS developer website link card (`https://kavtors.vercel.app/` — "Built by KAVTORS" / "Building Modern Digital Products").
* Bottom copyright strip confirming `© 2026 K Chat. All rights reserved.`

### 8.5 Home Page (`/` — `src/app/page.tsx`)
Structured in 7 intentional narrative sections:
1. **Hero Section:** Product badge, primary heading (`K Chat: Make Messaging Smarter`), secondary description, Google Play CTA, Explore AI CTA, transparency pill ("Zero background chat scanning • 100% user-triggered AI"), and realistic `PhoneMockup` displaying `ChattingScreen.jpg`.
2. **Architectural Principle (`#why-kchat`):** Dark navy card detailing the 3 core pillars: Full-Fledged Messaging, Intentional AI, and User-Controlled AI.
3. **Core Innovation — 4 Major AI Cards:** In-depth breakdown with authentic UI mockups of Smart Reply, Thread Summary, Context Search, and Scam Guard.
4. **K Chat Extension Section:** Cross-app intelligence utility explaining the 4-step workflow (Paste/Capture -> Choose Feature -> Analyze -> Review) with `KChatExtensionUI.jpg`.
5. **Full Communication Suite:** 12 structured feature cards (Direct Chats, Groups, World Chat, Voice Calls, Video Calls, Media Sharing, Audio Messages, Documents, Replies, Saved Messages, Receipts, Presence).
6. **Privacy-Conscious AI Callout:** Transparent guarantees regarding HTTPS/TLS transmission and Firebase AI Logic.
7. **Bottom CTA:** Clean conversion card directing to Google Play and the Features directory.

### 8.6 Features Page (`/features` — `src/app/features/page.tsx`)
* **Hero Section:** Complete guide to communication capabilities.
* **Large Mobile Screen Showcase:** Generous 2-column showcase presenting 4 authentic high-res screens: Direct Chat Feed (`DirectChatHomeScreen.jpg`), Group Chat Feed (`GroupChatHomeScreen.jpg`), Active Group Chat (`GroupChattingScreen.jpg`), and User Profile (`ProfileScreen.jpg`).
* **14-Feature Complete Directory:** Exhaustive breakdown with categorical badges, icons, and bulleted highlights for every native messaging, calling, and AI capability.
* **Bottom CTA:** Direct Google Play install button.

### 8.7 Dedicated AI Page (`/ai` — `src/app/ai/page.tsx`)
* **Hero Section:** "K Chat AI — Intelligence built into your conversations."
* **In-Depth Feature Deep-Dives:**
  * Smart Reply (`#smart-reply`): Tone, mood, and sentiment awareness with `SmartReplyUI.jpg`.
  * Thread Summary (`#thread-summary`): Decision tracking and deadline extraction with `ThreadSummaryUI.jpg`.
  * Context Search (`#context-search`): Conceptual queries vs exact keyword matching with dual query & results mockups (`ContextSearchUI.jpg` & `ContextSearchResultUI.jpg`).
  * Scam Guard (`#scam-guard`): Deceptive URL detection and impersonation warning with explicit advisory disclaimer (`ScamGuardUI.jpg`).
  * K Chat Extension (`#extension`): 3-mockup showcase (`KChatExtensionUI.jpg`, `KChatExtensionSR.jpg`, `KChatExtensionTS.jpg`) detailing cross-app text/screenshot analysis.
* **Architectural Principles & Accuracy Notice:** Technical disclosure of Firebase AI Logic with Google's Gemini Developer API, emphasizing that AI outputs are informational assistance.

### 8.8 Privacy Policy (`/privacy` — `src/app/privacy/page.tsx`)
Official 18-section legally binding policy (Last Updated: 27 September 2026):
1. Introduction & Overview
2. Information We Collect (Account, Profile, Messages, Media, Presence)
3. How We Use Information
4. AI Features (100% user-triggered, zero continuous background scanning)
5. AI Service Provider (Firebase AI Logic via Google Gemini Developer API)
6. Third-Party Services (Google/Firebase, Supabase, ZEGOCLOUD)
7. Information Sharing (No sale of user data)
8. User-Controlled Content
9. Data Security (HTTPS/TLS encrypted transmission)
10. Data Retention (AI outputs are temporary; conversation records preserved for user continuity)
11. Account and Data Deletion (Links to `/account-deletion` and contact email)
12. Children's Privacy
13. Camera and Microphone (Active strictly during explicit user capture or live calling)
14. File and Media Access (Voluntary selection)
15. Notifications (Firebase Cloud Messaging)
16. Changes to this Privacy Policy
17. Privacy Contact (`kchat.kavtors@gmail.com`, Developer: `KUNAL`)
18. Third-Party Privacy Policies (Direct outbound links)

### 8.9 Terms of Service (`/terms` — `src/app/terms/page.tsx`)
Official 16-section legal terms of service:
* Acceptance of Terms, Account Responsibility, User Content Ownership, Acceptable Use, Prohibited Misuse.
* Messaging and Calling availability disclaimers.
* **AI-Generated Content Disclaimers:** Explicitly states AI results are informational assistance, may contain errors, and require user review prior to sending.
* **Scam Guard Limitations:** Disclaims guarantees of complete fraud detection or safety.
* Intellectual Property (Exclusive ownership by `KUNAL`), Account Termination, Liability Limits, and Contact Information (`kchat.kavtors@gmail.com`).

### 8.10 Account Deletion Portal (`/account-deletion` — `src/app/account-deletion/page.tsx`)
Complies with Google Play Developer Policy for account deletion transparency:
* **Interactive Form:** User inputs their K Chat account email (`"This is your own Google account email used to sign into K Chat"`) and an optional feedback reason.
* **Honest Action Handlers:**
  * **"Open in Email App"**: Initiates a pre-formatted `mailto:` URI to `kchat.kavtors@gmail.com` with a clear subject and body.
  * **"Copy Email Template"**: Copies the deletion request text to the clipboard with real-time feedback.
* **Transparent Data Retention Breakdown:** Explains exactly what is purged (Google Auth UID, profile username, bio, photo in Supabase, push tokens) and what remains (messages in recipient chat logs to preserve continuity).

### 8.11 Support & Help Center (`/support` — `src/app/support/page.tsx`)
* **6 Categorized FAQ Modules (18 Detailed FAQs):**
  1. *Account & Login* (Google Sign-In, profile customization, multi-device sync).
  2. *Messaging & Conversations* (Real-time sync, message replies, multi-image sharing, World Chat).
  3. *AI Features* (Triggering Smart Reply, Thread Summary utility, Context Search semantics, Scam Guard limitations, K Chat Extension).
  4. *Voice & Video Calling* (ZEGOCLOUD engine, microphone & camera permissions).
  5. *Privacy & Data* (Zero background scanning, Gemini API via Firebase AI Logic, no data selling).
  6. *Account Deletion* (Request process, data removal scope).
* **Direct Support Cards (`#contact`):** Dual high-contrast contact cards for General Support and Privacy Inquiries, with copyable email formatting (`break-all select-all font-mono font-semibold`).

---

## 9. Third-Party Integrations & Technical Disclosures

The K Chat ecosystem integrates four external enterprise infrastructure providers:

| Provider | Service / Purpose in K Chat | Architecture & Security Notes |
| :--- | :--- | :--- |
| **Google Firebase** | Authentication, Realtime Database, Cloud Messaging (FCM), Firebase AI Logic | Manages Google Sign-In authentication tokens, real-time message sync, presence indicators, push notifications, and server-side AI routing. |
| **Google Gemini API** | AI Model Processing via Firebase AI Logic | Powers user-triggered Smart Reply, Thread Summary, Context Search, Scam Guard, and Extension analysis. Transmitted via HTTPS/TLS. |
| **Supabase** | Cloud Object Storage | Secure S3-compatible cloud bucket storage for user-uploaded media (photos, videos, audio notes, documents). |
| **ZEGOCLOUD** | Real-Time Voice & Video Calling | Low-latency audio and video call signaling, adaptive bitrate streaming, and peer-to-peer media connectivity. |

---

## 10. Current Codebase State & Build Verification

### 10.1 Workspace & Git Status
* **Sole Permanent Workspace:** `D:\K Chat Web` (verified; renamed from `D:\K Chat-Website`).
* **Git Repository:** `https://github.com/programmer-kunal/KChat-Website.git`
* **Active Branch:** `main` (tracked to `origin/main`).
* **Latest Verified Commit:** `92b9ea9` (`chore: update K Chat website branding and Play Store links`).

### 10.2 Production Build Verification (`npm run build`)
```text
> next build
▲ Next.js 15.5.26

Creating an optimized production build ...
✓ Compiled successfully in 3.0s
Linting and checking validity of types ...
Collecting page data ...
✓ Generating static pages (10/10)
Finalizing page optimization ...
Collecting build traces ...

Route (app)                                 Size  First Load JS
┌ ○ /                                      188 B         113 kB
├ ○ /_not-found                            992 B         104 kB
├ ○ /account-deletion                    4.83 kB         112 kB
├ ○ /ai                                    188 B         113 kB
├ ○ /features                              188 B         113 kB
├ ○ /privacy                               179 B         107 kB
├ ○ /support                               179 B         107 kB
└ ○ /terms                                 179 B         107 kB
+ First Load JS shared by all             103 kB

○  (Static)  prerendered as static content
```
* **Status:** Passed cleanly with **Exit Code 0** (Zero TypeScript errors, zero lint warnings, zero broken routes).
* **Development Server:** Starts cleanly on `http://localhost:3000` (or `3001` if port 3000 is occupied).

### 10.3 Development Error Diagnosis (`cz-shortcut-listen="true"`)
* **Investigation Result:** A previously reported React hydration warning mentioning `cz-shortcut-listen="true"` was investigated. The project codebase and server-rendered HTML do **not** contain this attribute.
* **Root Cause:** The attribute is injected into the DOM by third-party browser extensions (such as ColorZilla or shortcut listeners) prior to React hydration.
* **Resolution:** Testing in an Incognito/InPrivate window with extensions disabled completely resolves the warning. No artificial workarounds (such as `suppressHydrationWarning`) are needed or permitted.

---

## 11. Future Roadmap & Planned Enhancements

This section outlines the planned evolution of the website and companion features. When formulating future task prompts in Gemini, refer to these phased initiatives:

### 11.1 Phase 1 — Short-Term Enhancements (Website Interactive Polish & SEO)
* **Interactive AI Simulation Sandboxes:**  
  Add client-side interactive widget demonstrations on `/ai` allowing visitors to test mock Smart Reply suggestions, a sample Thread Summary condensation, or a Scam Guard risk analysis preview without downloading the app.
* **Interactive FAQ Search & Category Filter:**  
  Introduce an instant client-side keyword search bar on `/support` to allow users to quickly filter through the 18 FAQ entries.
* **SEO & Structured Data Enhancements:**  
  * Generate a dynamic `sitemap.ts` and `robots.ts` in `src/app/`.
  * Inject JSON-LD structured data (`SoftwareApplication`, `Organization`, `FAQPage`) into `src/app/layout.tsx` to enhance Google search indexing and rich snippets.
* **Web Vitals & Performance Tuning:**  
  Implement dynamic blur placeholders for local screenshot assets in `public/images/`.

### 11.2 Phase 2 — Medium-Term Expansion (Content & Product Extensions)
* **Release Notes & Changelog Page (`/changelog`):**  
  A dedicated page documenting version history, new feature releases, bug fixes, and performance updates for the Android application.
* **Press & Brand Kit Page (`/press`):**  
  High-resolution downloadable brand assets, logos, mockups, color swatches, and official product descriptions for media and press kits.
* **Security & Transparency Whitepaper (`/security`):**  
  A deeper technical architectural document illustrating the Firebase AI Logic request pipeline, Supabase storage bucket permissions, and ZEGOCLOUD call encryption.
* **Official Blog / Insights (`/blog`):**  
  Educational articles on communication best practices, privacy in messaging, and effective use of user-controlled AI.

### 11.3 Phase 3 — Long-Term Vision (Web Ecosystem)
* **K Chat Web Companion / PWA Client Exploration:**  
  Investigate a lightweight Progressive Web App (PWA) or desktop web companion supporting QR-code login synchronized with the Android app via Firebase.
* **Community Feature Voting & Feedback Board:**  
  A transparent feedback portal where verified users can vote on upcoming Android app features, AI tools, and usability improvements.

---

## 12. How to Use This File to Generate Prompts in Gemini

When you want to plan updates, build new features, or refine content for the K Chat website, **copy and paste this entire README.md into Google Gemini** along with your request.

### Example Gemini Prompt Structure:
```text
I am providing the definitive Master Documentation and AI Context Guide for my project (K Chat Website) above.

I want to implement the following enhancement:
[INSERT YOUR DESIRED TASK HERE, e.g., "Add an interactive AI simulation sandbox to the /ai page" or "Add a dynamic sitemap.ts and JSON-LD structured data to layout.tsx"]

STRICT REQUIREMENTS FOR YOUR RESPONSE:
1. Adhere strictly to the "K Chat" brand identity, "Make Messaging Smarter." tagline, and developer name "KUNAL".
2. Respect the color palette (brand-600 #1967d2, navy-900 #0b132b, slate-50).
3. Use the standardized container system: mx-auto max-w-7xl px-4 sm:px-6 lg:px-8.
4. Follow the Next.js 15 App Router architecture with TypeScript 5 strict typing.
5. NEVER touch or reference D:\K Chat (Android app).
6. Never invent fake reviews, fake statistics, or claim unsupported features like E2EE or 100% scam detection.
7. Provide the exact file paths, full updated code blocks, and clear verification steps that I can pass directly to my Antigravity developer agent.
```
