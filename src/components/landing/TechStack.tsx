"use client";

import Image from "next/image";
import { TECH, TECH_GROUPS, techLogoSrc, type TechGroup } from "@/lib/tech";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { Container, SectionHeading } from "@/components/ui";

export function TechStack() {
  const { t } = useLocale();

  return (
    <section className="scroll-mt-20 bg-navy py-16 text-white sm:py-24">
      <Container className="max-w-7xl! grid gap-12 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
        <SectionHeading title={<span className="text-white">{t.tech.title}</span>} body={<span className="text-white/75">{t.tech.body}</span>} />
        <dl className="border-t border-white/25">
          {TECH_GROUPS.map((g) => (
            <div key={g} className="grid gap-3 border-b border-white/15 py-4 sm:grid-cols-[8rem_1fr] sm:gap-6">
              <dt className="font-semibold text-white/75">{t.tech.groups[g as TechGroup]}</dt>
              <dd>
                <ul className="flex flex-wrap gap-x-6 gap-y-3">
                {TECH.filter((item) => item.group === g).map((item) => (
                  <li key={item.name} className="inline-flex items-center gap-2 font-medium">
                    <Image src={techLogoSrc(item)} alt="" width={20} height={20} className="size-5 shrink-0 object-contain" unoptimized />
                    <span>{item.name}</span>
                  </li>
                ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
