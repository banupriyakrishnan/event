// SAMPLE REVIEWS: replace these with real reviews from your clients
// (for example from your Google Business profile, with their permission)
// before the site goes live. Do not publish made-up reviews.
const REVIEWS = [
  {
    name: "Client name",
    event: "Wedding reception",
    text: "The stage and lighting looked even better than the mock-up, and everything was ready two hours early. We didn't have to worry about a thing.",
    tone: "from-pink-500 to-fuchsia-600",
    bg: "bg-pink-50",
  },
  {
    name: "Client name",
    event: "1st birthday party",
    text: "Quick WhatsApp replies, a clear quote the same day and a beautiful balloon theme. Our guests kept asking who did the décor.",
    tone: "from-amber-400 to-orange-500",
    bg: "bg-amber-50",
  },
  {
    name: "Client name",
    event: "Corporate annual day",
    text: "Sound, stage and branding were handled perfectly for 400 people. A professional team that kept to the schedule all evening.",
    tone: "from-sky-500 to-indigo-600",
    bg: "bg-sky-50",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5 text-amber-400" role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5" aria-hidden="true">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8" aria-labelledby="reviews-heading">
      <p className="text-sm font-bold uppercase tracking-wider text-fuchsia-600">Reviews</p>
      <h2 id="reviews-heading" className="mt-1 text-2xl font-extrabold text-violet-950 sm:text-3xl">
        What our clients say
      </h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {REVIEWS.map((r, i) => (
          <figure
            key={i}
            className={`flex flex-col rounded-2xl ${r.bg} p-5 shadow-sm ring-1 ring-black/5`}
          >
            <Stars />
            <blockquote className="mt-3 flex-1 text-stone-700">&ldquo;{r.text}&rdquo;</blockquote>
            <figcaption className="mt-4 flex items-center gap-3">
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${r.tone} font-bold text-white`}
                aria-hidden="true"
              >
                {r.name.charAt(0)}
              </span>
              <span>
                <span className="block font-semibold text-stone-900">{r.name}</span>
                <span className="block text-sm text-stone-500">{r.event}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
