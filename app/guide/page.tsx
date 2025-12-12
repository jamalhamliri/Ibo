const steps = [
  {
    title: "Order a subscription",
    text: "User picks a plan on your pricing page and completes payment through your chosen gateway.",
  },
  {
    title: "Receive activation details",
    text: "Your panel or backend sends login, M3U or portal details to the email address used at checkout.",
  },
  {
    title: "Install a compatible app",
    text: "On their device, the user installs a player app that works with your system (for example, a legal IPTV player).",
  },
  {
    title: "Enter account details",
    text: "User types or pastes the URL, username and password, or uploads the playlist to the player.",
  },
  {
    title: "Enjoy the content",
    text: "After connection is successful, the user can browse channels and VOD included in their legal package.",
  },
];

export default function GuidePage() {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Setup guide for new users
        </h1>
        <p className="max-w-2xl text-sm text-slate-300 md:text-base">
          Use this page to explain, step by step, how someone goes from payment
          to watching content on their devices. Keep it simple and avoid
          technical words where possible.
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-2">
        {steps.map((s, idx) => (
          <div
            key={s.title}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-5"
          >
            <div className="text-[11px] font-semibold text-indigo-300">
              Step {idx + 1}
            </div>
            <h2 className="mt-1 text-sm font-semibold text-slate-100">
              {s.title}
            </h2>
            <p className="mt-2 text-xs text-slate-300">{s.text}</p>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 text-xs text-slate-300 space-y-2">
        <h2 className="text-sm font-semibold text-slate-100">
          Internet speed recommendation
        </h2>
        <ul className="list-disc space-y-1 pl-4">
          <li>At least 10 Mbps per stream for SD quality.</li>
          <li>At least 20 Mbps per stream for HD quality.</li>
          <li>At least 30 Mbps per stream for 4K content.</li>
        </ul>
        <p>
          These are general guidelines. Real performance depends on your
          servers, the viewer&apos;s device and their own internet provider.
        </p>
      </section>
    </div>
  );
}
