'use client'

import { useEffect, useRef, useState } from "react";
import { IoMdCheckmark, IoMdCopy, IoMdOpen } from "react-icons/io";

const EMAIL = "varakorn2324@gmail.com";
const COPY_RESET_MS = 1600;
const ICON_CLASS = "ml-1 inline-block h-[0.75em] w-[0.75em]";

const links = [
  { label: "GitHub", value: "github.com/varakornpz", href: "https://github.com/varakornpz" },
  { label: "Instagram", value: "@pleum_ppez", href: "https://www.instagram.com/pleum_ppez" },
  {
    label: "Facebook",
    value: "Pleum Varakorn",
    href: "https://www.facebook.com/profile.php?id=100029589252616",
  },
];

type CopyState = "idle" | "copied" | "failed";

const copyLabel: Record<CopyState, string> = {
  idle: EMAIL,
  copied: "Copied",
  failed: "Copy failed",
};

const copyAnnouncement: Record<CopyState, string> = {
  idle: "",
  copied: "Email copied to clipboard",
  failed: "Could not copy email",
};

export default function ContactList() {
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current !== null) clearTimeout(resetTimer.current);
    };
  }, []);

  async function copyEmail() {
    let nextState: CopyState = "copied";

    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      nextState = "failed";
    }

    setCopyState(nextState);
    if (resetTimer.current !== null) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setCopyState("idle"), COPY_RESET_MS);
  }

  return (
    <ul className="mt-2 flex flex-col divide-y divide-[#27272A] text-sm">
      {links.map((l) => (
        <li key={l.label} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
          <span className="muted">{l.label}</span>
          <a className="vlink break-all" href={l.href} target="_blank" rel="noreferrer">
            {l.value}
            <IoMdOpen aria-hidden="true" className={ICON_CLASS} />
          </a>
        </li>
      ))}
      <li className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
        <span className="muted">Email</span>
        <button
          type="button"
          className="vlink break-all"
          aria-label="Copy email address"
          onClick={copyEmail}
        >
          {copyLabel[copyState]}
          {copyState === "copied" ? (
            <IoMdCheckmark aria-hidden="true" className={ICON_CLASS} />
          ) : (
            <IoMdCopy aria-hidden="true" className={ICON_CLASS} />
          )}
        </button>
        <span aria-live="polite" className="sr-only">
          {copyAnnouncement[copyState]}
        </span>
      </li>
    </ul>
  );
}
