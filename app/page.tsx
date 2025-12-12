// app/page.tsx
import Link from "next/link";
import Image from "next/image";

const features = [
  {
    title: "Fast app activation",
    text: "Users link their device with a short code and start using your app within minutes.",
  },
  {
    title: "Subscription management",
    text: "Sell monthly, quarterly or yearly plans and manage renewals from one place.",
  },
  {
    title: "Multi-device support",
    text: "Smart TV, Firestick, Android box, phone, tablet, PC – you decide what is supported.",
  },
  {
    title: "Support ready",
    text: "Connect email, ticket system or chat so users always know where to get help.",
  },
];

const steps = [
  {
    step: "1",
    title: "Choose a plan",
    text: "Visitor selects the IPTV or app licence that fits their devices and budget.",
  },
  {
    step: "2",
    title: "Complete payment",
    text: "Your payment gateway confirms the order and your backend creates the subscription.",
  },
  {
    step: "3",
    title: "Activate and watch",
    text: "User receives activation details, links devices and starts watching legally allowed content.",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-16">
      {/* HERO – white with red accents */}
      <section className="grid gap-10 rounded-3xl bg-gradient-to-br from-red-50 via-white to-slate-50 px-5 py-10 md:grid-cols-2 md:items-center md:px-10 md:py-12">
        <div>
          <span className="inline-flex items-center rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700">
            App activation & IPTV Package
          </span>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl lg:text-5xl">
            We provide a clean{" "}
            <span className="text-red-600">activation and subscription hub</span>{" "}
            for your IPTV platform.
          </h1>

          <p className="mt-4 text-sm text-slate-600 md:text-base">
            Use IBO PRO APP as the official website to activate devices and sell IPTV subscriptions. You control the backend, panel
            and payment; this site is the user-facing layer.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center rounded-full bg-red-600 px-6 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-500"
            >
              View subscription plans
            </Link>
            <Link
              href="/guide"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-2 text-sm font-medium text-slate-700 hover:border-red-500 hover:text-red-600"
            >
              How it works
            </Link>
          </div>

          <p className="mt-5 max-w-lg text-[11px] text-slate-500">
            This template does not offer any channels, streams or VOD by itself.
            You must only use IPTV and media that are legal in your country and
            covered by proper licences.
          </p>
        </div>

        {/* Right side card */}
        <div className="flex justify-center md:justify-end">
          <div className="relative w-full max-w-sm">
            <div className="absolute -inset-4 rounded-3xl bg-red-200/60 blur-2xl" />
            <div className="relative rounded-3xl border border-slate-200 bg-white p-5 shadow-xl">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <Image
                  src="/images/tv-screen-3.png"
                  alt="IPTV and app activation preview on TV and devices"
                  width={640}
                  height={360}
                  className="object-cover opacity-95"
                  
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-200 md:text-3xl">
          Why route everything through iboproapp.tv?
        </h2>
        <p className="max-w-2xl text-sm text-slate-300 md:text-base">
          Instead of sending people to random panels and links, you give them
          one official website to activate devices, handle payments and contact
          support. Easier for you, less confusion for users.
        </p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <h3 className="text-sm font-semibold text-slate-900">
                {f.title}
              </h3>
              <p className="mt-2 text-xs text-slate-600">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* STEPS */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-200 md:text-3xl">
          From visitor to activated user in three steps
        </h2>
        <p className="max-w-2xl text-sm text-slate-400 md:text-base">
          You keep the same simple flow across all devices. Your only job is to
          connect this design to your billing and IPTV platform.
        </p>

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div
              key={s.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-red-100 text-xs font-semibold text-red-700">
                {s.step}
              </div>
              <h3 className="mt-3 text-sm font-semibold text-slate-900">
                {s.title}
              </h3>
              <p className="mt-2 text-xs text-slate-600">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="rounded-3xl border border-red-100 bg-red-50 px-6 py-8 text-center md:px-10">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
          Ready to turn this into your real platform?
        </h2>
        <p className="mt-3 text-sm text-slate-700 md:text-base">
          Connect the buttons and forms to your own panel, API and payment
          gateway, then publish iboproapp.tv on Hostinger as your official
          activation and subscription site.
        </p>
        <div className="mt-5 flex justify-center gap-3">
          <Link
            href="/pricing"
            className="rounded-full bg-red-600 px-6 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-500"
          >
            See pricing page
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-slate-300 px-6 py-2 text-sm font-medium text-slate-700 hover:border-red-500 hover:text-red-600"
          >
            Contact & support
          </Link>
        </div>
      </section>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3 py-3 shadow-xs">
      <div className="text-[11px] text-slate-500">{label}</div>
      <div className="mt-1 text-sm font-semibold text-slate-900">{value}</div>
    </div>
  );
}
