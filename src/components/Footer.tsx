import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import {
  ShieldCheck,
  Sparkles,
  MessageSquare,
  ArrowUpRight,
  Mail,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/90 bg-white text-slate-600">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="space-y-4 md:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="relative w-9 h-9 rounded-xl overflow-hidden shadow-tactile border border-slate-200/80 group-hover:scale-105 transition-transform">
                <Image
                  src="/logo.png"
                  alt="K Chat Logo"
                  width={36}
                  height={36}
                  className="object-cover w-full h-full"
                />
              </div>
              <span className="font-bold text-xl text-navy-900 tracking-tight group-hover:text-brand-600 transition-colors">
                {siteConfig.name}
              </span>
            </Link>
            <p className="text-sm text-navy-900 font-semibold leading-relaxed">
              &ldquo;{siteConfig.tagline}&rdquo;
            </p>
            <p className="text-xs text-slate-500 leading-relaxed">
              {siteConfig.description}
            </p>
            <div className="pt-1 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/70 text-[11px] font-medium text-emerald-800">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              <span>User-Controlled & Privacy-Conscious AI</span>
            </div>
          </div>

          {/* Product Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-navy-900 flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-brand-600" />
              <span>Product</span>
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/features"
                  className="hover:text-brand-600 transition-colors focus:outline-none focus-visible:underline"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  href="/ai"
                  className="hover:text-brand-600 transition-colors focus:outline-none focus-visible:underline inline-flex items-center gap-1.5"
                >
                  <span>K Chat AI</span>
                  <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-brand-50 text-brand-600 rounded border border-brand-200/60">
                    USP
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/ai#extension"
                  className="hover:text-brand-600 transition-colors focus:outline-none focus-visible:underline"
                >
                  K Chat Extension
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-navy-900 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-600" />
              <span>Legal</span>
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-brand-600 transition-colors focus:outline-none focus-visible:underline"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-brand-600 transition-colors focus:outline-none focus-visible:underline"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/account-deletion"
                  className="hover:text-brand-600 transition-colors focus:outline-none focus-visible:underline"
                >
                  Account Deletion
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Developer Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-navy-900 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-brand-600" />
              <span>Support</span>
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/support"
                  className="hover:text-brand-600 transition-colors focus:outline-none focus-visible:underline"
                >
                  Support & FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/support#contact"
                  className="hover:text-brand-600 transition-colors focus:outline-none focus-visible:underline"
                >
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.supportEmail}`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-600 hover:text-brand-600 transition-colors break-all"
                >
                  <Mail className="w-3.5 h-3.5 text-brand-600 shrink-0" />
                  <span>{siteConfig.supportEmail}</span>
                </a>
              </li>
              <li className="pt-1">
                <span className="text-[11px] uppercase tracking-wider text-slate-400 block">
                  Developer
                </span>
                <span className="text-xs font-semibold text-navy-900">
                  {siteConfig.developerName}
                </span>
              </li>
              <li className="pt-1">
                <a
                  href={siteConfig.developerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2.5 rounded-xl border border-slate-200 bg-slate-50/80 p-3 shadow-tactile transition-all hover:border-brand-500/50 hover:bg-brand-50/40 hover:shadow-tactile-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
                >
                  <div className="min-w-0">
                    <span className="block text-xs font-semibold text-navy-900 group-hover:text-brand-600 transition-colors">
                      Built by KAVTORS
                    </span>
                    <span className="block text-[11px] text-slate-500 leading-snug mt-0.5">
                      Building Modern Digital Products
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-brand-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-center sm:text-right">
            Designed for authentic, secure, and intelligent communication.
          </p>
        </div>
      </div>
    </footer>
  );
}
