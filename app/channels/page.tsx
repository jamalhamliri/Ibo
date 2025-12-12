const categories = [
  "Live sports",
  "Movies",
  "Series",
  "Kids & family",
  "News",
  "Documentary",
  "Music",
  "Lifestyle",
];

export default function ChannelsPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Channel & content overview
        </h1>
        <p className="max-w-2xl text-sm text-slate-300 md:text-base">
          Use this page to describe the type of content your service supports.
          Do not publish channel logos or names that you are not licensed to
          distribute.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">
          Example channel groups
        </h2>
        <p className="max-w-2xl text-sm text-slate-300">
          Instead of listing every single channel, split your offer into clear
          groups so visitors understand what they get from your legal IPTV
          package.
        </p>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <div
              key={cat}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-4"
            >
              <h3 className="text-sm font-semibold text-slate-100">{cat}</h3>
              <p className="mt-1 text-xs text-slate-300">
                Add a short description of what viewers can expect in this
                category and from which regions, as long as you have proper
                rights to stream the channels.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 text-xs text-slate-300 space-y-2">
        <h2 className="text-sm font-semibold text-slate-100">
          Legal reminder
        </h2>
        <p>
          IPTV itself is just a technology. The legal side depends completely on
          the content you provide and the agreements you have. Before you sell
          any subscription, make sure you have written permission or licences to
          distribute the channels and VOD you list here.
        </p>
      </section>
    </div>
  );
}
