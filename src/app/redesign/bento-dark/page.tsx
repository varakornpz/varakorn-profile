import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { IoMdOpen } from "react-icons/io";
import ContactList from "./ContactList";

export const metadata: Metadata = {
  title: "Bento dark mockup — Varakorn Kaewmanee",
};

const facts = [
  { label: "Location", value: "Bangkok, Thailand" },
  { label: "Focus", value: "Websites, Discord bots, small tools" },
];

type StackStatus = "now" | "past";

type StackItem = { name: string; status: StackStatus };

const stackGroups: { label: string; items: StackItem[] }[] = [
  {
    label: "Frontend",
    items: [
      { name: "JavaScript", status: "now" },
      { name: "TypeScript", status: "now" },
      { name: "React", status: "now" },
      { name: "Redux", status: "past" },
      { name: "Next.js", status: "now" },
      { name: "Tailwind", status: "now" },
      { name: "Bootstrap", status: "past" },
      { name: "Bulma", status: "past" },
    ],
  },
  {
    label: "Backend",
    items: [
      { name: "Node.js", status: "now" },
      { name: "Express.js", status: "past" },
      { name: "Elysia", status: "now" },
      { name: "Prisma", status: "now" },
      { name: "Go", status: "now" },
      { name: "MySQL", status: "past" },
      { name: "Supabase", status: "now" },
    ],
  },
  {
    label: "Other",
    items: [
      { name: "C", status: "now" },
      { name: "C++", status: "now" },
      { name: "Python", status: "past" },
      { name: "Ubuntu", status: "now" },
      { name: "Premiere Pro", status: "past" },
      { name: "After Effects", status: "past" },
    ],
  },
];

const projects = [
  {
    name: "Stackybit",
    href: "https://stackybit.com/",
    image: "/image/stackybit.png",
    blurb:
      "My personal site and project hub — a home for the projects I build, including StackyCraft.",
    tags: ["SvelteKit", "Tailwind"],
  },
  {
    name: "StackyCraft",
    href: "https://stackybit.com/discord/bot/stackycraft",
    image: "/image/stackycraft.png",
    blurb:
      "A Discord bot that pings Minecraft servers — Java or Bedrock — and shows live status, player count and version right in the channel.",
    tags: ["Elysia", "Stripe"],
  },
];

function SectionLabel({ order, title }: { order: string; title: string }) {
  return (
    <p className="slabel">
      {order} · {title}
    </p>
  );
}

