import Hero from "./components/Hero";
import Reviews from "./components/Reviews";
import BookingForm, { MailIcon, WhatsAppIcon } from "./components/BookingForm";
import { CONTACT, emailLink, whatsappLink } from "./components/contact";

const SERVICES = [
  {
    emoji: "💍",
    title: "Weddings & Receptions",
    text: "Stage décor, mandap, lighting and guest flow planned end to end.",
    card: "bg-gradient-to-br from-pink-500 to-rose-500",
  },
  {
    emoji: "🎈",
    title: "Birthday & Family Events",
    text: "Themed décor, balloon work, cake tables and entertainment.",
    card: "bg-gradient-to-br from-amber-400 to-orange-500",
  },
  {
    emoji: "🎤",
    title: "Corporate Events",
    text: "Launches, offsites and award nights with sound, stage and branding.",
    card: "bg-gradient-to-br from-sky-500 to-indigo-600",
  },
];

const STEPS = [
  { n: "1", title: "Share your idea", text: "Send the booking form on WhatsApp or email.", dot: "bg-fuchsia-500" },
  { n: "2", title: "Get your quote", text: "A clear, itemised quote within 2 hours.", dot: "bg-orange-500" },
  { n: "3", title: "Relax on the day", text: "We set up early and manage everything on site.", dot: "bg-cyan-500" },
];

const BOOKING_EMAIL_BODY =
  "Hi Bobby Event Organisers,\n\nI'd like to book my event.\n\nName:\nPhone:\nEvent type:\nDate:\nGuests:";

export default function Home() {
  return (
    <>
      <main className="flex-1 pb-20 md:pb-0">
        <Hero />

        {/* Services */}
        <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8" aria-labelledby="services-heading">
          <p className="text-sm font-bold uppercase tracking-wider text-orange-500">What we do</p>
          <h2 id="services-heading" className="mt-1 text-2xl font-extrabold text-violet-950 sm:text-3xl">
            Events we plan
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {SERVICES.map((s) => (
              <article key={s.title} className={`rounded-2xl ${s.card} p-6 text-white shadow-lg`}>
                <span className="text-3xl" aria-hidden="true">
                  {s.emoji}
                </span>
                <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-white/90">{s.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section
          className="bg-gradient-to-br from-amber-50 via-pink-50 to-sky-50"
          aria-labelledby="steps-heading"
        >
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <p className="text-sm font-bold uppercase tracking-wider text-cyan-600">Simple process</p>
            <h2 id="steps-heading" className="mt-1 text-2xl font-extrabold text-violet-950 sm:text-3xl">
              How it works
            </h2>
            <ol className="mt-6 grid gap-4 sm:grid-cols-3">
              {STEPS.map((s) => (
                <li key={s.n} className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${s.dot} font-bold text-white`}
                  >
                    {s.n}
                  </span>
                  <div>
                    <h3 className="font-bold text-violet-950">{s.title}</h3>
                    <p className="mt-1 text-stone-600">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Reviews />

        {/* Final booking CTA */}
        <section
          id="book"
          className="relative isolate overflow-hidden bg-gradient-to-br from-fuchsia-600 via-violet-700 to-indigo-800 text-white"
          aria-labelledby="book-heading"
        >
          <div className="absolute -right-16 -top-16 -z-10 h-72 w-72 rounded-full bg-amber-300/30 blur-3xl" />
          <div className="absolute -bottom-20 -left-10 -z-10 h-72 w-72 rounded-full bg-cyan-300/25 blur-3xl" />
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-20">
            <div>
              <h2 id="book-heading" className="text-3xl font-extrabold leading-tight sm:text-4xl">
                Ready to plan your event?{" "}
                <span className="text-amber-300">Let&apos;s lock in your date.</span>
              </h2>
              <p className="mt-4 text-lg text-violet-100">
                Popular dates fill up fast. Send your details on WhatsApp or by
                email and get your quote within 2 hours.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <a
                  href={whatsappLink("Hi Bobby Event Organisers, I'd like to book my event.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-green-500 px-6 py-3 font-bold text-white shadow-lg shadow-green-900/30 transition hover:bg-green-400"
                >
                  <WhatsAppIcon /> WhatsApp to book
                </a>
                <a
                  href={emailLink("Event booking enquiry", BOOKING_EMAIL_BODY)}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-amber-300 px-6 py-3 font-bold text-violet-950 shadow-lg shadow-amber-900/20 transition hover:bg-amber-200"
                >
                  <MailIcon /> Email to book
                </a>
              </div>
              <p className="mt-4 text-sm text-violet-200">
                Or call{" "}
                <a href={CONTACT.phoneHref} className="font-semibold text-white underline underline-offset-2">
                  {CONTACT.phoneDisplay}
                </a>
              </p>
            </div>
            <BookingForm idPrefix="end" />
          </div>
        </section>
      </main>

      <footer className="bg-violet-950 text-violet-200">
        <div className="h-1 bg-gradient-to-r from-fuchsia-500 via-orange-400 to-cyan-400" />
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-10 pb-28 sm:grid-cols-3 sm:px-8 md:pb-10">
          <div>
            <p className="text-lg font-extrabold text-white">Bobby Event Organisers</p>
            <p className="mt-2 text-sm">Event planning and décor across Chennai.</p>
          </div>
          <address className="text-sm not-italic leading-relaxed">
            <span className="block font-semibold text-amber-300">Visit us</span>
            {CONTACT.address}
          </address>
          <div className="text-sm leading-relaxed">
            <span className="block font-semibold text-amber-300">Contact</span>
            <a href={CONTACT.phoneHref} className="block hover:text-white">
              {CONTACT.phoneDisplay}
            </a>
            <a href={`mailto:${CONTACT.email}`} className="block break-all hover:text-white">
              {CONTACT.email}
            </a>
          </div>
        </div>
      </footer>

      {/* Sticky mobile action bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 gap-2 border-t border-violet-100 bg-white/95 p-3 backdrop-blur md:hidden">
        <a
          href={CONTACT.phoneHref}
          className="flex min-h-12 items-center justify-center rounded-xl bg-violet-100 text-sm font-bold text-violet-900"
        >
          Call
        </a>
        <a
          href={whatsappLink("Hi Bobby Event Organisers, I'd like a quote for my event.")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-12 items-center justify-center gap-1 rounded-xl bg-green-500 text-sm font-bold text-white"
        >
          <WhatsAppIcon className="h-4 w-4" /> WhatsApp
        </a>
        <a
          href={emailLink("Event booking enquiry", BOOKING_EMAIL_BODY)}
          className="flex min-h-12 items-center justify-center gap-1 rounded-xl bg-fuchsia-600 text-sm font-bold text-white"
        >
          <MailIcon className="h-4 w-4" /> Email
        </a>
      </div>
    </>
  );
}
