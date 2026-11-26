import Image from "next/image";
import heroImage from "@/public/images/hero-event.jpg";
import BookingForm, { MailIcon, WhatsAppIcon } from "./BookingForm";
import { CONTACT, emailLink, whatsappLink } from "./contact";

// Update these figures to match your real track record.
const TRUST_BADGES = [
  { value: "250+", label: "Events completed", tone: "from-amber-300 to-orange-400" },
  { value: "On-time", label: "Setup guarantee", tone: "from-pink-300 to-fuchsia-300" },
  { value: "2 hrs", label: "Quote turnaround", tone: "from-sky-300 to-cyan-300" },
];

const CONSULT_EMAIL_BODY =
  "Hi Bobby Event Organisers,\n\nI'd like to book a free consultation for my event.\n\nName:\nPhone:\nEvent type:\nDate:\nGuests:";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-violet-950 text-white">
      <Image
        src={heroImage}
        alt="Evening event venue with string lights, a decorated stage and floral table centrepieces"
        fill
        preload
        placeholder="blur"
        sizes="100vw"
        className="-z-10 object-cover opacity-50"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-fuchsia-700/80 via-violet-900/80 to-indigo-950/95" />
      <div className="absolute -left-24 top-10 -z-10 h-72 w-72 rounded-full bg-orange-400/30 blur-3xl" />
      <div className="absolute -right-20 bottom-0 -z-10 h-80 w-80 rounded-full bg-cyan-400/25 blur-3xl" />

      <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-14 pt-10 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-14 lg:py-24">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-200 ring-1 ring-white/25">
            <span className="h-2 w-2 rounded-full bg-green-400" /> Pallavaram · Chennai
          </p>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Event planning in Chennai,{" "}
            <span className="bg-gradient-to-r from-amber-300 via-orange-300 to-pink-300 bg-clip-text text-transparent">
              handled from first idea to final guest.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-violet-100">
            Weddings, birthdays and corporate events with décor, catering
            coordination and setup done for you, on budget and ready before
            your guests arrive.
          </p>

          <ul className="mt-8 grid grid-cols-3 gap-3" aria-label="Why clients trust us">
            {TRUST_BADGES.map((b) => (
              <li
                key={b.label}
                className="rounded-2xl bg-white/10 px-3 py-4 text-center ring-1 ring-white/20 backdrop-blur-sm"
              >
                <span
                  className={`block bg-gradient-to-r ${b.tone} bg-clip-text text-xl font-extrabold text-transparent sm:text-2xl`}
                >
                  {b.value}
                </span>
                <span className="mt-1 block text-xs leading-snug text-violet-100 sm:text-sm">
                  {b.label}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <a
              href={whatsappLink("Hi Bobby Event Organisers, I'd like to book a free consultation.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-300 to-orange-400 px-6 py-3 text-base font-bold text-violet-950 shadow-lg shadow-orange-500/30 transition hover:brightness-105 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-300/50"
            >
              <WhatsAppIcon /> Free consultation
            </a>
            <a
              href={emailLink("Free consultation request", CONSULT_EMAIL_BODY)}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white/10 px-6 py-3 text-base font-bold text-white ring-2 ring-white/40 transition hover:bg-white/20"
            >
              <MailIcon /> Email us
            </a>
          </div>
          <p className="mt-4 text-sm text-violet-200">
            Or call{" "}
            <a
              href={CONTACT.phoneHref}
              className="font-semibold text-amber-200 underline underline-offset-2"
            >
              {CONTACT.phoneDisplay}
            </a>
          </p>
        </div>

        <div id="quote" className="scroll-mt-6">
          <BookingForm idPrefix="hero" title="Get a quick quote" />
        </div>
      </div>
    </section>
  );
}
