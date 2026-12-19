"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import { useLocale } from "@/components/i18n/LocaleProvider";

// DBD requires the supplied markup to remain unchanged. This is static,
// reviewed HTML from the approval email, never user-provided runtime input.
const DBD_MARKUP = `<a href='https://dbdregistered.dbd.go.th/api/public/shopinfo?param=6C25347AAAB4768EC0553C228C819831880F06364562B11E01A6320E3CE83443' target="_blank">
<img src='https://dbdregistered.dbd.go.th/api/public/banner?param=6C25347AAAB4768EC0553C228C819831880F06364562B11E01A6320E3CE83443' />
</a>`;

const subscribe = () => () => {};
// Registered as www.limitcode.shop, which now redirects to www.limitcodestudio.com.
// The owner chose to show the badge on the new domain while the DBD record is updated.
const BADGE_HOSTS = ["www.limitcodestudio.com", "www.limitcode.shop"];
const isApprovedDomain = () => BADGE_HOSTS.includes(window.location.hostname);
const serverSnapshot = () => false;
const DBD_PROFILE_URL = "https://dbdregistered.dbd.go.th/api/public/shopinfo?param=6C25347AAAB4768EC0553C228C819831880F06364562B11E01A6320E3CE83443";

export function DbdRegistered() {
  const { locale } = useLocale();
  const approved = useSyncExternalStore(subscribe, isApprovedDomain, serverSnapshot);
  const [remoteLoaded, setRemoteLoaded] = useState(false);

  if (!approved) return null;

  return (
    <div
      role="group"
      aria-label="DBD Registered — Limitcode Studio"
      className="mt-6 w-80 max-w-full [&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-offset-4 [&_a]:focus-visible:outline-brand-600 [&_img]:block [&_img]:h-auto [&_img]:max-w-full"
    >
      <div className="aspect-[324/154]">
        {/* Keep DBD's original embed intact. Its server can redirect image
            requests indefinitely, so show an unmodified official copy until
            the live image has actually loaded. */}
        <div
          hidden={!remoteLoaded}
          onLoadCapture={() => setRemoteLoaded(true)}
          onErrorCapture={() => setRemoteLoaded(false)}
          dangerouslySetInnerHTML={{ __html: DBD_MARKUP }}
        />
        {!remoteLoaded && (
          <a href={DBD_PROFILE_URL} target="_blank" rel="noopener noreferrer">
            <Image
              src="/trust/dbd-registered.png"
              alt="DBD Registered — Limitcode Studio"
              width={324}
              height={154}
              unoptimized
            />
          </a>
        )}
      </div>
      <a
        href={DBD_PROFILE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-block text-xs font-medium text-brand-700 underline underline-offset-4"
      >
        {locale === "th"
          ? "ตรวจสอบ DBD Registered"
          : locale === "en"
            ? "Verify DBD Registered"
            : "查看 DBD 注册资料"}
      </a>
    </div>
  );
}
