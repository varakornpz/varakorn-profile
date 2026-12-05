import Image from "next/image";
import { IoMdOpen } from "react-icons/io";
import ContactList from "./ContactList";

const facts = [
  { label: "Location", value: "Bangkok, Thailand" },
  { label: "Focus", value: "Web and backend" },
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
      { name: "SvelteKit", status: "now" },
      { name: "Tailwind CSS", status: "now" },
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
      { name: "Stripe", status: "now" },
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
      "My project hub — a home for everything I build, including\u00a0StackyCraft.",
    tags: ["SvelteKit", "Tailwind CSS"],
  },
  {
    name: "StackyCraft",
    href: "https://stackybit.com/discord/bot/stackycraft",
    image: "/image/stackycraft.png",
    blurb:
      "A Discord bot that checks Java and Bedrock Minecraft servers and posts live status, player count and version in the\u00a0channel.",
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

export default function Home() {
  return (
    <div className="rbento min-h-screen">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            /* background: grain over a soft top light; grain opacity is baked into the SVG tile */
            .rbento { position:relative; isolation:isolate; container-type:inline-size; background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.1' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.055'/%3E%3C/svg%3E"),radial-gradient(1100px 620px at 50% -140px,rgba(255,255,255,0.065),transparent 70%),#0A0A0A; color:#FAFAFA; font-family:var(--font-inter),ui-sans-serif,sans-serif; color-scheme:dark; }
            /* background grid: lines sit on the content column edges (69rem = max-w-6xl minus px-6) and fade out below the hero */
            .rbento::before { content:""; position:absolute; z-index:-1; inset:0 0 auto 0; height:720px;
              --col:min(69rem, 100cqw - 3rem); --cols:8; --cell:calc(var(--col) / var(--cols));
              background-image:linear-gradient(to right,rgba(255,255,255,0.09) 1px,transparent 1px),linear-gradient(to bottom,rgba(255,255,255,0.09) 1px,transparent 1px);
              background-size:var(--cell) var(--cell); background-position:calc((100cqw - var(--col)) / 2) -1px;
              mask-image:radial-gradient(ellipse 72% 100% at 50% 0%,#000 20%,transparent 100%); }
            @media (min-width:640px) { .rbento::before { --cols:16; } }
            @media (min-width:1024px) { .rbento::before { --cols:23; } }
            .rbento .card { background:#18181B; border:1px solid #27272A; border-radius:24px; box-shadow:0 4px 6px rgba(0,0,0,0.4); }
            @media (prefers-reduced-motion: no-preference) {
              .rbento a.card { transition:transform 0.2s ease; }
              .rbento a.card:hover { transform:scale(1.02); }
            }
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
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 pt-12 pb-16 md:pt-20">
        {/* hero: one tight group, readable in three seconds */}
        <section>
          <h1 className="h-hero">Varakorn Kaewmanee</h1>
          <p className="mt-4 max-w-3xl text-balance text-[15px] leading-7 text-[#A1A1AA]">
            <span className="sm:block">
              Second-year Computer Engineering student at&nbsp;Kasetsart&nbsp;University.
            </span>{" "}
            <span className="sm:block">
              I&nbsp;build and ship websites and some&nbsp;tools.
            </span>
          </p>
          <p className="mt-4 flex items-center gap-2.5 text-sm text-[#A1A1AA]">
            <span className="dot" />
            Currently building something new
          </p>
        </section>

        {/* 01 · About — one full-width card, two equal columns */}
        <section className="mt-16">
          <SectionLabel order="01" title="About" />
          <div className="card mt-4 grid grid-cols-1 gap-8 p-6 md:grid-cols-2 md:gap-12 md:p-8">
            <div>
              <p className="text-pretty text-[15px] leading-7 text-[#A1A1AA]">
                Most of what I&nbsp;build starts as a{" "}
                <span className="whitespace-nowrap">free-time</span> project, and I
                put what I&nbsp;finish online.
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

        {/* 02 · Stack — three equal cards, one row from lg up, stacked below */}
        <section className="mt-16">
          <SectionLabel order="02" title="Stack" />
          <p className="slabel mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-[5px]">
              <span aria-hidden className="h-1.5 w-1.5 flex-none rounded-full bg-[#34D399]" />
              Using now
            </span>
            <span className="inline-flex items-center gap-[5px]">
              <span aria-hidden className="h-1.5 w-1.5 flex-none rounded-full bg-[#52525B]" />
              Used in the past
            </span>
          </p>
          <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-3">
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
                    alt=""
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
                  <p className="mt-2 text-pretty text-sm leading-6 text-[#A1A1AA]">{p.blurb}</p>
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
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-6 pb-10 text-sm">
          <span className="muted whitespace-nowrap">profile.varakorn.net</span>
          <span className="muted whitespace-nowrap">© 2026 Varakorn Kaewmanee</span>
        </div>
      </footer>
    </div>
  );
}