export default function BentoDarkMockup() {
  return (
    <div className="rbento min-h-screen">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
            .rbento { background:#0A0A0A; color:#FAFAFA; font-family:'Inter',ui-sans-serif,sans-serif; color-scheme:dark; }
            .rbento .card { background:#18181B; border:1px solid #27272A; border-radius:24px; box-shadow:0 4px 6px rgba(0,0,0,0.4); }
            .rbento a.card { transition:transform 0.2s ease; }
            .rbento a.card:hover { transform:scale(1.02); }
            .rbento .card-open { color:#A1A1AA; transition:color 0.2s ease; }
            .rbento a.card:hover .card-open { color:#6EE7B7; }
            .rbento .tag { background:#27272A; border-radius:6px; padding:4px 10px; font-size:12px; line-height:16px; color:#D4D4D8; }
            .rbento .muted { color:#A1A1AA; }
            .rbento .slabel { color:#A1A1AA; font-size:12px; line-height:16px; letter-spacing:0.02em; }
            .rbento a.link { color:#A1A1AA; transition:color 0.2s ease; }
            .rbento a.link:hover { color:#FAFAFA; }
            .rbento a.vlink, .rbento button.vlink { color:#FAFAFA; font-weight:500; transition:color 0.2s ease; }
            .rbento a.vlink:hover, .rbento button.vlink:hover { color:#6EE7B7; }
            .rbento button.vlink { appearance:none; background:none; border:0; padding:0; font:inherit; font-weight:500; text-align:inherit; cursor:pointer; }
            .rbento button.vlink:focus-visible { outline:2px solid #6EE7B7; outline-offset:2px; border-radius:4px; }
            .rbento .dot { width:8px; height:8px; border-radius:9999px; background:#34D399; }
            .rbento .h-hero { font-size:clamp(2.5rem,6vw,4rem); line-height:1.06; letter-spacing:-0.02em; font-weight:500; }
          `,
        }}
      />

      {/* quiet chrome */}
      <header>
        <div className="mx-auto flex max-w-6xl items-center justify-end px-6 py-5">
          <nav className="flex gap-5 text-sm">
            <a
              className="link"
              href="https://github.com/varakornpz"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              className="link"
              href="https://www.linkedin.com/in/varakornk/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <Link className="link" href="/redesign">
              All mockups
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 pt-12 pb-16 md:pt-20">
        {/* hero: one tight group, readable in three seconds */}
        <section>
          <h1 className="h-hero">Varakorn Kaewmanee</h1>
          <p className="mt-4 max-w-3xl text-[15px] leading-7 text-[#A1A1AA]">
            Second-year Computer Engineering student at Kasetsart University. I
            build and ship websites, Discord bots and small tools.
          </p>
          <p className="mt-4 flex items-center gap-2.5 text-sm text-[#A1A1AA]">
            <span className="dot" />
            Building something new right now
          </p>
        </section>

        {/* 01 · About — one full-width card, two equal columns */}
        <section className="mt-16">
          <SectionLabel order="01" title="About" />
          <div className="card mt-4 grid grid-cols-1 gap-8 p-6 md:grid-cols-2 md:gap-12 md:p-8">
            <div>
              <p className="text-[15px] leading-7 text-[#A1A1AA]">
                Second-year Computer Engineering student at Kasetsart University.
                I spend my free time coding and put what I finish online.
              </p>
              <dl className="mt-6 flex flex-col divide-y divide-[#27272A] text-sm">
                {facts.map((f) => (
                  <div key={f.label} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
                    <dt className="muted">{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <p className="slabel">Contact</p>
              <ContactList />
            </div>
          </div>
        </section>

        {/* 02 · Stack — three equal cards, one row */}
        <section className="mt-16">
          <SectionLabel order="02" title="Stack" />
          <p className="slabel mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-[5px]">
              <span aria-hidden className="h-1.5 w-1.5 flex-none rounded-full bg-[#34D399]" />
              Using now
            </span>
            <span className="inline-flex items-center gap-[5px]">
              <span aria-hidden className="h-1.5 w-1.5 flex-none rounded-full bg-[#52525B]" />
              Used before
            </span>
          </p>
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {stackGroups.map((g) => (
              <div key={g.label} className="card p-6">
                <p className="text-sm font-medium">{g.label}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {[...g.items]
                    .sort(
                      (a, b) =>
                        (a.status === "now" ? 0 : 1) -
                        (b.status === "now" ? 0 : 1),
                    )
                    .map((it) => (
                      <span
                        key={it.name}
                        className="tag inline-flex items-center gap-[5px]"
                      >
                        <span
                          aria-hidden
                          className={`h-1.5 w-1.5 flex-none rounded-full ${
                            it.status === "now" ? "bg-[#34D399]" : "bg-[#52525B]"
                          }`}
                        />
                        {it.name}
                      </span>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 03 · Projects — two cards with identical structure */}
        <section className="mt-16">
          <SectionLabel order="03" title="Projects" />
          <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
            {projects.map((p) => (
              <a
                key={p.name}
                className="card group flex flex-col p-4"
                href={p.href}
                target="_blank"
                rel="noreferrer"
              >
                <div className="relative aspect-[16/10]">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="rounded-xl object-cover object-top"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 rounded-xl bg-gradient-to-t from-[rgba(10,10,10,0.55)] to-transparent"
                  />
                </div>
                <div className="flex flex-1 flex-col px-2 pt-4 pb-2">
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="font-medium">{p.name}</p>
                    <IoMdOpen
                      aria-hidden="true"
                      className="card-open h-[1em] w-[1em] flex-none"
                    />
                  </div>
                  <p className="mt-2 text-sm leading-6 text-[#A1A1AA]">{p.blurb}</p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-4">
                    {p.tags.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 pb-10 text-sm">
          <span className="muted">profile.varakorn.net</span>
          <span className="muted">mockup D-dark v2</span>
        </div>
      </footer>
    </div>
  );
}
