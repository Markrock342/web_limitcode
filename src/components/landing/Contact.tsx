"use client";

import Link from "next/link";
import { CONTACT, LINE_ID } from "@/lib/site";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { Badge, Container, FacebookGlyph, LineButton, LineGlyph, PhoneGlyph, EmailGlyph } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { Typewriter } from "@/components/Typewriter";

export function Contact() {
  const { t } = useLocale();
  const phrases = [...t.contact.phrases];

  return (
    <section id="contact" data-analytics-region="homepage_contact" className="scroll-mt-20 bg-brand-700 py-16 text-white sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-16">
          <Reveal>
            <Badge tone="dark">{t.nav.contact}</Badge>
            <h2 className="mt-4 font-display text-[clamp(1.75rem,1.2rem+2vw,2.35rem)] font-bold leading-tight tracking-tight">
              <Typewriter key={phrases.join("|")} phrases={phrases} className="text-white" />
            </h2>
            <p className="mt-4 max-w-lg text-lg text-white/80">{t.contact.body}</p>
            <ul className="mt-6 space-y-2.5">
              {t.contact.help.map((h) => (
                <li key={h} className="flex items-center gap-2.5 text-white/90">
                  <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-white/15">
                    <Icon name="check" className="size-3 text-white" />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <div className="border-t border-white/25 pt-6">
              <div>
                <div className="flex items-center gap-3">
                  <LineGlyph className="size-9 shrink-0 text-[#4ee38a]" />
                  <div>
                    <p className="text-sm text-white/70">{t.contact.channel}</p>
                    <p className="font-display text-2xl font-bold tracking-tight">{LINE_ID}</p>
                  </div>
                </div>
                <p className="mt-3 text-sm text-white/75">{t.contact.vibe}</p>
                <LineButton className="mt-5 w-full" trackingSource="homepage_contact">
                  {t.contact.lineCta} {LINE_ID}
                </LineButton>
                <div className="mt-5 space-y-0.5 border-t border-white/20 pt-4 text-sm">
                  <a href={CONTACT.phoneHref} className="flex min-h-11 items-center gap-2.5 text-white/90 hover:text-white">
                    <PhoneGlyph className="size-4 shrink-0 text-white/60" />
                    {t.contact.call} {CONTACT.personThai} {CONTACT.phoneDisplay}
                  </a>
                  <a href={CONTACT.emailHref} className="flex min-h-11 items-center gap-2.5 break-all text-white/90 hover:text-white">
                    <EmailGlyph className="size-4 shrink-0 text-white/60" />
                    {CONTACT.email}
                  </a>
                  <a href={CONTACT.salesEmailHref} className="flex min-h-11 items-center gap-2.5 break-all text-white/90 hover:text-white">
                    <EmailGlyph className="size-4 shrink-0 text-white/60" />
                    {CONTACT.salesEmail}
                  </a>
                  <a
                    href={CONTACT.pageFacebookHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 items-center gap-2.5 text-white/90 hover:text-white"
                  >
                    <FacebookGlyph className="size-4 shrink-0 text-white/60" />
                    {CONTACT.pageFacebookName}
                  </a>
                  <Link href="/contact" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
                    {t.contact.console}
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
