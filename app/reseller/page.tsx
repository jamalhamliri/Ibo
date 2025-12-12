export default function ResellerPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Reseller & panel partners
        </h1>
        <p className="max-w-2xl text-sm text-slate-300 md:text-base">
          If you work with resellers, this page explains how your programme
          works. Keep your requirements clear so you avoid misunderstandings
          later.
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <h2 className="text-sm font-semibold text-slate-100">
            What resellers receive
          </h2>
          <ul className="mt-2 list-disc space-y-1 text-xs text-slate-300 pl-4">
            <li>Discounted credits or lines from your main panel.</li>
            <li>Access to a basic dashboard to manage their own users.</li>
            <li>Support material and setup instructions they can share.</li>
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <h2 className="text-sm font-semibold text-slate-100">
            Basic reseller rules
          </h2>
          <ul className="mt-2 list-disc space-y-1 text-xs text-slate-300 pl-4">
            <li>Resellers must follow your refund and support policy.</li>
            <li>
              No false promises about content you do not actually provide or
              have rights for.
            </li>
            <li>
              All marketing must respect the law in the reseller&apos;s
              country.
            </li>
          </ul>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 text-xs text-slate-300 space-y-2">
        <h2 className="text-sm font-semibold text-slate-100">
          Apply to become a reseller
        </h2>
        <p>
          On your live site you can place a form here asking for name, contact
          details, country, estimated user base and experience with IPTV.
        </p>
        <p>
          Only accept partners that take compliance seriously. A reseller who
          ignores the law can damage your brand as well.
        </p>
      </section>
    </div>
  );
}
