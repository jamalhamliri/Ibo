// app/layout.tsx

import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Script from "next/script";

import Image from "next/image";
import "./globals.css";

export const metadata: Metadata = {
  title: "IBO PRO APP | App Activation & IPTV Subscription",
  description:
    "Multi-device app activation and IPTV subscription management for legal streaming platforms.",
};

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/pricing", label: "Pricing" },
  { href: "/channels", label: "Channels" },
  { href: "/guide", label: "Setup Guide" },
  { href: "/reseller", label: "Reseller" },
  { href: "/contact", label: "Contact" },
];

export default function RootLayout({ children }: { children: ReactNode }) {
  const year = new Date().getFullYear();

  return (
    <html lang="en">
      
      <body className="bg-slate-50 text-slate-900 antialiased">
        <div className="flex min-h-screen flex-col">
          <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur shadow-sm">
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
              <Link href="/" className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-600 text-sm font-bold text-white">
                  <Image
                src="/images/logo.png"
                alt="Supported devices preview"
                width={640}
                height={80}
                className="h-auto w-full rounded-xl object-cover"
              />
                </div>
                <div className="leading-tight">
                  <div className="text-sm font-semibold tracking-tight text-slate-900">
                    IBO PRO APP
                  </div>
                  
                </div>
              </Link>

              <div className="hidden items-center gap-6 text-sm text-slate-700 md:flex">
                {navLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="hover:text-red-600 transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/pricing"
                  className="rounded-full bg-red-600 px-4 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-red-500"
                >
                  Get subscription
                </Link>
              </div>
            </nav>
          </header>

          <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-10 md:py-16">
            {children}
          </main>

          <footer className="border-t border-slate-200 bg-white">
            <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 text-[11px] text-slate-500 md:flex-row md:items-center md:justify-between">
              <span>© {year} iboproapp.tv. All rights reserved.</span>
              <div className="flex flex-wrap gap-3">
                <Link href="/legal/terms" className="hover:text-red-600">
                  Terms
                </Link>
                <Link href="/legal/privacy" className="hover:text-red-600">
                  Privacy
                </Link>
                <Link href="/legal/refund" className="hover:text-red-600">
                  Refund policy
                </Link>
              </div>
            </div>
          </footer>
        </div>
        <Script
          dangerouslySetInnerHTML={{
            __html: `
              var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
              (function(){
                var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
                s1.async=true;
                s1.src='https://embed.tawk.to/6862e88d4dfd70191279e23b/1iv15oqht';
                s1.charset='UTF-8';
                s1.setAttribute('crossorigin','*');
                s0.parentNode.insertBefore(s1,s0);
              })();
            `,
          }}
        />
      </body>
    </html>
  );
}
