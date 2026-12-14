"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { Menu, X, ArrowDownToLine, Sparkles } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/85 backdrop-blur-xl transition-all">
      <div className="mx-auto flex h-16 sm:h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo & Name */}
        <Link
          href="/"
          onClick={closeMobileMenu}
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 rounded-xl shrink-0"
        >
          <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl overflow-hidden shadow-tactile border border-slate-200/80 group-hover:scale-105 transition-transform shrink-0">
            <Image
              src="/logo.png"
              alt="K Chat Official Logo"
              width={40}
              height={40}
              className="object-cover w-full h-full"
              priority
            />
          </div>
          <div className="flex flex-col justify-center">
            <span className="font-bold text-lg sm:text-xl text-navy-900 tracking-tight leading-none group-hover:text-brand-600 transition-colors">
              {siteConfig.name}
            </span>
            <span className="text-[9px] sm:text-[10px] font-semibold text-slate-500 tracking-wide uppercase mt-0.5 whitespace-nowrap">
              BY KAVTORS
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Main Navigation"
          className="hidden md:flex items-center gap-1 lg:gap-1.5 text-sm font-medium"
        >
          {siteConfig.navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`px-3.5 py-2 rounded-full transition-all flex items-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 whitespace-nowrap ${
                  active
                    ? "text-brand-700 bg-brand-50 font-semibold ring-1 ring-brand-200/80"
                    : "text-slate-600 hover:text-navy-900 hover:bg-slate-100/80"
                }`}
              >
                {link.name === "AI" && (
                  <Sparkles className="w-3.5 h-3.5 text-brand-600" />
                )}
                <span>{link.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA Button */}
        <div className="hidden md:flex items-center shrink-0">
          <Link
            href={siteConfig.googlePlayUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-navy-900 px-4 lg:px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-600 hover:-translate-y-0.5 active:translate-y-0 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 whitespace-nowrap"
          >
            <ArrowDownToLine className="w-4 h-4" />
            <span>Get on Google Play</span>
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden items-center">
          <button
            type="button"
            onClick={toggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="p-2 rounded-xl text-slate-600 hover:text-navy-900 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white/95 backdrop-blur-xl px-4 pt-3 pb-6 space-y-2 shadow-lg">
          <div className="flex flex-col space-y-1">
            {siteConfig.navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className={`px-4 py-2.5 rounded-full text-base font-medium flex items-center justify-between transition-colors ${
                    active
                      ? "text-brand-700 bg-brand-50 font-semibold ring-1 ring-brand-200/80"
                      : "text-slate-700 hover:text-navy-900 hover:bg-slate-50"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {link.name === "AI" && (
                      <Sparkles className="w-4 h-4 text-brand-600" />
                    )}
                    <span>{link.name}</span>
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-100">
            <Link
              href={siteConfig.googlePlayUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMobileMenu}
              className="flex items-center justify-center gap-2 w-full rounded-full bg-navy-900 px-5 py-3 text-base font-semibold text-white shadow-sm hover:bg-brand-600 transition-colors"
            >
              <ArrowDownToLine className="w-5 h-5" />
              <span>Get on Google Play</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
