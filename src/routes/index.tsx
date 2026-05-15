import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Phone,
  Star,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";
import { prospectConfig } from "../config/prospect";

export const Route = createFileRoute("/")({
  component: Index,
});

const cfg = prospectConfig;
const PHONE = cfg.contact.phoneDisplay;
const TEL = `tel:${cfg.contact.phoneE164}`;
const GOOGLE_G_LOGO = "https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg";

function applyTokens(template: string): string {
  return template
    .replace(/\{firstName\}/g, cfg.business.operatorFirstName)
    .replace(/\{phone\}/g, PHONE);
}

function Index() {
  return (
    <main className="min-h-screen text-foreground">
      <TopBar />
      <Hero />
      <Services />
      <HowItWorks />
      <Reviews />
      <Coverage />
      <LeadForm />
      <FAQ />
      <FinalCTA />
      <Footer />
      <StickyCall />
    </main>
  );
}

function TopBar() {
  return (
    <header className="sticky top-0 z-40 bg-[var(--slate-deep)] text-[var(--slate-deep-foreground)] text-sm">
      <div className="mx-auto max-w-6xl px-4 py-2.5 flex items-center justify-between gap-4">
        <span className="font-medium tracking-tight">
          {cfg.business.displayName}{" "}
          <span className="opacity-60">
            — {cfg.location.primaryCity}, since {cfg.business.establishedYear}
          </span>
        </span>
        <div className="hidden md:flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 text-xs">
            <Star className="h-3.5 w-3.5 fill-current text-[oklch(0.85_0.15_85)]" />
            5.0 Google
          </span>
          <a href={TEL} className="inline-flex items-center gap-2 font-medium hover:text-primary transition-colors">
            <Phone className="h-4 w-4" /> {PHONE}
          </a>
        </div>
      </div>
    </header>
  );
}

function GoldStars({ size = "h-4 w-4" }: { size?: string }) {
  return (
    <div className="flex gap-0.5 text-[oklch(0.78_0.16_75)]">
      {Array.from({ length: 5 }).map((_, k) => (
        <Star key={k} className={`${size} fill-current`} strokeWidth={0} />
      ))}
    </div>
  );
}

