// app/pricing/page.tsx
const iptvFeatures = [
  "Instant Activation!",
  "Weekly update (TVs and VODs)",
  "7.3 Anti-Freeze",
  "Fast & Stable Servers",
  "Always Uptime Server",
  "4K, UHD, FHD, HD Channels",
  "Support All Devices",
  "24/7 Live Chat Support",
];
const iptvPlans = [
  {
    slug: "3-months",
    name: "3 Months IPTV",
    tag: "Good for testing",
    price: "$29",
    period: "/3 months",
    features: [
      "Example: 1 connection",
      "Instant activation after payment",
      "Weekly channel / VOD sync (depends on your panel)",
      "Email support",
    ],
  },
  {
    slug: "6-months",
    name: "6 Months IPTV",
    tag: "Popular choice",
    price: "$39",
    period: "/6 months",
    features: [
      "Example: up to 2 connections",
      "Instant activation after payment",
      "Weekly channel / VOD sync",
      "Priority support",
    ],
    highlight: true,
  },
  {
    slug: "12-months",
    name: "12 Months IPTV",
    tag: "Best value",
    price: "$59",
    period: "/12 months",
    features: [
      "Example: up to 3 connections",
      "Instant activation after payment",
      "Weekly channel / VOD sync",
      "Priority support",
    ],
  },
  {
    slug: "24-months",
    name: "24 Months IPTV",
    tag: "Long term",
    price: "$99",
    period: "/24 months",
    features: [
      "Example: up to 4 connections",
      "Instant activation after payment",
      "Weekly channel / VOD sync",
      "Priority support",
    ],
  },
];

const activationPlans = [
  {
    slug: "app-activation-year",
    name: "IBO Pro App Activation – 1 Year",
    tag: "Activation only",
    price: "$5",
    period: "/1 year",
    features: [
      "IBO Pro app activation valid for 1 year",
      "Example: for 1 device / account",
      "Support via WhatsApp and email",
    ],
  },
  {
    slug: "app-activation-lifetime",
    name: "IBO Pro App Activation – Lifetime",
    tag: "One-time payment",
    price: "$10",
    period: "/lifetime",
    features: [
      "IBO Pro app activation with lifetime validity",
      "Example: for 1 device / account",
      "Support via WhatsApp and email",
    ],
  },
];

export default function PricingPage() {
  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Plans & Packages
        </h1>
        <p className="max-w-2xl text-sm text-slate-400 md:text-base">
          Below you have IPTV subscription plans and IBO Pro app activation
          packages. When a client clicks “Order now”, they go to a form page and
          you receive the order by email.
        </p>
      </header>

      {/* IPTV SUBSCRIPTIONS */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-200">
          IPTV Subscription Plans
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {iptvPlans.map((plan) => (
            <div
              key={plan.slug}
              className={`relative rounded-2xl border bg-white p-5 shadow-sm ${
                plan.highlight
                  ? "border-red-500 shadow-red-100"
                  : "border-slate-200"
              }`}
            >
              {plan.highlight && (
                <span className="absolute right-4 top-4 rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-semibold text-white">
                  Most popular
                </span>
              )}
              <h2 className="text-sm font-semibold text-slate-900">
                {plan.name}
              </h2>
              <p className="mt-1 text-[11px] text-slate-500">{plan.tag}</p>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-2xl font-semibold">{plan.price}</span>
                <span className="text-xs text-slate-500">{plan.period}</span>
              </div>
              <ul className="space-y-1.5 text-[11px] text-slate-600">
                  {iptvFeatures.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span className="mt-[4px] h-1.5 w-1.5 rounded-full bg-red-500" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              <a
                href={`/order/${plan.slug}`}
                className="mt-4 block w-full rounded-full bg-red-600 px-4 py-2 text-center text-xs font-semibold text-white hover:bg-red-500"
              >
                Order now
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* IBO PRO APP ACTIVATION PACKAGES */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-200">
          IBO Pro App Activation Packages
        </h2>
        <p className="max-w-2xl text-sm text-slate-400">
          These packages are only for activating the IBO Pro app (no channels or
          playlists included by default). You provide the legal content and
          configuration after payment.
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          {activationPlans.map((plan) => (
            <div
              key={plan.slug}
              className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <h2 className="text-sm font-semibold text-slate-900">
                {plan.name}
              </h2>
              <p className="mt-1 text-[11px] text-slate-500">{plan.tag}</p>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-2xl font-semibold">{plan.price}</span>
                <span className="text-xs text-slate-500">{plan.period}</span>
              </div>
              <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="mt-[3px] h-1.5 w-1.5 rounded-full bg-red-500" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href={`/order/${plan.slug}`}
                className="mt-4 block w-full rounded-full bg-red-600 px-4 py-2 text-center text-xs font-semibold text-white hover:bg-red-500"
              >
                Order now
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 text-xs text-slate-600 space-y-2">
        <h2 className="text-sm font-semibold text-slate-900">Important</h2>
        <ul className="list-disc space-y-1 pl-4">
          <li>
            The order form only sends you an email. You still have to confirm
            payment and activate lines / codes manually in your panel or app.
          </li>
          <li>
            Only offer IPTV and VOD that you are legally allowed to distribute.
          </li>
          <li>
            Be clear about refunds, renewals and number of devices per package
            in your final live version.
          </li>
        </ul>
      </section>
    </div>
  );
}
