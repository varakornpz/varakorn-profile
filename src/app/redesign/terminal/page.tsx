import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terminal mockup — Varakorn Kaewmanee",
};

const projects = [
  {
    name: "stackybit",
    desc: "A website for some project ja",
    stack: ["sveltekit", "tailwind"],
    link: "https://stackybit.com/",
  },
  {
    name: "stackycraft",
    desc: "A Discord bot for pinging Minecraft servers",
    stack: ["elysia", "stripe"],
    link: "https://stackybit.com/discord/bot/stackycraft",
  },
];

const stacks = [
  {
    label: "frontend",
    items: ["javascript", "typescript", "react", "redux", "next.js", "tailwind", "bootstrap", "bulma"],
  },
  {
    label: "backend",
    items: ["node.js", "express", "elysia", "prisma", "mysql", "supabase"],
  },
  {
    label: "other",
    items: ["c", "c++", "c#", "python", "ubuntu", "premiere pro", "after effects", "photoshop"],
  },
];

const contacts = [
  { label: "email", value: "varakorn2324@gmail.com", href: "mailto:varakorn2324@gmail.com" },
  { label: "github", value: "github.com/varakornpz", href: "https://github.com/varakornpz" },
  { label: "instagram", value: "@pleum_ppez", href: "https://www.instagram.com/pleum_ppez" },
  {
    label: "facebook",
    value: "Pleum Varakorn",
    href: "https://www.facebook.com/profile.php?id=100029589252616",
  },
];

export default function TerminalMockup() {
  return (
    <div className="rterm min-h-screen">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
            .rterm { background:#0F172A; color:#F8FAFC; font-family:'IBM Plex Sans',sans-serif; }
            .rterm .mono { font-family:'JetBrains Mono',monospace; }
            .rterm .panel { background:#1B2336; border:1px solid #334155; }
            .rterm .row { transition:border-color 0.2s ease; }
            .rterm .row:hover { border-color:#475569; }
            .rterm .tok { background:#0F172A; border:1px solid #334155; color:#94A3B8; }
            .rterm .prompt { color:#22C55E; }
            .rterm .dot { width:8px; height:8px; border-radius:9999px; background:#22C55E; box-shadow:0 0 8px rgba(34,197,94,0.45); }
            .rterm a.link { color:#F8FAFC; transition:color 0.2s ease; }
            .rterm a.link:hover { color:#22C55E; }
            .rterm .muted { color:#94A3B8; }
          `,
        }}
      />

      {/* quiet chrome */}
      <header className="border-b border-[#334155]">
        <div className="mx-auto flex max-w-[1100px] items-center justify-between px-6 py-4 text-sm">
          <span className="mono muted">pleum@profile:~</span>
          <nav className="mono muted flex gap-5">
            <a className="link" href="#work">work</a>
            <a className="link" href="#stack">stack</a>
            <Link className="link" href="/redesign">all mockups</Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[1100px] px-6 pt-16 pb-16 md:pt-28 md:pb-24">
        {/* prompt-style hero */}
        <section>
          <p className="mono text-sm">
            <span className="prompt">$</span> <span className="muted">whoami</span>
          </p>
          <h1 className="mono mt-4 text-[clamp(2.25rem,6.5vw,3.75rem)] font-semibold leading-tight tracking-tight">
            Varakorn Kaewmanee
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-7 text-[#A3A9B8]">
            Grade 12 student at Surat Thani School. I build websites, bots and
            small tools in my free time.
          </p>
          <p className="mono mt-6 flex items-center gap-3 text-sm">
            <span className="dot" />
            <span className="muted">status: building things after school</span>
          </p>
        </section>

        {/* repo list */}
        <section id="work" className="mt-20 md:mt-28">
          <p className="mono text-sm">
            <span className="prompt">$</span> <span className="muted">ls ./projects</span>
          </p>
          <div className="mt-5 flex flex-col gap-4">
            {projects.map((p) => (
              <div key={p.name} className="row panel rounded-lg p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <h3 className="mono text-lg font-medium">{p.name}</h3>
                  <a
                    className="mono link text-sm"
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    open &rarr;
                  </a>
                </div>
                <p className="mt-1 text-sm leading-6 text-[#A3A9B8]">{p.desc}</p>
                <div className="mono mt-4 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span key={s} className="tok rounded px-2 py-0.5 text-xs">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* stack as syntax tokens */}
        <section id="stack" className="mt-20 md:mt-28">
          <p className="mono text-sm">
            <span className="prompt">$</span> <span className="muted">cat stack.json</span>
          </p>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {stacks.map((g) => (
              <div key={g.label} className="panel rounded-lg p-5">
                <p className="mono text-sm muted">{"// "}{g.label}</p>
                <div className="mono mt-4 flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <span key={it} className="tok rounded px-2 py-0.5 text-xs">
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* contact */}
        <section className="mt-20 md:mt-28">
          <p className="mono text-sm">
            <span className="prompt">$</span> <span className="muted">cat contact.txt</span>
          </p>
          <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {contacts.map((c) => (
              <li
                key={c.label}
                className="row panel flex items-baseline justify-between gap-4 rounded-lg px-5 py-4"
              >
                <span className="mono text-sm muted">{c.label}</span>
                <a className="link text-sm" href={c.href} target="_blank" rel="noreferrer">
                  {c.value}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="border-t border-[#334155]">
        <div className="mx-auto flex max-w-[1100px] items-center justify-between px-6 py-6 text-sm">
          <span className="mono muted">profile.varakorn.net</span>
          <span className="mono muted">mockup C</span>
        </div>
      </footer>
    </div>
  );
}