function Hero() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-4 pt-10 md:pt-12 pb-16 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-8 lg:gap-12 items-stretch">
          <div className="flex flex-col justify-center">
            <p className="text-xs font-medium text-secondary mb-4 tracking-[0.15em] uppercase">
              {cfg.hero.eyebrow}
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-[3.5rem] leading-[1.05] text-foreground">
              {cfg.hero.headline}
            </h1>
            <p className="mt-5 text-lg text-secondary max-w-xl leading-relaxed">
              {cfg.hero.subhead}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <GoldStars />
              <span className="text-sm text-secondary">{cfg.reviews.starRatingLine}</span>
              <a
                href={cfg.reviews.googleSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary font-medium hover:underline"
              >
                Read on Google →
              </a>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a href={TEL} className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 rounded-md font-medium hover:bg-primary/90 transition-colors">
                <Phone className="h-4 w-4" /> {cfg.hero.ctaPrimary}
              </a>
              <a href="#callback" className="inline-flex items-center justify-center px-6 py-3.5 rounded-md font-medium border border-foreground/20 hover:bg-foreground/5 transition-colors">
                {cfg.hero.ctaSecondary}
              </a>
            </div>

            <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-secondary">
              {cfg.hero.trustBullets.map((bullet, i) => (
                <li key={bullet}>{i === 0 ? bullet : `· ${bullet}`}</li>
              ))}
            </ul>
          </div>

          <div className="relative min-h-[320px] lg:min-h-[520px]">
            <img
              src={cfg.hero.image}
              alt={cfg.hero.imageAlt}
              className="absolute inset-0 h-full w-full object-cover rounded-lg border border-[var(--slate-deep)]/15 shadow-[0_10px_40px_-15px_rgba(63,74,82,0.35)]"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-24 md:py-32 border-t border-border">
      <div className="mx-auto max-w-6xl px-4">
        <div className="max-w-2xl mb-14">
          <h2 className="text-3xl md:text-4xl">{cfg.services.heading}</h2>
          <p className="mt-4 text-secondary">{cfg.services.subhead}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cfg.services.items.map((s) => (
            <article key={s.title} className="bg-card border border-border rounded-lg overflow-hidden flex flex-col hover:shadow-[0_10px_30px_-15px_rgba(63,74,82,0.25)] transition-shadow">
              <div className="aspect-[16/9] overflow-hidden bg-muted">
                <img src={s.img} alt={s.alt} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl mb-2">{s.title}</h3>
                <p className="text-sm text-secondary leading-relaxed flex-1">{s.desc}</p>
                <p className="mt-4 text-xs text-muted-foreground">{cfg.services.quoteNote}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="py-24 md:py-32 bg-accent/30 border-y border-border">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-3xl md:text-4xl mb-14 max-w-2xl">{cfg.howItWorks.heading}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          {cfg.howItWorks.steps.map((s) => (
            <div key={s.number}>
              <div className="h-20 w-20 rounded-full overflow-hidden border border-border mb-5 shadow-sm">
                <img src={s.img} alt={s.alt} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="flex items-center gap-3 mb-3">
                <span className="font-serif text-2xl text-primary">{s.number}</span>
              </div>
              <h3 className="text-xl mb-3">{s.title}</h3>
              <p className="text-secondary leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GoogleBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-wide text-secondary">
      <img src={GOOGLE_G_LOGO} alt="" className="h-3.5 w-3.5" />
      Google
    </span>
  );
}

function Reviews() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-xs font-medium text-secondary tracking-[0.15em] uppercase mb-3">
          {cfg.reviews.aggregateLine}
        </p>
        <div className="max-w-2xl mb-14">
          <h2 className="text-3xl md:text-4xl">{cfg.reviews.heading}</h2>
          <p className="mt-4 text-secondary">{cfg.reviews.subhead}</p>
        </div>
        <div className="flex md:grid md:grid-cols-3 gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-4 md:mx-0 px-4 md:px-0 pb-4 md:pb-0">
          {cfg.reviews.items.map((r, i) => (
            <figure
              key={i}
              className="fade-in-up min-w-[85%] sm:min-w-[60%] md:min-w-0 snap-start bg-white border border-[var(--slate-deep)]/15 rounded-lg p-6 flex flex-col shadow-[0_4px_20px_-8px_rgba(63,74,82,0.18)]"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <GoldStars />
              <blockquote className="mt-4 text-[15px] leading-relaxed text-foreground flex-1">
                "{r.text}"
              </blockquote>
              <hr className="my-5 border-0 h-px bg-[var(--slate-deep)]/15" />
              <figcaption className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.1em] text-secondary">
                  <span className="font-semibold text-foreground">{r.reviewerName}</span> · {r.suburb}
                </span>
                <GoogleBadge />
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-8">
          <a href={cfg.reviews.googleSearchUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline font-medium">
            Read more on Google →
          </a>
        </div>
      </div>
    </section>
  );
}

function Coverage() {
  return (
    <section className="relative py-24 md:py-32 border-t border-border overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img src={cfg.coverage.image} alt={cfg.coverage.imageAlt} className="h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-background/[0.88]" />
      </div>
      <div className="mx-auto max-w-6xl px-4 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl mb-5">{cfg.coverage.heading}</h2>
          <p className="text-secondary leading-relaxed mb-4">
            {cfg.location.coverageDescription}
          </p>
          <p className="text-secondary leading-relaxed">
            <span className="text-foreground font-medium">{cfg.location.noCalloutLine}</span> {cfg.location.farAfieldNote}
          </p>
          <p className="mt-6 text-sm text-muted-foreground leading-relaxed">
            {cfg.location.suburbs.join(", ")}.
          </p>
        </div>
        <div className="aspect-square w-full max-w-md mx-auto bg-background/80 backdrop-blur-sm border border-border rounded-lg p-6 flex items-center justify-center">
          <CoverageMap />
        </div>
      </div>
    </section>
  );
}

function CoverageMap() {
  return (
    <svg viewBox="0 0 400 400" className="w-full h-full" aria-label={cfg.location.mapAriaLabel}>
      <path
        d="M80,120 Q60,180 90,240 T160,330 Q230,360 290,310 T350,200 Q340,110 270,80 T140,90 Q90,100 80,120 Z"
        fill="oklch(0.92 0.005 95)"
        stroke="oklch(0.42 0.018 230)"
        strokeWidth="1.5"
      />
      {cfg.location.mapPoints.map((p) => (
        <g key={p.label}>
          <circle cx={p.x} cy={p.y} r={p.primary ? 5 : 3} fill={p.primary ? "oklch(0.585 0.165 40)" : "oklch(0.36 0.018 230)"} />
          <text
            x={p.x + 8}
            y={p.y + 4}
            fontSize={p.primary ? "13" : "11"}
            fontFamily="Inter, sans-serif"
            fontWeight={p.primary ? 600 : 400}
            fontStyle={p.italic ? "italic" : "normal"}
            fill="oklch(0.18 0 0)"
          >
            {p.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function LeadForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", postcode: "", problem: "", urgency: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: connect to webhook — wire to a Speed-to-Lead endpoint before going live for a paying prospect.
    setSubmitted(true);
  };

  const replyNoteParts = cfg.leadForm.replyNote.split("{phone}");

  return (
    <section id="callback" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img src={cfg.leadForm.image} alt={cfg.leadForm.imageAlt} className="h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-[var(--slate-deep)]/[0.78]" />
      </div>
      <div className="mx-auto max-w-3xl px-4">
        <div className="bg-background text-foreground rounded-lg p-8 md:p-10 shadow-2xl">
          {submitted ? (
            <div className="text-center py-10">
              <CheckCircle2 className="h-12 w-12 text-primary mx-auto mb-5" strokeWidth={1.5} />
              <h2 className="text-2xl md:text-3xl mb-3">{cfg.leadForm.successHeading}</h2>
              <p className="text-secondary max-w-md mx-auto">
                {cfg.leadForm.successBody}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <h2 className="text-2xl md:text-3xl mb-2">{cfg.leadForm.heading}</h2>
              <p className="text-secondary mb-8 text-sm">{cfg.leadForm.subhead}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="Name" id="name">
                  <input id="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border border-input bg-card rounded-md px-3.5 py-2.5 focus:border-primary focus:outline-none" />
                </Field>
                <Field label="Mobile number" id="phone">
                  <input id="phone" type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full border border-input bg-card rounded-md px-3.5 py-2.5 focus:border-primary focus:outline-none" />
                </Field>
              </div>
              <div className="mt-5">
                <Field label="Postcode" id="postcode">
                  <input id="postcode" required maxLength={10} value={form.postcode} onChange={(e) => setForm({ ...form, postcode: e.target.value })} className="w-full sm:max-w-[12rem] border border-input bg-card rounded-md px-3.5 py-2.5 focus:border-primary focus:outline-none" />
                </Field>
              </div>
              <div className="mt-5">
                <Field label="What's the problem?" id="problem">
                  <textarea id="problem" required rows={4} value={form.problem} onChange={(e) => setForm({ ...form, problem: e.target.value })} placeholder={cfg.leadForm.problemPlaceholder} className="w-full border border-input bg-card rounded-md px-3.5 py-2.5 focus:border-primary focus:outline-none resize-y" />
                </Field>
              </div>
              <fieldset className="mt-6">
                <legend className="text-sm font-medium mb-3">How urgent is it?</legend>
                <div className="space-y-2">
                  {cfg.leadForm.urgencyOptions.map((opt) => (
                    <label key={opt} className="flex items-center gap-3 cursor-pointer text-sm">
                      <input type="radio" name="urgency" required value={opt} checked={form.urgency === opt} onChange={(e) => setForm({ ...form, urgency: e.target.value })} className="h-4 w-4 accent-[var(--primary)]" />
                      {opt}
                    </label>
                  ))}
                </div>
              </fieldset>
              <button type="submit" className="mt-8 w-full sm:w-auto inline-flex items-center justify-center bg-primary text-primary-foreground px-6 py-3.5 rounded-md font-medium hover:bg-primary/90 transition-colors">
                {cfg.leadForm.submitLabel}
              </button>
              <p className="mt-4 text-sm text-muted-foreground">
                {replyNoteParts[0]}
                <a href={TEL} className="text-primary font-medium hover:underline">{PHONE}</a>
                {replyNoteParts[1] ?? ""}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({ label, id, children }: { label: string; id: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium mb-1.5">{label}</label>
      {children}
    </div>
  );
}

function FAQ() {
  return (
    <section className="py-24 md:py-32 bg-accent/30 border-y border-border">
      <div className="mx-auto max-w-3xl px-4">
        <h2 className="text-3xl md:text-4xl mb-12">{cfg.faq.heading}</h2>
        <div className="divide-y divide-border border-y border-border">
          {cfg.faq.items.map((f, i) => (
            <details key={i} className="group py-5">
              <summary className="flex items-center justify-between cursor-pointer list-none gap-4">
                <span className="font-medium text-lg">{f.question}</span>
                <ChevronDown className="h-5 w-5 text-secondary shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-secondary leading-relaxed">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  // Headline carries {firstName} and {phone} tokens; split on {phone} so we can render
  // the phone segment as a clickable tel: link.
  const headlineWithName = applyTokens(cfg.finalCta.headline).replace(PHONE, " PHONE ");
  const [before, after] = headlineWithName.split(" PHONE ");

  return (
    <section className="relative py-20 md:py-24 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img src={cfg.finalCta.image} alt={cfg.finalCta.imageAlt} className="h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-primary/[0.86] mix-blend-multiply" />
        <div className="absolute inset-0 bg-primary/30" />
      </div>
      <div className="mx-auto max-w-4xl px-4 text-center text-primary-foreground">
        <p className="font-serif text-3xl sm:text-4xl md:text-5xl leading-tight">
          {before}
          <a href={TEL} className="underline decoration-2 underline-offset-4 hover:decoration-4">{PHONE}</a>
          {after ?? ""}
        </p>
        <p className="mt-5 text-base md:text-lg opacity-90">
          {cfg.finalCta.subline}
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[var(--slate-deep)] text-[var(--slate-deep-foreground)] py-16">
      <div className="mx-auto max-w-6xl px-4 grid grid-cols-1 md:grid-cols-3 gap-10 text-sm">
        <div>
          <p className="font-serif text-lg mb-3">{cfg.business.displayName}</p>
          <p className="opacity-75 leading-relaxed">
            {cfg.footer.legalBlurb}
          </p>
        </div>
        <div>
          <p className="font-medium mb-3">Services</p>
          <ul className="space-y-2 opacity-75">
            {cfg.services.items.map((s) => (
              <li key={s.title}><a href="#services" className="hover:text-primary transition-colors">{s.title}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-medium mb-3">Get in touch</p>
          <ul className="space-y-2 opacity-75">
            <li><a href={TEL} className="inline-flex items-center gap-2 hover:text-primary transition-colors"><Phone className="h-4 w-4" />{PHONE}</a></li>
            <li>{cfg.footer.contactLine}</li>
            <li>{cfg.footer.regionLine}</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 mt-12 pt-6 border-t border-white/10 text-xs opacity-60">
        {cfg.footer.copyrightLine}
      </div>
    </footer>
  );
}

function StickyCall() {
  return (
    <a
      href={TEL}
      className="md:hidden fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-3.5 rounded-full font-medium shadow-lg shadow-primary/30 hover:bg-primary/90 transition-colors"
    >
      <Phone className="h-4 w-4" />
      {applyTokens(cfg.stickyCallLabel)}
    </a>
  );
}
