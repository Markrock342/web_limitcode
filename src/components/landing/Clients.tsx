"use client";

import Image from "next/image";
import { CLIENTS } from "@/lib/site";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { Container } from "@/components/ui";

export function Clients() {
  const { t } = useLocale();

  return (
    <section id="clients" aria-labelledby="clients-title" className="scroll-mt-20 border-y border-line bg-white">
      <Container className="max-w-7xl! grid items-center lg:grid-cols-[auto_1fr] lg:gap-8">
        <h2 id="clients-title" className="pt-7 font-display text-lg font-bold text-ink lg:py-10">
          {t.clients.tag}
        </h2>
        <ul className="grid grid-cols-3 items-center gap-y-2 py-5 sm:grid-cols-4 lg:grid-cols-7 lg:py-0">
          {CLIENTS.map((client) => (
            <li key={client.name}>
              <a
                href={client.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={client.name}
                className="group flex h-20 items-center justify-center px-3 lg:h-28 lg:px-4"
              >
                <Image
                  src={client.logo}
                  alt={client.name}
                  width={client.width}
                  height={client.height}
                  className={`w-auto object-contain transition-transform duration-300 ease-out-quart group-hover:-translate-y-1 ${
                    client.height > client.width ? "h-16 lg:h-20" : "max-h-10 max-w-full lg:max-h-11"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
