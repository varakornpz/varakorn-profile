import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Bento dark mockup — Varakorn Kaewmanee",
};

const socials = [
  { label: "GitHub", value: "github.com/varakornpz", href: "https://github.com/varakornpz" },
  { label: "Instagram", value: "@pleum_ppez", href: "https://www.instagram.com/pleum_ppez" },
  {
    label: "Facebook",
    value: "Pleum Varakorn",
    href: "https://www.facebook.com/profile.php?id=100029589252616",
  },
  { label: "Email", value: "varakorn2324@gmail.com", href: "mailto:varakorn2324@gmail.com" },
];

const facts = [
  { label: "Location", value: "Surat Thani, Thailand" },
  { label: "Focus", value: "Websites, Discord bots, small tools" },
];

const stackGroups = [
  {
    label: "Frontend",
    items: ["JavaScript", "TypeScript", "React", "Redux", "Next.js", "Tailwind", "Bootstrap", "Bulma"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express", "Elysia", "Prisma", "MySQL", "Supabase"],
  },
  {
    label: "Other",
    items: ["C", "C++", "C#", "Python", "Ubuntu", "Premiere Pro", "After Effects", "Photoshop"],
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
            .rbento .card { background:#18181B; border:1px solid #27272A; border-radius:24px; box-shadow:0 4px 6px rgba(0,0,0,0.4); transition:transform 0.2s ease; }
            .rbento .card:hover { transform:scale(1.02); }
            .rbento .tag { background:#27272A; border-radius:6px; padding:4px 10px; font-size:12px; line-height:16px; color:#D4D4D8; }
            .rbento .muted { color:#A1A1AA; }
            .rbento .slabel { color:#A1A1AA; font-size:12px; line-height:16px; letter-spacing:0.02em; }
            .rbento a.link { color:#A1A1AA; transition:color 0.2s ease; }
            .rbento a.link:hover { color:#FAFAFA; }
            .rbento a.vlink { color:#FAFAFA; font-weight:500; transition:color 0.2s ease; }
            .rbento a.vlink:hover { color:#6EE7B7; }
            .rbento .dot { width:8px; height:8px; border-radius:9999px; background:#34D399; }
            .rbento .h-hero { font-size:clamp(2.5rem,6vw,4rem); line-height:1.06; letter-spacing:-0.02em; font-weight:500; }
          `,
        }}
      />

      {/* quiet chrome */}
      <header>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <span className="text-sm font-medium">Varakorn Kaewmanee</span>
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
              href="https://www.instagram.com/pleum_ppez"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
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
            Grade 12 student at Surat Thani School. I build and ship websites,
            Discord bots and small tools.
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
                Grade 12 student at Surat Thani School, Surat Thani, Thailand. I
                spend my free time coding and put what I finish online.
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
              <ul className="mt-2 flex flex-col divide-y divide-[#27272A] text-sm">
                {socials.map((s) => (
                  <li key={s.label} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
                    <span className="muted">{s.label}</span>
                    <a className="vlink break-all" href={s.href} target="_blank" rel="noreferrer">
                      {s.value}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 02 · Stack — three equal cards, one row */}
        <section className="mt-16">
          <SectionLabel order="02" title="Stack" />
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {stackGroups.map((g) => (
              <div key={g.label} className="card p-6">
                <p className="text-sm font-medium">{g.label}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <span key={it} className="tag">
                      {it}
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
                    <span className="vlink text-sm">Visit site</span>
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
