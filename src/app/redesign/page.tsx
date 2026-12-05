import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Redesign mockups — Varakorn Kaewmanee",
};

const options = [
  {
    href: "/redesign/swiss",
    name: "Swiss",
    meta: "Minimalism / Swiss style",
    desc: "White page, a strict 12-column grid, hairline rows and one blue accent for every link.",
  },
  {
    href: "/redesign/brutal",
    name: "Brutalism",
    meta: "Brutalism",
    desc: "Raw blocks with visible 2px borders, instant hover, one solid blue block carrying the page.",
  },
  {
    href: "/redesign/terminal",
    name: "Terminal",
    meta: "Dark OLED developer",
    desc: "Night-shift IDE palette, mono headings, a green prompt as the single bright element.",
  },
  {
    href: "/redesign/bento",
    name: "Bento",
    meta: "Bento box grid",
    desc: "Mixed-size cards on soft grey, 24px corners, emerald accent carried over from the current brand.",
  },
  {
    href: "/redesign/bento-dark",
    name: "Bento Dark",
    meta: "Bento box grid / dark",
    desc: "Same bento, deep neutral dark, emerald kept.",
  },
];

export default function RedesignIndex() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#09090B]">
      <main className="mx-auto max-w-3xl px-6 pt-24 pb-24 md:pt-32">
        <p className="text-sm text-[#737373]">Redesign mockups</p>
        <h1 className="mt-2 text-3xl md:text-4xl font-medium tracking-tight">
          Five directions for this site
        </h1>
        <p className="mt-4 max-w-xl text-[15px] leading-6 text-[#525252]">
          Same real content, five different characters. Open each one, compare
          them side by side, then keep the direction that feels right.
        </p>

        <ul className="mt-12 border-t border-[#E4E4E7]">
          {options.map((o) => (
            <li key={o.href} className="border-b border-[#E4E4E7]">
              <Link
                href={o.href}
                className="group grid grid-cols-12 items-baseline gap-4 py-6"
              >
                <span className="col-span-12 sm:col-span-5">
                  <span className="text-xl font-medium transition-colors duration-200 group-hover:text-[#2563EB]">
                    {o.name}
                  </span>
                  <span className="mt-1 block text-xs text-[#737373]">
                    {o.meta}
                  </span>
                </span>
                <span className="col-span-10 sm:col-span-6 text-sm leading-6 text-[#525252]">
                  {o.desc}
                </span>
                <span className="col-span-2 text-right text-sm text-[#737373] transition-colors duration-200 group-hover:text-[#2563EB]">
                  &rarr;
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-sm text-[#737373]">
          Current site:{" "}
          <Link
            href="/"
            className="underline underline-offset-4 decoration-[#E4E4E7] transition-colors duration-200 hover:text-[#09090B]"
          >
            profile.varakorn.net
          </Link>
        </p>
      </main>
    </div>
  );
}
