import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Swiss mockup — Varakorn Kaewmanee",
};

const projects = [
  {
    id: "01",
    name: "Stackybit",
    desc: "A website for some project ja",
    stack: "SvelteKit, Tailwind CSS",
    link: "https://stackybit.com/",
  },
  {
    id: "02",
    name: "StackyCraft",
    desc: "A Discord bot for pinging Minecraft servers",
    stack: "Elysia, Stripe",
    link: "https://stackybit.com/discord/bot/stackycraft",
  },
];

const capabilities = [
  {
    label: "Frontend",
    items: "JavaScript, TypeScript, React, Redux, Next.js, Tailwind CSS, Bootstrap, Bulma",
  },
  {
    label: "Backend",
    items: "Node.js, Express, Elysia, Prisma, MySQL, Supabase",
  },
  {
    label: "Other",
    items: "C, C++, C#, Python, Ubuntu, Premiere Pro, After Effects, Photoshop",
  },
];

export default function SwissMockup() {
  return (
    <div className="rswiss min-h-screen">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
            .rswiss { background:#FAFAFA; color:#09090B; font-family:'Inter',ui-sans-serif,sans-serif; }
            .rswiss .hairline { border-color:#E4E4E7; }
            .rswiss .hero-h { font-size:clamp(3rem,9vw,5rem); line-height:1.04; letter-spacing:-0.03em; font-weight:500; }
            .rswiss a.quiet { color:#09090B; transition:color 0.2s ease; }
            .rswiss a.quiet:hover { color:#2563EB; }
            .rswiss a.ulink { color:#09090B; text-decoration:underline; text-underline-offset:4px; text-decoration-thickness:1px; text-decoration-color:#E4E4E7; transition:color 0.2s ease; }
            .rswiss a.ulink:hover { color:#2563EB; }
            .rswiss .accent { color:#2563EB; }
          `,
        }}
      />

      {/* quiet chrome */}
      <header className="hairline border-b">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-5">
          <span className="text-sm font-medium">Varakorn Kaewmanee</span>
          <span className="flex items-center gap-6 text-sm text-[#737373]">
            <span className="hidden sm:inline">Mockup A — Swiss</span>
            <Link href="/redesign" className="quiet">
              All mockups
            </Link>
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-6 pt-16 pb-16 md:pt-32 md:pb-24">
        {/* hero, 12-column grid */}
        <section className="grid grid-cols-12 gap-x-8 gap-y-10">
          <div className="col-span-12 lg:col-span-8">
            <p className="text-sm text-[#737373]">Portfolio — 2026</p>
            <h1 className="hero-h mt-4">
              Varakorn
              <br />
              Kaewmanee
            </h1>
          </div>
          <div className="col-span-12 flex flex-col justify-end gap-6 lg:col-span-4">
            <p className="text-[15px] leading-6 text-[#525252]">
              Grade 12 student at Surat Thani School. I build websites, bots and
              small tools in my free time.
            </p>
            <ul className="flex flex-col gap-2 text-sm">
              <li>
                <a
                  className="ulink"
                  href="https://github.com/varakornpz"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  className="ulink"
                  href="https://www.instagram.com/pleum_ppez"
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a className="ulink" href="mailto:varakorn2324@gmail.com">
                  varakorn2324@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </section>

        {/* selected work — list rows, not cards */}
        <section className="mt-24 md:mt-32">
          <div className="hairline flex items-baseline justify-between border-b pb-3">
            <h2 className="text-sm font-medium">Selected work</h2>
            <span className="text-sm text-[#737373]">(2)</span>
          </div>
          <ul>
            {projects.map((p) => (
              <li
                key={p.id}
                className="hairline grid grid-cols-12 items-baseline gap-x-8 gap-y-2 border-b py-8"
              >
                <span className="accent col-span-2 text-sm tabular-nums sm:col-span-1">
                  {p.id}
                </span>
                <span className="col-span-10 text-lg font-medium sm:col-span-4">
                  {p.name}
                </span>
                <span className="col-span-12 text-sm leading-6 text-[#525252] sm:col-span-4">
                  {p.desc}
                </span>
                <span className="col-span-12 flex flex-col gap-1 text-sm sm:col-span-3 sm:text-right">
                  <span className="text-[#737373]">{p.stack}</span>
                  <a
                    className="ulink sm:self-end"
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Visit site
                  </a>
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* capabilities — plain text, no pills */}
        <section className="mt-24 md:mt-32">
          <h2 className="text-sm font-medium">Capabilities</h2>
          <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-3">
            {capabilities.map((c) => (
              <div key={c.label}>
                <p className="text-sm text-[#737373]">{c.label}</p>
                <p className="mt-2 text-[15px] leading-7">{c.items}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="hairline border-t">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-8 text-sm text-[#737373]">
          <span>profile.varakorn.net</span>
          <span>Surat Thani, TH — 2026</span>
        </div>
      </footer>
    </div>
  );
}
