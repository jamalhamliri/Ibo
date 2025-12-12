export default function ContactPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Contact & support
        </h1>
        <p className="max-w-2xl text-sm text-slate-300 md:text-base">
          Replace this text with your real contact methods: email, ticket
          system, WhatsApp, Telegram or live chat. Make sure users know the
          fastest way to reach you.
        </p>
      </header>

      <section className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4 text-sm text-slate-300">
          <div>
            <h2 className="text-sm font-semibold text-slate-100">
              Typical response times
            </h2>
            <p className="mt-1 text-xs">
              Example: tickets answered within 24 hours, urgent service issues
              handled as soon as possible.
            </p>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-100">
              Before you open a ticket
            </h2>
            <ul className="mt-1 list-disc space-y-1 text-xs pl-4">
              <li>Restart your device and router.</li>
              <li>Check your internet speed with a speed test.</li>
              <li>Confirm that your subscription is active in your account.</li>
            </ul>
          </div>
        </div>

        <form
          className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-5 text-xs"
          action="#"
          method="post"
        >
          <div>
            <label
              htmlFor="name"
              className="text-xs font-medium text-slate-200"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-50 outline-none focus:border-indigo-500"
              placeholder="Your name"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="text-xs font-medium text-slate-200"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-50 outline-none focus:border-indigo-500"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label
              htmlFor="message"
              className="text-xs font-medium text-slate-200"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-50 outline-none focus:border-indigo-500"
              placeholder="Describe your issue or question..."
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-full bg-indigo-500 px-6 py-2 text-xs font-semibold text-white hover:bg-indigo-400"
          >
            Send message
          </button>
          <p className="mt-2 text-[11px] text-slate-400">
            This form is a front end only. Connect it to your preferred backend
            or email service (for example: a simple API route or an external
            form handler).
          </p>
        </form>
      </section>
    </div>
  );
}
