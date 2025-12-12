// app/order/[plan]/page.tsx
import OrderForm from './OrderForm';

// 🔧 All plans (IPTV + app activation) live here
const PLAN_CONFIG: Record<string, any> = {
  // IPTV – 3 months
  "3-months": {
    title: "3 Months",
    description: "Short term IPTV plan with multiple device options.",
    duration: "3 months",
    deviceOptions: [
      { id: "3m-1", label: "1 Device", price: "$29" },
      { id: "3m-2", label: "2 Devices", price: "$39" },
      { id: "3m-3", label: "3 Devices", price: "$49" },
      { id: "3m-4", label: "4 Devices", price: "$59" },
    ],
  },

  // IPTV – 6 months
  "6-months": {
    title: "6 Months",
    description: "Popular half-year IPTV plan.",
    duration: "6 months",
    deviceOptions: [
      { id: "6m-1", label: "1 Device", price: "$39" },
      { id: "6m-2", label: "2 Devices", price: "$49" },
      { id: "6m-3", label: "3 Devices", price: "$59" },
      { id: "6m-4", label: "4 Devices", price: "$69" },
    ],
  },

  // IPTV – 12 months
  "12-months": {
    title: "12 Months",
    description: "Best value yearly IPTV plan.",
    duration: "12 months",
    deviceOptions: [
      { id: "12m-1", label: "1 Device", price: "$59" },
      { id: "12m-2", label: "2 Devices", price: "$79" },
      { id: "12m-3", label: "3 Devices", price: "$99" },
      { id: "12m-4", label: "4 Devices", price: "$119" },
    ],
  },

  // IPTV – 24 months
  "24-months": {
    title: "24 Months",
    description: "Long-term IPTV subscription.",
    duration: "24 months",
    deviceOptions: [
      { id: "24m-1", label: "1 Device", price: "$99" },
      { id: "24m-2", label: "2 Devices", price: "$129" },
      { id: "24m-3", label: "3 Devices", price: "$159" },
      { id: "24m-4", label: "4 Devices", price: "$189" },
    ],
  },

  // IBO Pro app activation – 1 year
  "app-activation-year": {
    title: "IBO Pro App Activation – 1 Year",
    description: "Activation only (no channels included).",
    duration: "1 year",
    deviceOptions: [
      { id: "app-year-1", label: "1 Device", price: "$5" },
    ],
  },

  // IBO Pro app activation – lifetime
  "app-activation-lifetime": {
    title: "IBO Pro App Activation – Lifetime",
    description: "One-time activation with lifetime validity.",
    duration: "lifetime",
    deviceOptions: [
      { id: "app-life-1", label: "1 Device", price: "$10" },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(PLAN_CONFIG).map(plan => ({ plan }));
}

export default async function OrderPage({ params }: { params: Promise<{ plan: string }> }) {
  const { plan } = await params;
  const slug = plan.toLowerCase();
  const planConfig = PLAN_CONFIG[slug];

  if (!planConfig || !planConfig.deviceOptions?.length) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Plan not found
        </h1>
        <p className="text-sm text-slate-600">
          The link you used is not valid. Please go back to the pricing page and
          choose a plan again.
        </p>
        <p className="text-[11px] text-red-600">
          Debug: received slug:{" "}
          <span className="font-mono bg-slate-100 px-1 py-0.5 rounded">
            {slug || "(empty)"}
          </span>
        </p>
        <a
          href="/pricing"
          className="inline-flex rounded-full bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-500"
        >
          Go to pricing
        </a>
      </div>
    );
  }

  return <OrderForm plan={planConfig} slug={slug} />;
}
